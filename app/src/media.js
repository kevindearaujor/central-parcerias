// Prepara fotos e vídeos para irem como mídia de verdade no WhatsApp (e não como arquivo).
// Usa o ffmpeg do servidor: converte vídeos para MP4 (H.264 + AAC), que toca em qualquer celular,
// e reduz o tamanho quando precisa. Fotos muito grandes viram JPEG.
'use strict';
const { spawn, execFile } = require('node:child_process');
const fs = require('node:fs');

const MB = 1024 * 1024;
const VIDEO_MAX = (Number(process.env.VIDEO_MAX_MB) || 60) * MB;   // vídeo como mídia: até 60 MB
const VIDEO_SAFE = 15 * MB;                                         // plano B: cabe em qualquer WhatsApp
const IMAGE_MAX = 5 * MB;                                           // foto maior que isso é recomprimida

let hasFfmpeg = null;
function ffmpegOk() {
  if (hasFfmpeg !== null) return Promise.resolve(hasFfmpeg);
  return new Promise(r => execFile('ffmpeg', ['-version'], e => r(hasFfmpeg = !e)));
}
function run(cmd, args, timeoutMs) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', d => { out += d; }); p.stderr.on('data', d => { err = (err + d).slice(-4000); });
    const t = setTimeout(() => { p.kill('SIGKILL'); reject(new Error('Demorou demais para converter o vídeo')); }, timeoutMs);
    p.on('error', e => { clearTimeout(t); reject(e); });
    p.on('close', code => { clearTimeout(t); code === 0 ? resolve(out) : reject(new Error(err.split('\n').filter(Boolean).slice(-2).join(' ') || `ffmpeg saiu com ${code}`)); });
  });
}
async function probe(file) {
  try {
    const out = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,format_name:stream=codec_type,codec_name,width,height', '-of', 'json', file], 60e3);
    const j = JSON.parse(out);
    const v = (j.streams || []).find(s => s.codec_type === 'video');
    const a = (j.streams || []).find(s => s.codec_type === 'audio');
    return { duration: Number(j.format?.duration) || 0, format: j.format?.format_name || '', vcodec: v?.codec_name, acodec: a?.codec_name, width: v?.width || 0, height: v?.height || 0 };
  } catch { return null; }
}

// Converte o vídeo para caber em `maxBytes` (MP4 H.264 + AAC, no máximo 1280 px no lado maior)
async function transcode(file, maxBytes, info) {
  const out = `${file}.mp4`;
  const dur = info?.duration || 0;
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', file,
    '-map', '0:v:0', '-map', '0:a:0?',
    '-vf', "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',format=yuv420p",
    '-c:v', 'libx264', '-preset', 'veryfast', '-profile:v', 'high', '-level', '4.0'];
  if (dur > 0) {
    // bitrate calculado para o arquivo final caber no limite (com folga de 8%)
    const totalKbps = Math.floor((maxBytes * 8 / 1024) / dur * 0.92);
    const aKbps = totalKbps > 900 ? 128 : 64;
    const vKbps = Math.max(150, Math.min(totalKbps - aKbps, 4500));
    args.push('-b:v', `${vKbps}k`, '-maxrate', `${Math.round(vKbps * 1.3)}k`, '-bufsize', `${vKbps * 2}k`, '-c:a', 'aac', '-b:a', `${aKbps}k`, '-ac', '2');
  } else {
    args.push('-crf', '27', '-c:a', 'aac', '-b:a', '96k', '-ac', '2');
  }
  args.push('-movflags', '+faststart', out);
  try {
    await run('ffmpeg', args, 15 * 60e3);
    const size = fs.statSync(out).size;
    if (size > maxBytes * 1.05) { try { fs.unlinkSync(out); } catch {} return null; }
    return { file: out, size, mime: 'video/mp4' };
  } catch (e) {
    console.warn('[vídeo] conversão falhou:', e.message);
    try { fs.unlinkSync(out); } catch {}
    return null;
  }
}

async function shrinkImage(file) {
  const out = `${file}.jpg`;
  try {
    await run('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', file, '-frames:v', '1',
      '-vf', "scale='if(gt(iw,ih),min(2560,iw),-2)':'if(gt(iw,ih),-2,min(2560,ih))'", '-q:v', '4', out], 120e3);
    return { file: out, size: fs.statSync(out).size, mime: 'image/jpeg' };
  } catch (e) { console.warn('[foto] conversão falhou:', e.message); try { fs.unlinkSync(out); } catch {} return null; }
}

const renameExt = (name, ext) => String(name || 'arquivo').replace(/\.[^.]*$/, '') + ext;

// Devolve o arquivo pronto para mandar como foto/vídeo, ou null (vai como documento).
// onStage: avisa a tela ("Preparando vídeo…")
async function prepare({ file, size, mime, fileName }, onStage) {
  const isVideo = mime.startsWith('video/'), isImage = mime.startsWith('image/');
  if (!isVideo && !isImage) return null;
  const ok = await ffmpegOk();
  if (isImage) {
    const web = /^image\/(jpeg|png|webp)$/.test(mime);
    if (web && size <= IMAGE_MAX) return { file, size, mime, fileName, kind: 'image' };
    if (!ok) return web && size <= 16 * MB ? { file, size, mime, fileName, kind: 'image' } : null;
    if (onStage) onStage('image');
    const r = await shrinkImage(file);
    return r ? { ...r, fileName: renameExt(fileName, '.jpg'), kind: 'image' } : null;
  }
  // vídeo
  if (!ok) return size <= 16 * MB && /mp4/.test(mime) ? { file, size, mime, fileName, kind: 'video' } : null;
  const info = await probe(file);
  if (!info || !info.vcodec) return null;
  const compatible = /mp4|mov/.test(info.format) && info.vcodec === 'h264' && (!info.acodec || info.acodec === 'aac');
  if (compatible && size <= VIDEO_MAX) return { file, size, mime: 'video/mp4', fileName: renameExt(fileName, '.mp4'), kind: 'video', info };
  if (onStage) onStage('video');
  const r = await transcode(file, Math.min(VIDEO_MAX, Math.max(size, 4 * MB)), info);
  return r ? { ...r, fileName: renameExt(fileName, '.mp4'), kind: 'video', info, converted: true } : null;
}
// Plano B: o WhatsApp recusou o vídeo grande, então reduz para caber em 15 MB
async function shrinkVideo(file, info) { return (await ffmpegOk()) ? transcode(file, VIDEO_SAFE, info) : null; }

module.exports = { prepare, shrinkVideo, VIDEO_MAX, VIDEO_SAFE, ffmpegOk };

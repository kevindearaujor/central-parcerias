// Avisos pelo WhatsApp: um segundo número (com a cara do Quero Leads) que manda
// mensagem para o corretor quando chega lead ou mensagem nova para ele.
'use strict';
const { db, getSetting } = require('./db');
const evo = require('./evolution');

let state = { value: 'unknown', at: 0 };
async function currentState(force) {
  if (!force && Date.now() - state.at < 60e3) return state.value;
  state = { value: await evo.avisos.state(), at: Date.now() };
  return state.value;
}
function setState(v) { state = { value: v, at: Date.now() }; }

// número do corretor no formato do WhatsApp (55 + DDD + número)
function normPhone(v) {
  let n = String(v || '').replace(/\D/g, '');
  if (!n) return '';
  if (n.length === 10 || n.length === 11) n = '55' + n;
  return n.length >= 12 && n.length <= 13 ? n : null;
}

// fila de envio: uma mensagem por vez, com intervalo, para proteger o número
const queue = []; let busy = false;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function run() {
  busy = true;
  while (queue.length) {
    const j = queue.shift();
    try {
      if (await currentState() !== 'open') { queue.length = 0; break; }
      await evo.avisos.sendText(j.phone, j.text);
    } catch (e) { console.warn('[avisos] não enviou:', e.message); state.at = 0; }
    await sleep(1500);
  }
  busy = false;
}
function enqueue(phone, text) {
  if (queue.length > 200) return; // trava de segurança
  queue.push({ phone, text }); if (!busy) run();
}

const lastMsg = new Map(); // evita repetir aviso de mensagem da mesma conversa
function link(c) {
  const base = getSetting('public_url', '');
  return base ? `${base}/?c=${encodeURIComponent(c.ref)}` : '';
}

// chamada junto com as notificações do celular (mesmas regras de quem recebe)
function notify({ kind, chat, to, name, preview, online }) {
  try {
    if (getSetting('avisos_on') !== '1' || state.value === 'missing') return;
    // só lead novo: mensagens seguintes do cliente e lead voltando para a fila não geram aviso
    if (!['new', 'assigned', 'held'].includes(kind)) return;
    const ids = [...new Set(to)].filter(Boolean);
    if (!ids.length) return;
    const users = db.prepare(`SELECT id, name, role, whats, avisos FROM users WHERE active = 1 AND deleted = 0 AND id IN (${ids.map(() => '?').join(',')})`).all(...ids);
    const ad = chat.ad_title ? ` · ${chat.ad_title}` : '';
    const prazo = getSetting('reassign_on') === '1' ? `Responda em até ${getSetting('reassign_min', '5')} minutos.` : 'Responda o quanto antes.';
    const url = link(chat);
    for (const u of users) {
      const phone = normPhone(u.whats);
      if (!phone || !u.avisos) continue;
      const first = String(u.name || '').split(' ')[0];
      let text;
      if (kind === 'held') text = `🌙 *Lead represado*\n${name}${ad}\n\nFica só com os administradores até as ${getSetting('hold_end', '08:45')}.`;
      else if (!chat.assigned_to) text = `🔔 *Novo lead na fila*\n${name}${ad}`;
      else if (chat.assigned_to === u.id) text = `🔔 *${first}, chegou lead para você!*\n${name}${ad}\n\n${prazo}`;
      else text = `🔔 *Novo lead*\n${name}${ad}`;
      if (url) text += `${text.includes('\n\n') ? '\n' : '\n\n'}👉 ${url}`;
      enqueue(phone, text);
    }
  } catch (e) { console.warn('[avisos]', e.message); }
}

// aviso de transferência para os administradores (de quem para quem e por quê)
function notifyTransfer({ chat, to, name, fromName, toName, how }) {
  try {
    if (getSetting('avisos_on') !== '1' || state.value === 'missing') return;
    const ids = [...new Set(to)].filter(Boolean);
    if (!ids.length) return;
    const users = db.prepare(`SELECT id, whats, avisos FROM users WHERE active = 1 AND deleted = 0 AND id IN (${ids.map(() => '?').join(',')})`).all(...ids);
    const ad = chat.ad_title ? ` · ${chat.ad_title}` : '';
    const url = link(chat);
    let text = `🔁 *Lead transferido*\n${name}${ad}\n\n${fromName} → ${toName}${how ? `\n${how}` : ''}`;
    if (url) text += `\n👉 ${url}`;
    for (const u of users) { const phone = normPhone(u.whats); if (phone && u.avisos) enqueue(phone, text); }
  } catch (e) { console.warn('[avisos]', e.message); }
}

// Confere se o aviso de WhatsApp vai conseguir chegar para esta pessoa (para mostrar na tela)
async function check(userId) {
  if (getSetting('avisos_on') !== '1') return { ok: false, why: 'Os avisos por WhatsApp estão desligados em Configurações' };
  const u = db.prepare('SELECT name, whats, avisos FROM users WHERE id = ?').get(userId);
  if (!u) return { ok: false, why: 'Corretor não encontrado' };
  if (!normPhone(u.whats)) return { ok: false, why: `${u.name} não tem WhatsApp cadastrado (Equipe › Editar)` };
  if (!u.avisos) return { ok: false, why: `${u.name} está com os avisos desligados (Equipe › Editar)` };
  if (await currentState(true) !== 'open') return { ok: false, why: 'O número de avisos está desconectado (Configurações › Número de avisos)' };
  return { ok: true, name: u.name };
}

module.exports = { check, notifyTransfer, notify, currentState, setState, normPhone, enqueue };

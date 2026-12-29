/* Quero Leads — painel de atendimento via WhatsApp
   Funciona em dois modos: real (servidor + Evolution API) ou demonstração (dados de exemplo). */
(function () {
  'use strict';
  const DEMO = window.PLATAFORMA_DEMO === true;

  // ================= ícones =================
  const P = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const I = {
    logo: P('<path d="M4 20l1.4-3.9A8 8 0 1 1 8.6 19z"/><path d="M9 10.5h6M9 13.5h4"/>'),
    chat: P('<path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    board: P('<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>'),
    chart: P('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    gear: P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    search: P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    send: P('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    download: P('<path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>'),
    image: P('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="M21 15l-5-5L5 21"/>'),
    clip: P('<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
    back: P('<path d="M15 18l-6-6 6-6"/>'),
    info: P('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
    x: P('<path d="M18 6L6 18M6 6l12 12"/>'),
    plus: P('<path d="M12 5v14M5 12h14"/>'),
    doc: P('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'),
    check: P('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    check2: P('<path d="M2 12.5l4.5 4.5L16 7.5M10 16.5l.5.5L20 7.5"/>'),
    clock: P('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/>'),
    alert: P('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'),
    logout: P('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    edit: P('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    trash: P('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'),
    megaphone: P('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>'),
    inbox: P('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>'),
    phone: P('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>'),
    warn: P('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    archive: P('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>'),
    lost: P('<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>'),
    mic: P('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    eye: P('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: P('<path d="M3 3l18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
    reply: P('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 5 5v6"/>'),
    forward: P('<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0-5 5v6"/>'),
    unread: P('<path d="M21 12a9 9 0 1 1-6.2-8.6"/><circle cx="19" cy="5" r="3" fill="currentColor"/>'),
    chevron: P('<path d="M6 9l6 6 6-6"/>'),
    sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: P('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    queue: P('<path d="M4 6h11M4 12h11M4 18h7"/><path d="M18 9v10M15 16l3 3 3-3"/>'),
    grip: P('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>', 'fill="currentColor"'),
    undo: P('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
  };

  // ================= utilitários =================
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const COLORS = ['#2F6FFF', '#1F9E8A', '#8E5BD9', '#D0662A', '#D2457A', '#2A9BC4', '#6E8A24', '#B0742E'];
  const colorFor = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
  const initials = (n) => String(n || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
  function fmtPhone(p) {
    const d = String(p || '').replace(/\D/g, '');
    if (d.startsWith('55') && (d.length === 12 || d.length === 13)) {
      const ddd = d.slice(2, 4); const n = d.slice(4);
      return `+55 (${ddd}) ${n.length === 9 ? n.slice(0, 5) + '-' + n.slice(5) : n.slice(0, 4) + '-' + n.slice(4)}`;
    }
    return d ? '+' + d : '';
  }
  const realName = (n) => { const t = String(n || '').trim(); return t && !/^[+\d\s().-]{6,}$/.test(t) ? t : ''; };
  const chatName = (c) => c.name || realName(c.push_name) || fmtPhone(c.phone) || (c.ad_title ? `Lead · ${c.ad_title}` : 'Lead sem nome');
  const phoneLabel = (c) => c.phone ? fmtPhone(c.phone) : (c.phone_hidden ? 'Número protegido' : 'Número oculto pelo WhatsApp');
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  function fmtTime(ts) {
    if (!ts) return '';
    const d = new Date(ts); const now = new Date();
    if (sameDay(d, now)) return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const y = new Date(now); y.setDate(now.getDate() - 1);
    if (sameDay(d, y)) return 'Ontem';
    if (now - d < 6 * 864e5) return d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  }
  const hhmm = (ts) => new Date(ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  function dayLabel(ts) {
    const d = new Date(ts); const now = new Date();
    if (sameDay(d, now)) return 'Hoje';
    const y = new Date(now); y.setDate(now.getDate() - 1);
    if (sameDay(d, y)) return 'Ontem';
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
  }
  function fmtDuration(ms) {
    if (ms == null || isNaN(ms)) return '—';
    const m = Math.round(ms / 60000);
    if (m < 1) return '< 1 min';
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60); const r = m % 60;
    if (h < 24) return r ? `${h}h ${r}min` : `${h}h`;
    return `${Math.round(h / 24)} d`;
  }
  function richText(s) {
    let t = esc(s);
    t = t.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/(^|\s)\*([^*\n]+)\*(?=\s|$|[.,!?])/g, '$1<b>$2</b>');
    t = t.replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, '$1<i>$2</i>');
    t = t.replace(/(^|\s)~([^~\n]+)~(?=\s|$|[.,!?])/g, '$1<s>$2</s>');
    return t;
  }
  function avatarHtml(c, cls = '', zoom = false) {
    const name = chatName(c);
    if (c.avatar) return `<div class="avatar ${cls} ${zoom ? 'zoomable' : ''}" ${zoom ? `data-photo="${esc(c.avatar)}" data-title="${esc(name)}" role="button" tabindex="0" title="Ver foto"` : ''}><img src="${esc(c.avatar)}" alt="" loading="lazy" onerror="this.remove()"></div>`;
    return `<div class="avatar ${cls}" style="background:${colorFor(c.id)}">${esc(initials(name))}</div>`;
  }
  // ---------- ver foto em tela cheia (foto do lead e fotos da conversa) ----------
  function openPhoto(src, title, dl) {
    document.querySelector('.photo-view')?.remove();
    const v = document.createElement('div'); v.className = 'photo-view'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Foto');
    v.innerHTML = `<div class="pv-bar"><span>${esc(title || '')}</span>${dl ? `<a class="icon-btn" href="${esc(src)}" download="${esc(dl)}" aria-label="Baixar" title="Baixar">${I.download || '⬇'}</a>` : ''}<button class="icon-btn" aria-label="Fechar">${I.x}</button></div><img src="${esc(src)}" alt="">`;
    const close = () => { v.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    v.onclick = (e) => { if (!e.target.closest('a')) close(); };
    document.addEventListener('keydown', onKey);
    document.body.appendChild(v);
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-photo]'); if (!t) return;
    if (t.closest('#messages.selecting')) return; // escolhendo mensagens para encaminhar
    e.preventDefault(); e.stopPropagation(); openPhoto(t.dataset.photo, t.dataset.title, t.dataset.dl);
  });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.avatar[data-photo]')) { e.preventDefault(); e.target.click(); } });
  let toastTimer;
  function toast(msg, err = false) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); document.body.appendChild(t); }
    t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  // ================= estado =================
  const S = {
    me: null, users: [], tags: [], quickReplies: [], stages: [], settings: {}, wa: { state: 'unknown' },
    chats: new Map(), current: null, messages: [], hasMore: false,
    view: 'inbox', filter: 'all', q: '', tagFilter: '', stageFilter: '', brokerFilter: '',
    outStages: [], archiveTab: 'perdido', showDetail: false, dashPeriod: '30d', waFull: null,
  };
  const userById = (id) => S.users.find(u => u.id === id);
  const tagById = (id) => S.tags.find(t => t.id === id);
  const stageName = (id) => (id === 'novo' ? 'Aguardando 1ª resposta' : ([...S.stages, ...S.outStages].find(s => s.id === id) || {}).name || id);
  const isOut = (c) => c.stage === 'perdido' || c.stage === 'arquivado';
  // quem comprou sai das conversas e fica em Arquivados; volta a aparecer se mandar mensagem nova
  const boughtHidden = (c) => c.stage === 'comprou' && !(c.unread > 0) && c.id !== S.current;
  const inFunnel = (c) => S.stages.some(s => s.id === c.stage);
  const isAdmin = () => S.me?.role === 'admin';
  const brokers = () => S.users.filter(u => u.active && !u.deleted);
  const canSeeChat = (c) => S.me && (S.me.role === 'admin' || c.assigned_to == null || c.assigned_to === S.me.id);

  // ================= API =================
  const api = DEMO ? null : {
    async req(method, url, body) {
      const r = await fetch(url, {
        method, credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'plataforma' },
        body: body ? JSON.stringify(body) : undefined,
      });
      let data = null; try { data = await r.json(); } catch {}
      if (r.status === 401 && !url.endsWith('/login')) { showLogin(); throw new Error('Faça login'); }
      if (!r.ok) throw new Error(data?.error || 'Algo deu errado');
      return data;
    },
    get(u) { return this.req('GET', u); },
    post(u, b) { return this.req('POST', u, b || {}); },
    patch(u, b) { return this.req('PATCH', u, b || {}); },
    del(u) { return this.req('DELETE', u); },
  };
  const A = DEMO ? demoApi() : api;

  // ================= tempo real =================
  let es;
  function connectEvents() {
    if (DEMO) return;
    if (es) es.close();
    es = new EventSource('/api/events');
    es.addEventListener('chat', e => onChatEvent(JSON.parse(e.data)));
    es.addEventListener('chat_removed', e => onChatRemoved(JSON.parse(e.data).id));
    es.addEventListener('message', e => { const d = JSON.parse(e.data); onMessageEvent(d.chatId, d.message); });
    es.addEventListener('wa_state', e => { S.wa.state = JSON.parse(e.data).state; renderWaWarn(); });
    es.addEventListener('wa', e => { S.waFull = JSON.parse(e.data); S.wa.state = S.waFull.state; renderWaWarn(); if (S.view === 'config') renderWaBox(); });
    es.addEventListener('users_changed', () => reloadBootstrap());
    es.addEventListener('queue_pos', e => { S.myQueue = JSON.parse(e.data); renderMyQueue(); });
    es.addEventListener('nudge', e => { const d = JSON.parse(e.data); beep(); const c = S.chats.get(d.chatId); toast(`${d.by} marcou ${c ? chatName(c) : 'uma conversa'} como não lida`); });
    es.addEventListener('config_changed', () => reloadBootstrap());
    es.onopen = () => { if (S._esFailed) { S._esFailed = false; loadChats(); } };
    es.onerror = () => { S._esFailed = true; };
  }
  function onChatEvent(chat) {
    if (!canSeeChat(chat)) return onChatRemoved(chat.id);
    S.chats.set(chat.id, chat);
    scheduleListRender();
    updateTitle();
    if (S.current === chat.id) { renderChatHead(); renderDetail(); renderQueueBar(); }
    if (S.view === 'funil') scheduleFunnel();
    if (S.view === 'arquivo') renderArchiveList();
  }
  function onChatRemoved(id) {
    S.chats.delete(id);
    if (S.current === id) closeChat();
    scheduleListRender(); updateTitle();
    if (S.view === 'funil') scheduleFunnel();
  }
  function onMessageEvent(chatId, m) {
    // mensagem enviada pela equipe: tira o balão provisório correspondente
    if (m.from_me && m.kind !== 'system' && !knownReal.has(m.id)) {
      const list = temps.get(chatId) || [];
      const t = list.find(x => x.status === 'SENDING' && ((m.kind === 'text' && x.kind === 'text' && x.body === m.body) || (m.file_name && x.file_name === m.file_name)));
      if (t) { knownReal.add(m.id); dropTemp(chatId, t.id); }
    }
    const arr = S.current === chatId ? S.messages : msgCache.get(chatId)?.messages;
    if (arr && S.current !== chatId) {
      const j = arr.findIndex(x => x.id === m.id);
      if (m.hidden) { if (j >= 0) arr.splice(j, 1); } else if (j >= 0) arr[j] = m; else arr.push(m);
    }
    if (S.current === chatId) {
      const i = S.messages.findIndex(x => x.id === m.id);
      if (m.hidden) { if (i >= 0) S.messages.splice(i, 1); renderMessages(false); return; }
      if (i >= 0) { S.messages[i] = m; patchMsg(m); }
      else {
        // mantém os balões "enviando" sempre por último
        const k = S.messages.findIndex(x => x._tmp);
        if (k >= 0 && !m._tmp) { S.messages.splice(k, 0, m); renderMessages(false); }
        else { S.messages.push(m); appendMsg(m); }
      }
      if (!m.from_me && document.visibilityState === 'visible') markRead(chatId);
    }
    if (!m.from_me && m.kind !== 'system' && i18nNotify(chatId, m)) {}
  }
  function i18nNotify(chatId, m) {
    if (document.visibilityState === 'visible' && S.current === chatId) return false;
    const c = S.chats.get(chatId); if (!c) return false;
    if (S.me.role !== 'admin' && c.assigned_to != null && c.assigned_to !== S.me.id) return false;
    beep();
    try {
      if ('Notification' in window && Notification.permission === 'granted' && document.visibilityState !== 'visible') {
        const n = new Notification(chatName(c), { body: m.body || 'Nova mensagem', tag: chatId });
        n.onclick = () => { window.focus(); goView('inbox'); openChat(chatId); };
      }
    } catch {}
    return true;
  }
  let audioCtx;
  // toque de notificação: sino agudo (som em /som/sino.mp3)
  let hornBuf = null, hornLoading = null, lastHorn = 0;
  function audio() { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
  function loadHorn() {
    if (hornBuf || hornLoading) return hornLoading;
    hornLoading = fetch(window.HORN_DEMO || '/som/sino.mp3').then(r => r.arrayBuffer())
      .then(b => new Promise((ok, no) => audio().decodeAudioData(b, ok, no)))
      .then(buf => { hornBuf = buf; }).catch(() => { hornLoading = null; });
    return hornLoading;
  }
  // o celular só libera som depois de um toque na tela: destrava no primeiro toque
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => document.addEventListener(ev, function unlock() {
    try { const ctx = audio(); if (ctx.state === 'suspended') ctx.resume(); const b = ctx.createBuffer(1, 1, 22050); const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); loadHorn(); } catch {}
    ['pointerdown', 'keydown', 'touchend'].forEach(e => document.removeEventListener(e, unlock, true));
  }, true));
  function playHorn() {
    const ctx = audio(); if (ctx.state === 'suspended') ctx.resume();
    if (!hornBuf) { loadHorn()?.then(() => hornBuf && playHorn()); return; }
    const src = ctx.createBufferSource(); const g = ctx.createGain();
    src.buffer = hornBuf; g.gain.value = 1; src.connect(g); g.connect(ctx.destination); src.start(0);
  }
  function beep(force) {
    if (!force && !store.get('sound', true)) return;
    // várias mensagens seguidas: toca no máximo uma vez a cada 6 segundos
    const now = Date.now(); if (!force && now - lastHorn < 6000) return; lastHorn = now;
    try { playHorn(); } catch {}
  }
  function updateTitle() {
    let n = 0; for (const c of S.chats.values()) if (c.unread > 0 && !isOut(c)) n++;
    document.title = (n ? `(${n}) ` : '') + 'Quero Leads';
    const dot = $('#rail-unread'); if (dot) { dot.hidden = !n; dot.textContent = n > 99 ? '99+' : n; }
  }

  // ================= início =================
  async function boot() {
    applyTheme();
    try { await reloadBootstrap(); }
    catch { if (!S.me) return; }
    renderApp();
    connectEvents();
    setupApp();
    if (!S._ptr) { S._ptr = true; setupPullToRefresh(); }
    await loadChats();
    goView('inbox');
    openFromUrl(location.href);
  }

  // ================= puxar para atualizar (celular) =================
  let refreshing = false;
  async function refreshCurrent() {
    if (refreshing) return; refreshing = true;
    try {
      await reloadBootstrap(); await loadChats();
      if (S.view === 'inbox' && S.current) await openChat(S.current, true);
      else if (S.view !== 'inbox') goView(S.view);
    } catch {}
    refreshing = false;
  }
  function setupPullToRefresh() {
    if (!('ontouchstart' in window)) return;
    const ind = document.createElement('div'); ind.className = 'ptr'; ind.innerHTML = I.undo; document.body.appendChild(ind);
    const SCROLLERS = '.page, .chat-list, .messages, .detail-pane, .col-body';
    let startY = 0, dy = 0, active = false, box = null;
    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 1 || document.querySelector('.modal-bg')) return;
      box = e.target.closest(SCROLLERS);
      active = !box || box.scrollTop <= 0; startY = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    document.addEventListener('touchmove', e => {
      if (!active) return;
      dy = e.touches[0].clientY - startY;
      if (dy <= 0 || (box && box.scrollTop > 0)) { ind.style.transform = ''; ind.classList.remove('show', 'ready'); return; }
      const d = Math.min(dy * 0.5, 80);
      ind.classList.add('show'); ind.classList.toggle('ready', dy > 120);
      ind.style.transform = `translate(-50%, ${d}px) rotate(${-d * 4}deg)`;
    }, { passive: true });
    document.addEventListener('touchend', async () => {
      if (!active) return; active = false;
      if (dy > 120) {
        ind.classList.add('spin'); ind.style.transform = 'translate(-50%, 56px)';
        await refreshCurrent();
        toast('Atualizado');
      }
      ind.classList.remove('show', 'ready', 'spin'); ind.style.transform = '';
    });
  }

  // ================= app instalável e avisos =================
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; if (S.view === 'config') renderAppBox(); });
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  function setupApp() {
    if (DEMO || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {});
    navigator.serviceWorker.addEventListener('message', (e) => { if (e.data?.type === 'open') openFromUrl(new URL(e.data.url, location.origin).href); });
  }
  function openFromUrl(href) {
    let ref = null;
    try { ref = new URL(href).searchParams.get('c'); } catch {}
    if (!ref) return;
    try { history.replaceState(null, '', '/'); } catch {}
    S.current = ref; goView('inbox');
  }
  // 'demo' | 'unsupported' | 'need-install' | 'denied' | 'on' | 'off'
  async function pushStatus() {
    if (DEMO) return 'demo';
    if (isIOS() && !isStandalone()) return 'need-install';
    if (!pushSupported()) return 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      return sub && Notification.permission === 'granted' ? 'on' : 'off';
    } catch { return 'off'; }
  }
  function keyToBytes(b64) {
    const pad = '='.repeat((4 - (b64.length % 4)) % 4);
    const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  }
  async function enablePush() {
    if (DEMO) { toast('Na demonstração não há avisos no celular'); return false; }
    const st = await pushStatus();
    if (st === 'need-install') { toast('No iPhone, instale o app primeiro: Compartilhar › Adicionar à Tela de Início', true); return false; }
    if (st === 'unsupported') { toast('Este navegador não recebe avisos. No celular, use o Chrome (Android) ou instale o app (iPhone).', true); return false; }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') { toast('Os avisos foram bloqueados. Libere nas configurações do navegador ou do celular.', true); return false; }
    try {
      const reg = await navigator.serviceWorker.ready;
      const { publicKey } = await A.get('/api/push/key');
      const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(publicKey) });
      await A.post('/api/push/subscribe', { subscription: sub.toJSON() });
      toast('Avisos ativados neste aparelho');
      return true;
    } catch (e) { toast('Não consegui ativar os avisos: ' + (e.message || 'erro'), true); return false; }
  }
  async function disablePushHere() {
    if (DEMO || !pushSupported()) return;
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) { await A.post('/api/push/unsubscribe', { endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe(); }
    } catch {}
  }
  async function renderPushBanner() {
    const el = $('#push-banner'); if (!el) return;
    const st = await pushStatus();
    if (!$('#push-banner')) return;
    const dismissed = store.get('pushBannerUntil', 0) > Date.now();
    if (dismissed || !['off', 'need-install'].includes(st)) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="push-banner">
      <span>${st === 'need-install' ? 'Para receber avisos de lead novo no iPhone, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.' : 'Ative os avisos para saber na hora quando chegar lead novo.'}</span>
      ${st === 'off' ? '<button class="btn sm primary" id="pb-on">Ativar</button>' : ''}
      <button class="icon-btn" id="pb-x" aria-label="Agora não">${I.x}</button></div>`;
    const on = $('#pb-on'); if (on) on.onclick = async () => { if (await enablePush()) renderPushBanner(); };
    $('#pb-x').onclick = () => { store.set('pushBannerUntil', Date.now() + 3 * 864e5); el.innerHTML = ''; };
  }
  async function renderAppBox() {
    const el = $('#app-box'); if (!el) return;
    const st = await pushStatus();
    if (!$('#app-box')) return;
    const installed = isStandalone();
    let install;
    if (installed) install = `<p class="ok-line">${I.check}App instalado neste aparelho.</p>`;
    else if (installPrompt) install = `<button class="btn primary" id="app-install">Instalar app</button>`;
    else if (isIOS()) install = `<ol class="steps"><li>Abra a Central no <b>Safari</b>.</li><li>Toque em <b>Compartilhar</b> (o quadrado com a seta para cima).</li><li>Toque em <b>Adicionar à Tela de Início</b> e confirme.</li></ol>`;
    else install = `<ol class="steps"><li>No celular Android, abra a Central no <b>Chrome</b>.</li><li>Toque no menu <b>⋮</b> e em <b>Instalar app</b> (ou "Adicionar à tela inicial").</li></ol><p class="phone" style="margin:6px 0 0">No computador, o Chrome mostra um ícone de instalar na barra de endereço.</p>`;
    const pushTxt = { on: 'Avisos ativados neste aparelho.', off: 'Avisos desligados neste aparelho.', denied: 'Os avisos estão bloqueados. Libere nas configurações do navegador ou do celular e volte aqui.', 'need-install': 'No iPhone, os avisos só funcionam com o app instalado na tela de início.', unsupported: 'Este navegador não recebe avisos.', demo: 'Na demonstração não há avisos no celular.' }[st];
    el.innerHTML = `
      <div class="app-col"><span class="label">Instalar no celular</span>${install}</div>
      <div class="app-col"><span class="label">Avisos de lead novo</span><p class="phone" style="margin:0">${pushTxt}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${st === 'off' || st === 'demo' ? '<button class="btn primary" id="push-on">Ativar avisos</button>' : ''}${st === 'on' ? '<button class="btn" id="push-test">Enviar aviso de teste</button>' : ''}</div></div>`;
    const ib = $('#app-install'); if (ib) ib.onclick = async () => { installPrompt.prompt(); await installPrompt.userChoice.catch(() => {}); installPrompt = null; renderAppBox(); };
    const po = $('#push-on'); if (po) po.onclick = async () => { await enablePush(); renderAppBox(); };
    const pt = $('#push-test'); if (pt) pt.onclick = async () => { try { await A.post('/api/push/test'); toast('Aviso enviado. Deve chegar em alguns segundos.'); } catch (e) { toast(e.message, true); } };
  }
  async function reloadBootstrap() {
    const b = await A.get('/api/bootstrap');
    // ordem alfabética de verdade (Ângelo junto com os nomes em A, sem diferenciar maiúsculas)
    const byName = (x, y) => String(x.name || '').localeCompare(String(y.name || ''), 'pt-BR', { sensitivity: 'base' });
    Object.assign(S, { me: b.me, users: [...b.users].sort(byName), tags: b.tags, quickReplies: b.quickReplies, stages: b.stages, outStages: b.outStages || [], settings: b.settings });
    S.wa.state = b.wa.state;
    S.myQueue = b.myQueue || null; renderMyQueue();
    const fb = $('.rail-btn[data-view=fila]'); if (fb) fb.hidden = !isAdmin();
    if ($('.app')) { renderListFilters(); renderList(); renderChatHead(); renderDetail(); renderWaWarn(); if (S.view === 'config') renderConfig(); }
    return b;
  }
  async function loadChats() {
    const r = await A.get('/api/chats?limit=1000');
    S.chats = new Map(r.chats.map(c => [c.id, c]));
    renderList(); updateTitle();
    if (S.view === 'funil') renderFunnel();
    if (S.view === 'arquivo') renderArchiveList();
  }

  function applyTheme() {
    const t = store.get('theme', 'dark');
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
  }

  // ================= login =================
  function showLogin() {
    if (es) es.close();
    document.getElementById('root').innerHTML = `
      <div class="login">
        <form class="login-card" id="login-form">
          <div class="login-logo" role="img" aria-label="Quero Leads">
            <svg viewBox="0 0 512 512" aria-hidden="true"><defs><linearGradient id="lg-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B7BFF"/><stop offset="1" stop-color="#1F4FD1"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#lg-g)"/><path d="M256 104c-92.8 0-168 63.8-168 142.5 0 44.7 24.3 84.6 62.3 110.7L136 416l78.2-34.6c13.4 2.9 27.4 4.4 41.8 4.4 92.8 0 168-63.8 168-142.5S348.8 104 256 104z" fill="none" stroke="#fff" stroke-width="30" stroke-linejoin="round"/><path d="M190 225h132M190 278h86" stroke="#fff" stroke-width="30" stroke-linecap="round"/></svg>
            <span>Quero <b>Leads</b></span>
          </div>
          <p>Entre com o usuário e a senha que o administrador cadastrou para você.</p>
          <div class="field"><label for="lg-email">Usuário</label><input class="input" id="lg-email" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></div>
          <div class="field"><label for="lg-pass">Senha</label><div class="pass-wrap"><input class="input" id="lg-pass" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" required><button type="button" class="icon-btn" id="lg-eye" aria-label="Mostrar senha" title="Mostrar senha">${I.eye}</button></div></div>
          <div class="form-error" id="lg-err"></div>
          <button class="btn primary" type="submit">Entrar</button>
        </form>
      </div>`;
    $('#login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector('button'); btn.disabled = true;
      try {
        await A.post('/api/login', { email: $('#lg-email').value, password: $('#lg-pass').value });
        S.me = null; boot();
      } catch (err) { $('#lg-err').textContent = err.message; btn.disabled = false; }
    });
    $('#lg-eye').onclick = () => { const i = $('#lg-pass'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; $('#lg-eye').innerHTML = show ? I.eyeOff : I.eye; $('#lg-eye').setAttribute('aria-label', show ? 'Esconder senha' : 'Mostrar senha'); };
    $('#lg-email').focus();
  }

  // ================= casca =================
  function renderApp() {
    document.getElementById('root').innerHTML = `
      <div class="app">
        <nav class="rail" aria-label="Navegação">
          <div class="brand-mark" title="Quero Leads">${I.logo}</div>
          <button class="rail-btn" data-view="inbox" aria-label="Conversas">${I.chat}<span class="dot" id="rail-unread" hidden></span><span class="tip">Conversas</span></button>
          <button class="rail-btn" data-view="funil" aria-label="Funil">${I.board}<span class="tip">Funil de leads</span></button>
          <button class="rail-btn" data-view="painel" aria-label="Painel">${I.chart}<span class="tip">Painel</span></button>
          <button class="rail-btn" data-view="fila" aria-label="Fila de distribuição" ${S.me.role === 'admin' ? '' : 'hidden'}>${I.queue}<span class="tip">Fila de distribuição</span></button>
          <button class="rail-btn" data-view="arquivo" aria-label="Perdidos e arquivados">${I.warn}<span class="tip">Perdidos e arquivados</span></button>
          <div class="rail-spacer"></div>
          <button class="rail-btn" data-view="config" aria-label="Configurações">${I.gear}<span class="tip">Configurações</span></button>
        </nav>
        <main class="view" id="view"></main>
      </div>
      ${DEMO ? `<div class="demo-banner" role="group" aria-label="Ver a plataforma como"><span>Ver como</span><button data-as="1" class="active">Kevin · admin</button><button data-as="2">Ana · corretora</button></div>` : ''}`;
    $('.rail').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) goView(b.dataset.view); });
    if (DEMO) $('.demo-banner').addEventListener('click', async e => {
      const b = e.target.closest('[data-as]'); if (!b || b.classList.contains('active')) return;
      document.querySelectorAll('.demo-banner [data-as]').forEach(x => x.classList.toggle('active', x === b));
      A.setMe(Number(b.dataset.as));
      S.current = null; S.messages = []; S.filter = 'all'; S.brokerFilter = ''; S.q = '';
      await reloadBootstrap(); await loadChats(); goView(S.view);
      toast(b.dataset.as === '1' ? 'Você está vendo como administrador' : 'Agora você vê o que a corretora Ana vê');
    });
  }
  function goView(v) {
    S.view = v;
    document.querySelectorAll('.rail-btn').forEach(b => b.classList.toggle('active', b.dataset.view === v));
    if (v === 'inbox') renderInbox();
    if (v === 'funil') renderFunnel();
    if (v === 'painel') renderDashboard();
    if (v === 'arquivo') renderArchive();
    if (v === 'fila') { if (isAdmin()) renderQueue(); else goView('inbox'); }
    if (v === 'config') renderConfig();
  }

  // ================= conversas =================
  function renderInbox() {
    $('#view').innerHTML = `
      <div class="inbox ${store.get('hideDetail', false) ? 'hide-detail' : ''}" id="inbox">
        <section class="list-pane">
          <div id="wa-warn"></div>
          <div id="push-banner"></div>
          <div class="list-head">
            <div class="list-title"><h1>Conversas${DEMO ? '<span class="demo-chip">Demo</span>' : ''}</h1><button class="theme-switch" id="theme-switch" role="switch" aria-label="Tema escuro">${I.sun}<span class="knob"></span>${I.moon}</button></div>
            <div class="my-queue" id="my-queue" ${myQueueHtml() ? '' : 'hidden'}>${myQueueHtml()}</div>
            <div class="search">${I.search}<input class="input" id="q" placeholder="Buscar nome, número ou anúncio" value="${esc(S.q)}" autocomplete="off"></div>
            <div class="tabs" id="tabs"></div>
            <div class="filters" id="filters"></div>
          </div>
          <div class="chat-list" id="chat-list"></div>
        </section>
        <section class="chat-pane" id="chat-pane"></section>
        <aside class="detail-pane" id="detail-pane"></aside>
      </div>`;
    $('#q').addEventListener('input', e => { S.q = e.target.value; renderList(); });
    const ts = $('#theme-switch');
    const syncSwitch = () => { const dark = store.get('theme', 'dark') !== 'light'; ts.classList.toggle('on', dark); ts.setAttribute('aria-checked', String(dark)); };
    syncSwitch();
    ts.onclick = () => { store.set('theme', store.get('theme', 'dark') === 'light' ? 'dark' : 'light'); applyTheme(); syncSwitch(); };
    const list = $('#chat-list');
    list.addEventListener('click', e => {
      const mb = e.target.closest('[data-cmenu]'); if (mb) { e.stopPropagation(); openChatMenu(mb.dataset.cmenu, mb); return; }
      if (list._lp) { list._lp = false; return; }
      const it = e.target.closest('[data-chat]'); if (it) openChat(it.dataset.chat);
    });
    // computador: botão direito · celular: segurar o dedo na conversa
    list.addEventListener('contextmenu', e => { const it = e.target.closest('[data-chat]'); if (!it) return; e.preventDefault(); openChatMenu(it.dataset.chat, it); });
    let lpT = null, lx = 0, ly = 0;
    list.addEventListener('touchstart', e => {
      const it = e.target.closest('[data-chat]'); if (!it) return;
      lx = e.touches[0].clientX; ly = e.touches[0].clientY;
      lpT = setTimeout(() => { lpT = null; list._lp = true; if (navigator.vibrate) navigator.vibrate(15); openChatMenu(it.dataset.chat, it, true); }, 450);
    }, { passive: true });
    list.addEventListener('touchmove', e => { if (lpT && (Math.abs(e.touches[0].clientX - lx) > 8 || Math.abs(e.touches[0].clientY - ly) > 8)) { clearTimeout(lpT); lpT = null; } }, { passive: true });
    list.addEventListener('touchend', () => { if (lpT) { clearTimeout(lpT); lpT = null; } else if (list._lp) setTimeout(() => { list._lp = false; }, 400); });
    renderWaWarn(); renderListFilters(); renderList(); renderPushBanner();
    if (S.current && S.chats.has(S.current)) openChat(S.current, true); else renderChatPane();
  }
  function renderWaWarn() {
    const el = $('#wa-warn'); if (!el) return;
    const bad = ['close', 'offline', 'missing', 'connecting'].includes(S.wa.state);
    el.innerHTML = bad ? `<div class="wa-warn"><span>${S.wa.state === 'connecting' ? 'WhatsApp aguardando conexão' : 'WhatsApp desconectado'}</span>${isAdmin() ? '<button class="btn sm" id="go-wa">Conectar</button>' : ''}</div>` : '';
    const b = $('#go-wa'); if (b) b.onclick = () => goView('config');
  }
  function visibleChats() {
    const q = S.q.trim().toLowerCase(); const qd = q.replace(/\D/g, '');
    return [...S.chats.values()].filter(c => {
      if (isOut(c)) return false;
      if (boughtHidden(c) && !q && S.stageFilter !== 'comprou') return false;
      if (S.filter === 'mine' && c.assigned_to !== S.me.id) return false;
      if (S.filter === 'unread' && !(c.unread > 0 || c.assigned_to == null)) return false;
      if (S.tagFilter && !c.tags.includes(Number(S.tagFilter))) return false;
      if (S.stageFilter && c.stage !== S.stageFilter) return false;
      if (S.brokerFilter && String(c.assigned_to) !== S.brokerFilter) return false;
      if (q) {
        const hay = `${chatName(c)} ${c.push_name || ''} ${c.last_text || ''} ${c.ad_title || ''}`.toLowerCase();
        if (!hay.includes(q) && !(qd && c.phone && c.phone.includes(qd))) return false;
      }
      return true;
    }).sort((a, b) => (b.last_at || b.created_at) - (a.last_at || a.created_at));
  }
  function renderListFilters() {
    const tabs = $('#tabs'); if (!tabs) return;
    const all = [...S.chats.values()].filter(c => !isOut(c) && !boughtHidden(c));
    const counts = {
      all: all.length, mine: all.filter(c => c.assigned_to === S.me.id).length,
      unread: all.filter(c => c.unread > 0 || c.assigned_to == null).length,
    };
    if (S.filter === 'queue') S.filter = 'unread';
    const defs = [['all', 'Todas'], ['mine', 'Minhas'], ['unread', 'Não lidas']];
    tabs.innerHTML = defs.map(([k, l]) => `<button class="tab ${S.filter === k ? 'active' : ''}" data-f="${k}">${l}<span class="count">${counts[k]}</span></button>`).join('');
    tabs.onclick = e => { const b = e.target.closest('[data-f]'); if (b) { S.filter = b.dataset.f; renderListFilters(); renderList(); } };
    $('#filters').innerHTML = `
      <select class="input" id="f-stage" aria-label="Etapa"><option value="">Etapas</option><option value="novo" ${S.stageFilter === 'novo' ? 'selected' : ''}>Aguardando 1ª resposta</option>${S.stages.map(s => `<option value="${s.id}" ${S.stageFilter === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
      <select class="input" id="f-tag" aria-label="Etiqueta"><option value="">Etiquetas</option>${S.tags.map(t => `<option value="${t.id}" ${String(S.tagFilter) === String(t.id) ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
      ${isAdmin() ? `<select class="input" id="f-broker" aria-label="Corretor"><option value="">Corretores</option>${brokers().map(u => `<option value="${u.id}" ${S.brokerFilter === String(u.id) ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}`;
    $('#f-stage').onchange = e => { S.stageFilter = e.target.value; renderList(); };
    $('#f-tag').onchange = e => { S.tagFilter = e.target.value; renderList(); };
    const fb = $('#f-broker'); if (fb) fb.onchange = e => { S.brokerFilter = e.target.value; renderList(); };
  }
  let listTimer;
  function scheduleListRender() { clearTimeout(listTimer); listTimer = setTimeout(() => { renderListFilters(); renderList(); }, 60); }
  function renderList() {
    const el = $('#chat-list'); if (!el) return;
    const list = visibleChats();
    if (!list.length) {
      el.innerHTML = `<div class="empty">${I.inbox}<strong>${S.chats.size ? 'Nada por aqui' : 'Nenhuma conversa ainda'}</strong><span>${S.chats.size ? 'Ajuste a busca ou os filtros.' : 'Quando um cliente clicar no anúncio e mandar mensagem, a conversa aparece aqui na hora.'}</span></div>`;
      return;
    }
    el.innerHTML = list.map(c => {
      const broker = c.assigned_to ? userById(c.assigned_to) : null;
      const chips = [];
      if (c.origin === 'anuncio') chips.push(`<span class="chip ad">${esc(c.ad_title ? trunc(c.ad_title, 22) : 'Anúncio')}</span>`);
      if (c.assigned_to == null && c.held) chips.push('<span class="chip held">Represado</span>');
      else if (c.assigned_to == null) chips.push('<span class="chip queue">Fila</span>');
      else if (isAdmin() && broker) chips.push(`<span class="chip">${esc(broker.name.split(' ')[0])}</span>`);
      c.tags.slice(0, 2).forEach(id => { const t = tagById(id); if (t) chips.push(`<span class="chip"><span class="sw" style="background:${esc(t.color)}"></span>${esc(t.name)}</span>`); });
      const prefix = c.last_from_me ? 'Você: ' : '';
      return `<div class="chat-item ${S.current === c.id ? 'active' : ''} ${c.unread ? 'unread' : ''}" data-chat="${esc(c.id)}" role="button" tabindex="0">
        ${avatarHtml(c)}
        <div style="min-width:0"><div class="name">${esc(chatName(c))}</div><div class="preview">${esc(prefix + (c.last_text || ''))}</div>${chips.length ? `<div class="chips">${chips.join('')}</div>` : ''}</div>
        <div class="meta"><span class="time">${fmtTime(c.last_at || c.created_at)}</span><span class="meta-row">${c.unread ? `<span class="badge">${c.unread}</span>` : ''}<button class="ci-menu" data-cmenu="${esc(c.id)}" aria-label="Opções da conversa">${I.chevron}</button></span></div>
      </div>`;
    }).join('');
  }
  const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  async function openChat(id, keep) {
    const changed = S.current !== id;
    if (changed && S.current) cacheMsgs(S.current);
    S.current = id;
    $('#inbox')?.classList.add('has-chat');
    document.querySelectorAll('.chat-item').forEach(el => el.classList.toggle('active', el.dataset.chat === id));
    if (changed) { cancelRecording(); replyTo = null; selIds = null; }
    const cached = msgCache.get(id);
    if (changed || !keep) {
      // abre na hora com o que já foi carregado antes; atualiza em seguida
      if (cached) { S.messages = cached.messages; S.hasMore = cached.hasMore; renderChatPane(false); renderDetail(); }
      else { S.messages = []; renderChatPane(true); }
    }
    try {
      const r = await A.get(`/api/chats/${encodeURIComponent(id)}`);
      if (S.current !== id) return;
      S.chats.set(id, r.chat);
      const next = [...r.messages, ...(temps.get(id) || [])];
      const same = cached && sig(cached.messages) === sig(next) && S.messages === cached.messages;
      S.messages = next; S.hasMore = r.hasMore;
      cacheMsgs(id);
      if (!same) { if ($('#messages')) { renderChatHead(); renderQueueBar(); renderMessages(true); } else renderChatPane(); }
      else { renderChatHead(); renderQueueBar(); }
      renderDetail();
      markRead(id);
    } catch (e) { toast(e.message, true); }
  }
  function closeChat() {
    selIds = null;
    if (S.current) cacheMsgs(S.current);
    S.current = null; S.messages = [];
    $('#inbox')?.classList.remove('has-chat', 'show-detail');
    renderChatPane(); renderDetail(); renderList();
  }
  function openChatMenu(id, anchor, touch) {
    closeMsgMenu();
    const c = S.chats.get(id); if (!c) return;
    const pop = document.createElement('div'); pop.className = 'msg-pop';
    pop.innerHTML = c.unread
      ? `<button data-act="read">${I.check2}<span>Marcar como lida</span></button>`
      : `<button data-act="unread">${I.unread}<span>Marcar como não lida</span></button>`;
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect(); const pw = pop.offsetWidth, ph = pop.offsetHeight;
    const left = Math.max(8, Math.min(r.right - pw, innerWidth - pw - 8));
    let top = r.bottom + 4; if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 4);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    // no celular, o toque que soltou o dedo não pode fechar o menu
    setTimeout(() => document.addEventListener('click', closeMsgMenu, { once: true }), touch ? 600 : 0);
    pop.onclick = e => {
      const b = e.target.closest('[data-act]'); if (!b) return; e.stopPropagation(); closeMsgMenu();
      if (b.dataset.act === 'unread') markUnread(id);
      else { const cc = S.chats.get(id); markRead(id); if (cc) { cc.unread = 0; scheduleListRender(); } }
    };
  }
  async function markUnread(id) {
    try {
      await A.post(`/api/chats/${encodeURIComponent(id)}/unread`);
      const c = S.chats.get(id); if (c && !c.unread) c.unread = 1;
      // se estava aberta, sai dela para não ser lida de novo na hora (igual ao WhatsApp)
      if (S.current === id) closeChat(); else scheduleListRender();
      updateTitle();
      const who = c && c.assigned_to && c.assigned_to !== S.me.id ? userById(c.assigned_to) : null;
      toast(who ? `Marcada como não lida. ${who.name} foi avisado(a).` : 'Marcada como não lida');
    } catch (e) { toast(e.message, true); }
  }
  function markRead(id) {
    const c = S.chats.get(id);
    if (c && c.unread > 0) { c.unread = 0; renderList(); updateTitle(); A.post(`/api/chats/${encodeURIComponent(id)}/read`).catch(() => {}); }
  }

  // posição do corretor na fila de distribuição
  function myQueueHtml() {
    const q = S.me && S.me.role !== 'admin' ? S.myQueue : null;
    if (q && q.state === 'on') return q.pos === 1 ? '<span class="mq-pos first">1º</span><span>Próximo a receber lead</span>' : `<span class="mq-pos">${q.pos}º</span><span>na fila de distribuição</span>`;
    if (q && q.state === 'hold') return `<span class="mq-dot"></span><span>Fora do horário de distribuição · volta às ${esc(q.end || '')}</span>`;
    return '';
  }
  function renderMyQueue() {
    const el = $('#my-queue'); if (!el) return;
    const html = myQueueHtml(); el.innerHTML = html; el.hidden = !html;
  }
  function renderChatPane(loading) {
    const pane = $('#chat-pane'); if (!pane) return;
    const c = S.chats.get(S.current);
    $('#inbox').classList.toggle('no-detail', !c);
    if (!c) {
      pane.innerHTML = `<div class="chat-empty"><div><div class="big">${I.chat}</div><strong>Escolha uma conversa</strong><p>As mensagens do WhatsApp aparecem aqui em tempo real,<br>do jeito que chegam no celular.</p></div></div>`;
      return;
    }
    pane.innerHTML = `
      <header class="chat-head" id="chat-head"></header>
      <div id="queue-bar"></div>
      <div class="messages" id="messages">${loading ? '<div class="sys">Carregando…</div>' : ''}</div>
      <div class="composer" id="composer">
        <div class="qr-pop" id="qr-pop" hidden></div>
        <div class="reply-bar" id="reply-bar" hidden></div>
        <div class="attach-preview" id="attach-preview" hidden></div>
        <div class="composer-row">
          <button class="icon-btn" id="attach-btn" type="button" aria-label="Anexar arquivo (documento)" title="Arquivo (vai como documento)">${I.clip}</button>
          <button class="icon-btn" id="media-btn" type="button" aria-label="Enviar fotos e vídeos" title="Fotos e vídeos">${I.image}</button>
          <input type="file" id="file-in" hidden>
          <input type="file" id="media-in" accept="image/*,video/*" multiple hidden>
          <textarea id="compose" rows="1" placeholder="Digite uma mensagem. Use / para respostas rápidas"></textarea>
          <button class="send-btn" id="send-btn" type="button" aria-label="Enviar">${I.send}</button>
          <button class="send-btn mic-btn" id="mic-btn" type="button" aria-label="Gravar áudio" title="Gravar áudio">${I.mic}</button>
        </div>
        <div class="rec-row" id="rec-row" hidden>
          <button class="icon-btn" id="rec-cancel" type="button" aria-label="Descartar áudio" title="Descartar">${I.trash}</button>
          <span class="rec-dot"></span><span class="rec-time num" id="rec-time">0:00</span>
          <span class="rec-hint">Gravando…</span>
          <button class="send-btn" id="rec-send" type="button" aria-label="Enviar áudio">${I.send}</button>
        </div>
      </div>
      <div class="sel-bar" id="sel-bar" hidden>
        <button class="icon-btn" id="sel-cancel" type="button" aria-label="Cancelar seleção" title="Cancelar">${I.x}</button>
        <span class="sel-count" id="sel-count">1 selecionada</span>
        <button class="btn primary" id="sel-fw" type="button">${I.forward}<span>Encaminhar</span></button>
      </div>`;
    renderChatHead(); renderQueueBar(); if (!loading) renderMessages(true);
    if (!pane._swipe) { pane._swipe = true; bindSwipeBack(pane); }
    bindComposer();
  }
  function renderChatHead() {
    const el = $('#chat-head'); const c = S.chats.get(S.current); if (!el || !c) return;
    const canAssign = isAdmin() || c.assigned_to == null || c.assigned_to === S.me.id;
    el.innerHTML = `
      <button class="icon-btn back-btn" id="back-btn" aria-label="Voltar">${I.back}</button>
      ${avatarHtml(c, '', true)}
      <div class="who"><strong>${esc(chatName(c))}</strong><span class="${c.phone ? 'num' : ''}">${esc(phoneLabel(c))}</span></div>
      <div class="actions">
        <select class="input" id="head-stage" aria-label="Etapa do lead">${c.stage === 'novo' ? '<option value="" selected disabled>Sem resposta</option>' : ''}${S.stages.map(s => `<option value="${s.id}" ${c.stage === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}<optgroup label="Encerrar">${S.outStages.map(s => `<option value="${s.id}" ${c.stage === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</optgroup></select>
        ${canAssign ? `<select class="input" id="head-assign" aria-label="Corretor responsável"><option value="">Fila (sem corretor)</option>${brokers().map(u => `<option value="${u.id}" ${c.assigned_to === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
        <button class="icon-btn" id="info-btn" aria-label="Ficha do lead" title="Ficha do lead">${I.info}</button>
      </div>`;
    $('#back-btn').onclick = closeChat;
    $('#info-btn').onclick = () => toggleDetail();
    $('#head-stage').onchange = e => {
      const v = e.target.value;
      if (v === 'perdido' || v === 'arquivado') { renderChatHead(); confirmOut(c, v); }
      else { patchChat({ stage: v }); if (v === 'comprou') toast('Venda registrada! O lead sai das conversas e fica em Perdidos e arquivados › Arquivados.'); }
    };
    const ha = $('#head-assign'); if (ha) ha.onchange = e => patchChat({ assigned_to: e.target.value ? Number(e.target.value) : null });
  }
  function renderQueueBar() {
    const el = $('#queue-bar'); const c = S.chats.get(S.current); if (!el || !c) return;
    if (isOut(c)) {
      el.innerHTML = `<div class="queue-bar out"><span>${c.stage === 'perdido' ? 'Lead marcado como perdido.' : 'Lead arquivado.'} Ele não aparece nas conversas nem no funil.</span><button class="btn sm" id="restore">${I.undo}Reativar</button></div>`;
      $('#restore').onclick = () => patchChat({ restore: true });
      return;
    }
    el.innerHTML = c.assigned_to == null ? `<div class="queue-bar"><span>Este lead está na fila, sem corretor.</span><button class="btn sm primary" id="claim">Assumir atendimento</button></div>` : '';
    const b = $('#claim'); if (b) b.onclick = () => patchChat({ assigned_to: S.me.id });
  }
  async function patchChat(patch) {
    const id = S.current;
    try {
      const r = await A.patch(`/api/chats/${encodeURIComponent(id)}`, patch);
      patchChat.last = r;
      if (!canSeeChat(r.chat)) { onChatRemoved(id); toast('Lead transferido'); return; }
      S.chats.set(id, r.chat); renderChatHead(); renderQueueBar(); renderDetail(); scheduleListRender();
      if (DEMO) { const m = await A.get(`/api/chats/${encodeURIComponent(id)}`); S.messages = m.messages; renderMessages(true); }
    } catch (e) { toast(e.message, true); renderChatHead(); }
  }

  function msgHtml(m) {
    if (m.kind === 'system') return `<div class="sys">${esc(m.body)} · ${hhmm(m.ts)}</div>`;
    const author = m.author_id ? userById(m.author_id) : null;
    if (m.kind === 'note') {
      return `<div class="msg note"><div class="author">Nota interna · ${esc(author?.name || '')}</div><div class="body">${richText(m.body)}</div><div class="foot">${hhmm(m.ts)}</div></div>`;
    }
    const src = m._tmp ? (m._blob || '') : DEMO ? demoMedia(m) : `/api/media/${encodeURIComponent(m.id)}`;
    let media = '';
    if (m._tmp && m.kind !== 'text') {
      media = (m._blob ? (m.kind === 'video' ? `<video class="media" src="${m._blob}#t=0.1" muted playsinline preload="metadata"></video>` : `<img class="media" src="${m._blob}" alt="Imagem">`) : `<div class="doc">${I.doc}<span>${esc(m.file_name || 'Arquivo')}</span></div>`)
        + (m.status === 'SENDING' ? `<div class="up-bar"><i data-upbar="${esc(m.id)}" style="width:${m._up || 0}%"></i></div>` : '');
    }
    else if (m.deleted) media = '';
    else if (m.kind === 'image' || m.kind === 'sticker') media = `<a href="${src}" target="_blank" rel="noopener" data-photo="${src}" data-title="${esc(m.body || 'Foto')}" data-dl="${esc(m.file_name || 'foto.jpg')}"><img class="media" src="${src}" alt="Imagem" loading="lazy"></a>`;
    else if (m.kind === 'video') media = `<video class="media" src="${src}" controls preload="metadata"></video>`;
    else if (m.kind === 'audio') media = `<audio src="${src}" controls preload="none"></audio>`;
    else if (m.kind === 'document') media = `<a class="doc" href="${src}" target="_blank" rel="noopener">${I.doc}<span>${esc(m.file_name || 'Documento')}</span></a>`;
    let body = '';
    if (m.deleted) body = 'Mensagem apagada';
    else if (m.kind === 'location') { const [lat, rest] = [m.body.split(' · ')[0], m.body.split(' · ').slice(1).join(' · ')]; body = `📍 <a href="https://maps.google.com/?q=${esc(lat)}" target="_blank" rel="noopener">Ver localização</a>${rest ? ' · ' + esc(rest) : ''}`; }
    else if (m.kind === 'contact') body = '👤 ' + esc(m.body);
    else if (m.kind === 'other') body = '<i>Mensagem não suportada. Veja no celular.</i>';
    else if (m.body) body = richText(m.body);
    let ticks = '';
    if (m.from_me) {
      const st = m.status || '';
      if (st === 'READ' || st === 'PLAYED') ticks = `<span class="ticks read">${I.check2}</span>`;
      else if (st === 'DELIVERY_ACK') ticks = `<span class="ticks">${I.check2}</span>`;
      else if (st === 'SERVER_ACK') ticks = `<span class="ticks">${I.check}</span>`;
      else if (st === 'ERROR') ticks = `<span class="ticks" style="color:var(--danger)">${I.alert}</span>`;
      else ticks = `<span class="ticks">${I.clock}</span>`;
      if (m._tmp && st === 'SENDING' && m.kind !== 'text') ticks = `<span class="up-txt num" data-up="${esc(m.id)}">${(m._up || 0) < 100 ? `${m._up || 0}%` : (m._done || 'Enviando ao WhatsApp…')}</span>` + ticks;
      if (m._tmp && st === 'ERROR') ticks = `<button class="retry" data-retry="${esc(m.id)}">Não enviado · Tentar de novo</button>` + ticks;
    }
    const who = m.from_me ? (author ? author.name : 'Pelo celular') : '';
    return `<div class="msg ${m.from_me ? 'out' : 'in'} ${m.deleted ? 'deleted' : ''} ${m._tmp ? 'sending' : ''} ${selIds && selIds.has(m.id) ? 'sel' : ''}" data-mid="${esc(m.id)}">
      ${m._tmp ? '' : `<button class="msg-menu-btn" data-menu="${esc(m.id)}" aria-label="Opções da mensagem">${I.chevron}</button>`}
      ${m.from_me ? `<div class="author">${esc(who)}</div>` : ''}
      ${m.reply_id ? `<button class="quote in-msg ${m.reply_from_me ? 'me' : ''}" data-goto="${esc(m.reply_id)}"><b>${esc(replyWho(!!m.reply_from_me, (S.messages.find(x => x.id === m.reply_id) || {}).author_id))}</b><span>${esc(m.reply_text || '')}</span></button>` : ''}
      ${media}${body ? `<div class="body">${body}</div>` : ''}
      <div class="foot">${m.edited ? 'editada · ' : ''}${hhmm(m.ts)}${ticks}</div></div>`;
  }
  // ---------- cache de conversas e envio instantâneo ----------
  const msgCache = new Map();      // conversa -> mensagens já carregadas (abre na hora)
  const temps = new Map();         // conversa -> balões "enviando" ainda sem confirmação
  const knownReal = new Set();
  const sig = (list) => list.map(m => `${m.id}:${m.status || ''}:${m.deleted ? 1 : 0}:${m.edited ? 1 : 0}:${m.body ? m.body.length : 0}`).join('|');
  function cacheMsgs(id) {
    if (!id) return;
    msgCache.delete(id); msgCache.set(id, { messages: S.messages, hasMore: S.hasMore });
    while (msgCache.size > 40) msgCache.delete(msgCache.keys().next().value);
  }
  function addTemp(chatId, t) {
    if (!temps.has(chatId)) temps.set(chatId, []);
    temps.get(chatId).push(t);
    if (S.current === chatId) { S.messages.push(t); appendMsg(t, true); }
  }
  function dropTemp(chatId, tmp) {
    const list = temps.get(chatId) || [];
    const t = list.find(x => x.id === tmp);
    temps.set(chatId, list.filter(x => x.id !== tmp));
    if (t?._blob) setTimeout(() => URL.revokeObjectURL(t._blob), 5000);
    const arr = S.current === chatId ? S.messages : msgCache.get(chatId)?.messages;
    if (arr) { const i = arr.findIndex(x => x.id === tmp); if (i >= 0) arr.splice(i, 1); }
    if (S.current === chatId) document.querySelector(`#messages .msg[data-mid="${CSS.escape(tmp)}"]`)?.remove();
  }
  function resolveTemp(chatId, tmp, real) {
    if (!real) { dropTemp(chatId, tmp); return; }
    const pending = (temps.get(chatId) || []).some(x => x.id === tmp);
    if (pending) { knownReal.add(real.id); dropTemp(chatId, tmp); }
    onMessageEvent(chatId, real);
  }
  function failTemp(chatId, tmp, e) {
    const t = (temps.get(chatId) || []).find(x => x.id === tmp); if (!t) return;
    t.status = 'ERROR'; t._err = e?.message || 'Não enviado';
    if (S.current === chatId) patchMsg(t);
    toast(`${t.kind === 'text' ? 'Mensagem' : 'Arquivo'} não enviado: ${t._err}`, true);
  }
  function retryTemp(tmp) {
    const id = S.current; const t = (temps.get(id) || []).find(x => x.id === tmp); if (!t) return;
    dropTemp(id, tmp);
    if (t.kind === 'text') queueText(id, t.body, t._replyTo);
    else if (t._qr) queueQuickFile(id, t._qr, t._idx, t.body);
    else queueFile(id, t._file, t.body, t._asDoc);
  }
  let sendChain = Promise.resolve();
  function queueText(chatId, text, replyId) {
    const tmp = 'tmp_' + Math.random().toString(36).slice(2);
    const orig = replyId ? S.messages.find(x => x.id === replyId) : null;
    addTemp(chatId, { id: tmp, chat_id: chatId, from_me: true, kind: 'text', body: text, ts: Date.now(), status: 'SENDING', author_id: S.me.id, _tmp: true, _replyTo: replyId,
      reply_id: orig ? orig.id : null, reply_text: orig ? quoteText(orig) : null, reply_from_me: orig ? !!orig.from_me : false });
    // em ordem: uma mensagem só sai depois da anterior
    sendChain = sendChain.then(() => A.post(`/api/chats/${encodeURIComponent(chatId)}/send`, { text, replyTo: replyId || null })
      .then(r => resolveTemp(chatId, tmp, r.message)).catch(e => failTemp(chatId, tmp, e)));
  }
  function queueFile(chatId, file, caption, asDoc, blobUrl) {
    const tmp = 'tmp_' + Math.random().toString(36).slice(2);
    const type = file.type || '';
    const kind = asDoc ? 'document' : type.startsWith('image/') ? 'image' : type.startsWith('video/') ? 'video' : 'document';
    const done = kind === 'video' ? 'Preparando o vídeo…' : 'Enviando ao WhatsApp…';
    const t = { id: tmp, chat_id: chatId, from_me: true, kind, body: caption || '', file_name: file.name, ts: Date.now(), status: 'SENDING', author_id: S.me.id, _tmp: true, _up: 0, _file: file, _asDoc: !!asDoc, _done: done, _blob: kind === 'image' || kind === 'video' ? (blobUrl || URL.createObjectURL(file)) : null };
    addTemp(chatId, t);
    uploadFile(chatId, file, caption, p => {
      t._up = p;
      const el = document.querySelector(`[data-up="${tmp}"]`); if (el) el.textContent = p < 100 ? `${p}%` : done;
      const bar = document.querySelector(`[data-upbar="${tmp}"]`); if (bar) bar.style.width = `${p}%`;
    }, asDoc).then(r => resolveTemp(chatId, tmp, r.message)).catch(e => failTemp(chatId, tmp, e));
  }
  // resposta rápida com mídia: 1 arquivo leva o texto como legenda; vários = texto primeiro e depois os arquivos
  function queueQuick(chatId, qr, text) {
    const media = qr.media || [];
    if (media.length > 1 && text) queueText(chatId, text);
    media.forEach((m, i) => queueQuickFile(chatId, qr, i, media.length === 1 ? text : ''));
  }
  function queueQuickFile(chatId, qr, idx, caption) {
    const m = qr.media[idx]; if (!m) return;
    const tmp = 'tmp_' + Math.random().toString(36).slice(2);
    addTemp(chatId, { id: tmp, chat_id: chatId, from_me: true, kind: 'document', body: caption || '', file_name: m.name, ts: Date.now(), status: 'SENDING', author_id: S.me.id, _tmp: true, _up: 100, _qr: qr, _idx: idx });
    sendChain = sendChain.then(() => A.post(`/api/chats/${encodeURIComponent(chatId)}/send-quick`, { qrId: qr.id, idx, caption: caption || '' })
      .then(r => resolveTemp(chatId, tmp, r.message)).catch(e => failTemp(chatId, tmp, e)));
  }
  // atualiza só o balão que mudou (sem redesenhar a conversa inteira)
  function patchMsg(m) {
    const el = $('#messages'); if (!el) return;
    const old = m.kind !== 'system' && el.querySelector(`.msg[data-mid="${CSS.escape(m.id)}"]`);
    if (!old) return renderMessages(false);
    const box = document.createElement('div'); box.innerHTML = msgHtml(m);
    const neu = box.firstElementChild;
    // mantém a imagem/vídeo já carregados se nada mudou neles
    const om = old.querySelector('img.media, video.media, audio'), nm = neu.querySelector('img.media, video.media, audio');
    if (om && nm && om.getAttribute('src') === nm.getAttribute('src')) nm.replaceWith(om);
    old.replaceWith(neu);
  }
  function appendMsg(m, forceScroll) {
    const el = $('#messages'); if (!el) return;
    const prev = S.messages[S.messages.length - 2];
    if (!prev || m.kind === 'system' || new Date(prev.ts).toDateString() !== new Date(m.ts).toDateString() || el.querySelector(':scope > .sys:only-child')) return renderMessages(true);
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 160;
    el.insertAdjacentHTML('beforeend', msgHtml(m));
    if (forceScroll || nearBottom || m.from_me) el.scrollTop = el.scrollHeight;
  }

  function renderMessages(scroll) {
    const el = $('#messages'); if (!el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
    let html = S.hasMore ? '<button class="btn sm" id="more-btn" style="align-self:center">Carregar mensagens anteriores</button>' : '';
    let lastDay = '';
    for (const m of S.messages) {
      const d = new Date(m.ts).toDateString();
      if (d !== lastDay) { html += `<div class="day">${dayLabel(m.ts)}</div>`; lastDay = d; }
      html += msgHtml(m);
    }
    if (!S.messages.length) html += '<div class="sys">Nenhuma mensagem ainda</div>';
    el.innerHTML = html;
    const more = $('#more-btn'); if (more) more.onclick = loadMore;
    bindMessageMenu(el);
    if (scroll || nearBottom) el.scrollTop = el.scrollHeight;
  }
  async function loadMore() {
    const first = S.messages[0]; if (!first) return;
    const el = $('#messages'); const h = el.scrollHeight;
    const r = await A.get(`/api/chats/${encodeURIComponent(S.current)}?before=${first.ts}`);
    S.messages = [...r.messages, ...S.messages]; S.hasMore = r.hasMore; cacheMsgs(S.current);
    renderMessages(false); el.scrollTop = el.scrollHeight - h;
  }

  let pendingFile = null; let pendingQr = null; let pendingMedia = null;
  function bindComposer() {
    pendingQr = null;
    const ta = $('#compose'); const pop = $('#qr-pop'); let sel = 0; let items = [];
    const autosize = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; toggleMic(); };
    // microfone no lugar do enviar quando a caixa está vazia (igual ao WhatsApp)
    const toggleMic = () => { const empty = !ta.value.trim() && !pendingFile && !pendingQr && !pendingMedia; $('#send-btn').hidden = empty; $('#mic-btn').hidden = !empty; };
    bindRecorder(toggleMic);
    const draftKey = 'draft:' + S.current;
    ta.value = store.get(draftKey, ''); autosize();
    const showQr = () => {
      const v = ta.value;
      if (!v.startsWith('/') || v.includes('\n')) { pop.hidden = true; return; }
      const term = v.slice(1).toLowerCase();
      items = S.quickReplies.filter(r => r.shortcut.toLowerCase().includes(term) || r.text.toLowerCase().includes(term));
      if (!items.length) { pop.hidden = true; return; }
      sel = Math.min(sel, items.length - 1);
      pop.innerHTML = items.map((r, i) => `<button type="button" data-i="${i}" class="${i === sel ? 'sel' : ''}"><b>/${esc(r.shortcut)}</b><span>${(r.media || []).length ? `${I.clip}` : ''}${esc(trunc(r.text || (r.media || []).map(m => m.name).join(' · '), 90))}</span></button>`).join('');
      pop.hidden = false;
    };
    const pick = (i) => {
      const r = items[i]; if (!r) return;
      ta.value = r.text || ''; pop.hidden = true;
      if ((r.media || []).length) setQuickMedia(r); else clearQuickMedia();
      autosize(); ta.focus();
    };
    // resposta rápida com mídia: mostra os arquivos acima da caixa; o texto vira a legenda
    const setQuickMedia = (r) => {
      pendingFile = null; pendingQr = r;
      const ap = $('#attach-preview'); ap.hidden = false;
      ap.innerHTML = `${I.clip}<span>${r.media.map(m => esc(m.name)).join(' · ')}${r.media.length > 1 ? ` <b>(${r.media.length} arquivos)</b>` : ''}</span><button class="icon-btn" id="rm-file" aria-label="Remover mídia">${I.x}</button>`;
      $('#rm-file').onclick = () => { clearQuickMedia(); toggleMic(); };
    };
    const clearQuickMedia = () => { if (!pendingQr) return; pendingQr = null; $('#attach-preview').hidden = true; };
    pop.onmousedown = e => { const b = e.target.closest('[data-i]'); if (b) { e.preventDefault(); pick(Number(b.dataset.i)); } };
    ta.addEventListener('input', () => { autosize(); showQr(); store.set(draftKey, ta.value); });
    ta.addEventListener('keydown', e => {
      if (!pop.hidden) {
        if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % items.length; showQr(); return; }
        if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; showQr(); return; }
        if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); pick(sel); return; }
        if (e.key === 'Escape') { pop.hidden = true; return; }
      }
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && window.matchMedia('(min-width: 761px)').matches) { e.preventDefault(); doSend(); }
    });
    $('#send-btn').onclick = doSend;
    const MAX_UP = 300 * 1024 * 1024;
    const clearPending = () => { (pendingMedia || []).forEach(x => x.url && URL.revokeObjectURL(x.url)); pendingFile = null; pendingMedia = null; $('#attach-preview').hidden = true; toggleMic(); };
    $('#attach-btn').onclick = () => $('#file-in').click();
    $('#media-btn').onclick = () => $('#media-in').click();
    // clipe: qualquer arquivo, sempre como documento (foto vai em qualidade original)
    $('#file-in').onchange = e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      if (f.size > MAX_UP) return toast('Arquivo acima de 300 MB. Compacte ou divida antes de enviar.', true);
      clearPending(); pendingFile = f; pendingQr = null;
      const mb = (f.size / 1048576).toFixed(1).replace('.', ',');
      const ap = $('#attach-preview'); ap.hidden = false;
      ap.innerHTML = `${I.doc}<span>${esc(f.name)} · ${mb} MB · vai como documento</span><span class="up-pct num" id="up-pct"></span><button class="icon-btn" id="rm-file" aria-label="Remover anexo">${I.x}</button>`;
      $('#rm-file').onclick = clearPending;
      ta.placeholder = 'Legenda (opcional)'; ta.focus(); toggleMic();
    };
    // fotos e vídeos: vão como mídia (aparecem na conversa do cliente, não como arquivo)
    $('#media-in').onchange = e => {
      let files = [...e.target.files]; e.target.value = '';
      if (!files.length) return;
      const big = files.filter(f => f.size > MAX_UP); if (big.length) toast(`${big.map(f => f.name).join(', ')}: acima de 300 MB`, true);
      files = files.filter(f => f.size <= MAX_UP && /^(image|video)\//.test(f.type || '')).slice(0, 10);
      if (!files.length) return;
      clearPending(); pendingQr = null;
      pendingMedia = files.map(f => ({ file: f, url: URL.createObjectURL(f), video: f.type.startsWith('video/') }));
      const total = files.reduce((a, f) => a + f.size, 0);
      const ap = $('#attach-preview'); ap.hidden = false;
      ap.innerHTML = `<div class="media-thumbs">${pendingMedia.map(x => x.video ? `<span class="mthumb"><video src="${x.url}#t=0.1" muted playsinline preload="metadata"></video><i>${I.play || '▶'}</i></span>` : `<span class="mthumb"><img src="${x.url}" alt=""></span>`).join('')}</div>
        <span>${files.length} ${files.length > 1 ? 'itens' : (pendingMedia[0].video ? 'vídeo' : 'foto')} · ${(total / 1048576).toFixed(1).replace('.', ',')} MB</span><button class="icon-btn" id="rm-file" aria-label="Remover">${I.x}</button>`;
      $('#rm-file').onclick = clearPending;
      ta.placeholder = files.length > 1 ? 'Legenda (vai na primeira)' : 'Legenda (opcional)'; ta.focus(); toggleMic();
    };
    async function doSend() {
      const text = ta.value.trim(); const id = S.current;
      if (!text && !pendingFile && !pendingMedia) return;
      // o balão aparece na hora; o envio continua por trás
      if (pendingQr) { queueQuick(id, pendingQr, text); pendingQr = null; $('#attach-preview').hidden = true; clearReply(); }
      else if (pendingMedia) { pendingMedia.forEach((x, i) => queueFile(id, x.file, i === 0 ? text : '', false, x.url)); pendingMedia = null; $('#attach-preview').hidden = true; }
      else if (pendingFile) { queueFile(id, pendingFile, text, true); pendingFile = null; $('#attach-preview').hidden = true; }
      else { queueText(id, text, replyTo); clearReply(); }
      ta.value = ''; store.set(draftKey, ''); autosize(); pop.hidden = true; toggleMic();
      ta.focus();
    }
  }

  // ---------- menu da mensagem (editar / apagar) ----------
  const EDIT_LIMIT = 15 * 60e3, DELETE_LIMIT = 48 * 3600e3;
  function bindMessageMenu(el) {
    if (el._menuBound) return; el._menuBound = true;
    // modo seleção: tocar no balão marca/desmarca (sem abrir foto, menu etc.)
    el.addEventListener('click', e => {
      if (!selIds) return;
      const bub = e.target.closest('.msg[data-mid]'); if (!bub) return;
      e.preventDefault(); e.stopPropagation(); toggleSel(bub.dataset.mid);
    }, true);
    el.addEventListener('click', e => {
      const rt = e.target.closest('[data-retry]'); if (rt) { e.stopPropagation(); retryTemp(rt.dataset.retry); return; }
      const b = e.target.closest('[data-menu]'); if (b) { e.stopPropagation(); openMsgMenu(b.dataset.menu, b); return; }
      const g = e.target.closest('[data-goto]');
      if (g) {
        const t = el.querySelector(`.msg[data-mid="${CSS.escape(g.dataset.goto)}"]`);
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1200); }
        else toast('A mensagem original é mais antiga. Toque em "Carregar mensagens anteriores".');
      }
    });
    // celular: segurar o dedo na mensagem abre o menu
    let t = null, sx = 0, sy = 0;
    el.addEventListener('touchstart', e => {
      const bub = e.target.closest('.msg[data-mid]'); if (!bub || e.target.closest('a, audio, video, button')) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      if (selIds) return;
      t = setTimeout(() => { t = null; if (navigator.vibrate) navigator.vibrate(15); openMsgMenu(bub.dataset.mid, bub); }, 450);
    }, { passive: true });
    el.addEventListener('touchmove', e => { if (t && (Math.abs(e.touches[0].clientX - sx) > 8 || Math.abs(e.touches[0].clientY - sy) > 8)) { clearTimeout(t); t = null; } }, { passive: true });
    el.addEventListener('touchend', () => { if (t) { clearTimeout(t); t = null; } });
    el.addEventListener('contextmenu', e => { if (e.target.closest('.msg[data-mid]') && 'ontouchstart' in window) e.preventDefault(); });
  }
  function closeMsgMenu() { document.querySelector('.msg-pop')?.remove(); document.querySelector('.msg.menu-on')?.classList.remove('menu-on'); }
  function openMsgMenu(id, anchor) {
    closeMsgMenu();
    const m = S.messages.find(x => x.id === id); if (!m || m._tmp) return;
    const age = Date.now() - m.ts;
    const opts = [];
    if (!m.deleted) opts.push(['reply', I.reply, 'Responder']);
    if (!m.deleted) opts.push(['forward', I.forward, 'Encaminhar']);
    if (m.from_me && m.kind === 'text' && !m.deleted && age < EDIT_LIMIT) opts.push(['edit', I.edit, 'Editar']);
    if (m.body && !m.deleted) opts.push(['copy', I.doc, 'Copiar texto']);
    if (m.from_me && !m.deleted && age < DELETE_LIMIT) opts.push(['all', I.trash, 'Apagar para todos', 'danger']);
    opts.push(['me', I.x, 'Apagar para mim']);
    const pop = document.createElement('div'); pop.className = 'msg-pop';
    pop.innerHTML = opts.map(([k, ic, l, c]) => `<button data-act="${k}" class="${c || ''}">${ic}<span>${l}</span></button>`).join('');
    document.body.appendChild(pop);
    const bub = anchor.closest('.msg') || anchor; bub.classList.add('menu-on');
    const r = bub.getBoundingClientRect(); const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let left = m.from_me ? r.right - pw : r.left; left = Math.max(8, Math.min(left, innerWidth - pw - 8));
    let top = r.bottom + 6; if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    setTimeout(() => document.addEventListener('click', closeMsgMenu, { once: true }), 0);
    pop.onclick = async e => {
      const b = e.target.closest('[data-act]'); if (!b) return; e.stopPropagation(); closeMsgMenu();
      const base = `/api/chats/${encodeURIComponent(S.current)}/messages/${encodeURIComponent(m.id)}`;
      if (b.dataset.act === 'reply') return startReply(m);
      if (b.dataset.act === 'forward') return startSelect(m.id);
      if (b.dataset.act === 'copy') { try { await navigator.clipboard.writeText(m.body); toast('Texto copiado'); } catch { toast('Não consegui copiar', true); } return; }
      if (b.dataset.act === 'edit') return modal(`<h3>Editar mensagem</h3>
          <div class="field"><label for="em-text">O cliente vê a mensagem com a marca "Editada".</label><textarea class="input" id="em-text" rows="5">${esc(m.body)}</textarea></div>
          <div class="form-error" id="em-err"></div>
          <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="em-ok">Salvar</button></div>`,
        (bg, close) => bg.querySelector('#em-ok').onclick = async () => {
          try { await A.post(base + '/edit', { text: bg.querySelector('#em-text').value }); close(); toast('Mensagem editada'); }
          catch (err) { bg.querySelector('#em-err').textContent = err.message; }
        });
      const all = b.dataset.act === 'all';
      modal(`<h3>${all ? 'Apagar para todos?' : 'Apagar para mim?'}</h3>
        <p style="margin:0;color:var(--muted)">${all ? 'A mensagem some do WhatsApp do cliente e fica como "Mensagem apagada".' : 'A mensagem sai da Quero Leads para toda a equipe. No WhatsApp do cliente ela continua.'}</p>
        <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="dm-ok" style="background:var(--danger);border-color:var(--danger);color:#fff">Apagar</button></div>`,
      (bg, close) => bg.querySelector('#dm-ok').onclick = async () => {
        try { await A.post(base + '/delete', { everyone: all }); close(); toast('Mensagem apagada'); }
        catch (err) { close(); toast(err.message, true); }
      });
    };
  }

  // ---------- teclado do celular: a tela encolhe em vez de ser empurrada ----------
  (function keepAppInView() {
    const vv = window.visualViewport; if (!vv) return;
    const root = document.documentElement.style;
    const typing = () => { const el = document.activeElement; return !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !['checkbox', 'radio', 'file', 'range', 'button', 'submit'].includes(el.type))); };
    const modalOpen = () => !!document.querySelector('.modal-bg, .photo-view');
    let last = {}, raf = 0, scrollT = 0;
    const set = (k, v) => { if (last[k] === v) return; last[k] = v; v == null ? root.removeProperty(k) : root.setProperty(k, v); };
    const fit = () => {
      raf = 0;
      // a área visível de verdade (sem o teclado): janelas e modais acompanham ela
      set('--vvh', `${Math.round(vv.height)}px`);
      set('--vvt', `${Math.round(vv.offsetTop)}px`);
      // a tela só encolhe enquanto o teclado está aberto; fora disso usa a tela inteira
      set('--app-h', typing() && vv.height < window.innerHeight - 80 ? `${Math.round(vv.height)}px` : null);
      const msgs = document.getElementById('messages');
      if (msgs && document.activeElement && document.activeElement.id === 'compose') msgs.scrollTop = msgs.scrollHeight;
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(fit); };
    // o iPhone às vezes empurra a página para cima ao abrir o teclado: volta, mas sem brigar com ele
    // (voltar a cada movimento fazia a tela tremer)
    const settle = () => { clearTimeout(scrollT); scrollT = setTimeout(() => { if (!modalOpen() && (window.scrollY || document.documentElement.scrollTop)) window.scrollTo(0, 0); }, 180); };
    const later = () => { schedule(); setTimeout(schedule, 150); setTimeout(() => { schedule(); settle(); }, 450); };
    vv.addEventListener('resize', () => { schedule(); settle(); });
    vv.addEventListener('scroll', () => { schedule(); settle(); });
    document.addEventListener('focusin', (e) => {
      later();
      // campo dentro de uma janela (ex.: Origem do lead): rola só a janela até o campo aparecer
      const m = e.target.closest && e.target.closest('.modal');
      if (m) setTimeout(() => { try { e.target.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch {} }, 350);
    });
    document.addEventListener('focusout', later);
    window.addEventListener('pageshow', later); window.addEventListener('orientationchange', later); window.addEventListener('resize', later);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') later(); });
    fit();
  })();

  // ---------- responder citando ----------
  let replyTo = null;
  function quoteText(m) {
    if (m.deleted) return 'Mensagem apagada';
    const tag = { image: '📷 Foto', video: '🎥 Vídeo', audio: '🎤 Áudio', document: '📄 ' + (m.file_name || 'Documento'), sticker: 'Figurinha', location: '📍 Localização', contact: '👤 Contato' }[m.kind];
    return m.body ? (tag && m.kind !== 'document' ? `${tag} · ${m.body}` : m.body) : (tag || '');
  }
  function replyWho(fromMe, authorId) {
    if (!fromMe) { const c = S.chats.get(S.current); return c ? chatName(c) : 'Cliente'; }
    const a = authorId ? userById(authorId) : null; return a ? a.name : 'Você';
  }
  function startReply(m) {
    replyTo = m.id;
    const bar = $('#reply-bar'); if (!bar) return;
    bar.hidden = false;
    bar.innerHTML = `<div class="quote ${m.from_me ? 'me' : ''}"><b>${esc(replyWho(m.from_me, m.author_id))}</b><span>${esc(quoteText(m))}</span></div><button class="icon-btn" id="reply-x" aria-label="Cancelar resposta">${I.x}</button>`;
    $('#reply-x').onclick = clearReply;
    $('#compose')?.focus();
  }
  function clearReply() { replyTo = null; const bar = $('#reply-bar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } }

  // ---------- deslizar para voltar (celular) ----------
  function bindSwipeBack(pane) {
    if (!('ontouchstart' in window)) return;
    let sx = 0, sy = 0, dx = 0, on = false, locked = null;
    pane.addEventListener('touchstart', e => {
      if (!window.matchMedia('(max-width: 760px)').matches || e.touches.length !== 1 || e.target.closest('textarea, input, .rec-row')) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; on = true; locked = null; pane.style.transition = 'none';
    }, { passive: true });
    pane.addEventListener('touchmove', e => {
      if (!on) return;
      const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
      if (locked === null && (Math.abs(x) > 10 || Math.abs(y) > 10)) locked = Math.abs(x) > Math.abs(y) * 1.4 && x > 0 ? 'x' : 'y';
      if (locked !== 'x') return;
      dx = Math.max(0, x); pane.style.transform = `translateX(${dx}px)`;
    }, { passive: true });
    pane.addEventListener('touchend', () => {
      if (!on) return; on = false;
      pane.style.transition = 'transform .18s ease-out';
      if (locked === 'x' && dx > Math.min(120, innerWidth * 0.3)) {
        pane.style.transform = `translateX(${innerWidth}px)`;
        setTimeout(() => { pane.style.transform = ''; pane.style.transition = ''; closeChat(); }, 170);
      } else pane.style.transform = '';
    });
  }

  // envio de arquivo com barra de progresso
  function uploadFile(chatId, file, caption, onProgress, asDoc) {
    if (DEMO) return A.post(`/api/chats/${encodeURIComponent(chatId)}/media`, { base64: '', mime: file.type || 'application/octet-stream', fileName: file.name, caption });
    return new Promise((resolve, reject) => {
      const x = new XMLHttpRequest();
      const q = `name=${encodeURIComponent(file.name)}&caption=${encodeURIComponent(caption || '')}${asDoc ? '&doc=1' : ''}`;
      x.open('POST', `/api/chats/${encodeURIComponent(chatId)}/upload?${q}`);
      x.setRequestHeader('X-Requested-With', 'plataforma');
      x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      x.upload.onprogress = e => { if (e.lengthComputable && onProgress) onProgress(Math.min(100, Math.round((e.loaded / e.total) * 100))); };
      x.onload = () => { let d = {}; try { d = JSON.parse(x.responseText); } catch {} x.status < 300 ? resolve(d) : reject(new Error(d.error || 'O arquivo não foi enviado')); };
      x.onerror = () => reject(new Error('Falha de conexão no envio'));
      x.send(file);
    });
  }

  // ---------- gravação de áudio ----------
  let rec = null;
  function bindRecorder(toggleMic) {
    const micBtn = $('#mic-btn'); const row = $('#rec-row'); const main = $('#composer .composer-row');
    const supported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (!supported) { micBtn.onclick = () => toast('Este navegador não grava áudio. Use o Chrome ou o Safari atualizados.', true); return; }
    const pickMime = () => ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4', 'audio/webm'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
    const stopAll = () => { if (rec) { clearInterval(rec.timer); rec.stream.getTracks().forEach(t => t.stop()); } };
    const showRec = (on) => { row.hidden = !on; main.hidden = on; if (!on) toggleMic(); };
    micBtn.onclick = async () => {
      if (DEMO) return toast('Na demonstração não dá para gravar. Na plataforma real, o áudio vai para o cliente como mensagem de voz.');
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch { return toast('Sem acesso ao microfone. Libere o microfone para a Quero Leads nas configurações do navegador ou do celular.', true); }
      const mime = pickMime();
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks = []; const start = Date.now();
      rec = { mr, stream, chunks, start, chatId: S.current, send: false };
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = async () => {
        const r = rec; stopAll(); rec = null; showRec(false);
        if (!r || !r.send) return;
        const blob = new Blob(r.chunks, { type: mr.mimeType || mime || 'audio/webm' });
        if (Date.now() - r.start < 800 || blob.size < 1000) return toast('Áudio muito curto', true);
        const b64 = await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(blob); });
        try { await A.post(`/api/chats/${encodeURIComponent(r.chatId)}/audio`, { base64: b64, mime: blob.type }); }
        catch (e) { toast('O áudio não foi enviado: ' + e.message, true); }
      };
      mr.start(250);
      rec.timer = setInterval(() => {
        const sec = Math.floor((Date.now() - start) / 1000);
        const t = $('#rec-time'); if (t) t.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
        if (sec >= 600) { rec.send = true; mr.stop(); } // limite de 10 minutos
      }, 250);
      showRec(true);
    };
    $('#rec-cancel').onclick = () => { if (rec) { rec.send = false; rec.mr.stop(); } };
    $('#rec-send').onclick = () => { if (rec) { rec.send = true; rec.mr.stop(); } };
  }
  function cancelRecording() { if (rec) { rec.send = false; try { rec.mr.stop(); } catch {} } }

  // ---------- ficha do lead ----------
  // Ficha do lead: na tela larga fica fixa ao lado (e o X esconde); na estreita abre por cima
  function toggleDetail(show) {
    const ib = $('#inbox'); if (!ib) return;
    if (window.matchMedia('(min-width: 1181px)').matches) {
      const hide = show === undefined ? !ib.classList.contains('hide-detail') : !show;
      ib.classList.toggle('hide-detail', hide); store.set('hideDetail', hide);
    } else {
      ib.classList.toggle('show-detail', show === undefined ? !ib.classList.contains('show-detail') : show);
    }
  }
  function renderDetail() {
    const el = $('#detail-pane'); if (!el) return;
    const c = S.chats.get(S.current);
    if (!c) { el.innerHTML = ''; return; }
    const msgsIn = S.messages.filter(m => !m.from_me && m.kind !== 'system').length;
    const broker = c.assigned_to ? userById(c.assigned_to) : null;
    el.innerHTML = `
      <div class="detail-top">
        <button class="icon-btn" id="close-detail" aria-label="Fechar ficha" style="justify-self:end;margin:-10px -6px 0 0">${I.x}</button>
        ${avatarHtml(c, 'lg', true)}
        <h2>${esc(chatName(c))} <button class="icon-btn" id="rename" aria-label="Editar nome" title="Editar nome" style="width:28px;height:28px;vertical-align:middle">${I.edit}</button></h2>
        <div class="phone ${c.phone ? 'num' : ''}">${esc(phoneLabel(c))}</div>
        ${c.push_name && c.name ? `<div class="phone">No WhatsApp: ${esc(c.push_name)}</div>` : ''}
      </div>
      ${c.origin === 'anuncio' || isAdmin() ? `<div class="detail-sec"><span class="label">Origem${isAdmin() ? ` <button class="link-btn" id="edit-origin">${I.edit}Editar</button>` : ''}</span>
        <div class="ad-card"><strong>${esc(c.ad_title || (c.origin === 'anuncio' ? 'Anúncio' : 'Sem origem definida'))}</strong>${c.origin === 'anuncio' ? '' : '<small style="color:var(--muted)">Não veio de anúncio</small>'}${c.ad_url ? `<a href="${esc(c.ad_url)}" target="_blank" rel="noopener">Abrir anúncio</a>` : ''}</div></div>` : ''}
      ${isAdmin() ? `<div class="detail-sec" style="display:grid;gap:8px"><button class="btn" id="as-new" style="width:100%;justify-content:center">${I.send}Distribuir como lead novo</button><button class="btn" id="merge-chat" style="width:100%;justify-content:center">${I.users || ''}Juntar com outra conversa</button></div>` : ''}
      <div class="detail-sec"><span class="label">Etiquetas</span>
        <div class="tag-pick">${S.tags.map(t => `<button class="${c.tags.includes(t.id) ? 'on' : ''}" data-tag="${t.id}" style="${c.tags.includes(t.id) ? `color:${esc(t.color)}` : ''}"><span class="sw" style="background:${esc(t.color)}"></span><span style="color:var(--fg)">${esc(t.name)}</span></button>`).join('') || '<span class="phone">Crie etiquetas em Configurações.</span>'}</div>
      </div>
      <div class="detail-sec"><span class="label">Resumo</span>
        <dl class="kv">
          <dt>Etapa</dt><dd>${esc(stageName(c.stage))}</dd>
          <dt>Corretor</dt><dd>${esc(broker ? broker.name : 'Fila')}</dd>
          <dt>Primeiro contato</dt><dd class="num">${new Date(c.created_at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</dd>
          <dt>1ª resposta em</dt><dd>${c.first_reply_at ? fmtDuration(c.first_reply_at - c.created_at) : '<span style="color:var(--warn)">Ainda sem resposta</span>'}</dd>
          <dt>Mensagens do cliente</dt><dd class="num">${msgsIn}</dd>
        </dl>
      </div>`;
    $('#close-detail').onclick = () => toggleDetail(false);
    $('#rename').onclick = () => renameModal(c);
    const eo = $('#edit-origin'); if (eo) eo.onclick = () => originModal(c);
    const an = $('#as-new'); if (an) an.onclick = () => asNewModal(c);
    const mg = $('#merge-chat'); if (mg) mg.onclick = () => mergeModal(c);
    el.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => {
      const id = Number(b.dataset.tag); const set = new Set(c.tags); set.has(id) ? set.delete(id) : set.add(id);
      patchChat({ tags: [...set] });
    });
  }
  // origem do lead (empreendimento / anúncio) — só administrador
  function originModal(c) {
    const known = [...new Set([...S.chats.values()].map(x => x.ad_title).filter(t => t && t !== 'Anúncio'))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    modal(`<h3>Origem do lead</h3>
      <div class="field"><label for="og-title">Empreendimento ou anúncio</label>
        <input class="input" id="og-title" list="og-list" maxlength="120" placeholder="Ex.: Lyne Santo Amaro" value="${esc(c.ad_title && c.ad_title !== 'Anúncio' ? c.ad_title : '')}">
        <datalist id="og-list">${known.map(t => `<option value="${esc(t)}">`).join('')}</datalist></div>
      ${known.length ? `<div class="og-chips">${known.slice(0, 12).map(t => `<button type="button" class="chip" data-og="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="field"><label for="og-url">Link do anúncio (opcional)</label>
        <input class="input" id="og-url" inputmode="url" maxlength="1000" placeholder="Cole aqui o link do anúncio ou da página" value="${esc(c.ad_url || '')}">
</div>
      <label class="switch"><input type="checkbox" id="og-ad" ${c.origin === 'anuncio' || !c.origin ? 'checked' : ''}><span>Veio de anúncio (conta no painel como lead de anúncio)</span></label>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="og-ok">Salvar</button></div>`,
    (bg, close) => {
      // ao escolher um empreendimento já usado, sugere o link que ele já tem
      const urlOf = (t) => [...S.chats.values()].filter(x => x.ad_title === t && x.ad_url).sort((a, b) => (b.created_at || 0) - (a.created_at || 0))[0]?.ad_url || '';
      const fillUrl = (t) => { const f = bg.querySelector('#og-url'); if (!f.value.trim()) f.value = urlOf(t); };
      bg.querySelectorAll('[data-og]').forEach(b => b.onclick = () => { bg.querySelector('#og-title').value = b.dataset.og; fillUrl(b.dataset.og); });
      bg.querySelector('#og-title').onchange = e => fillUrl(e.target.value.trim());
      setTimeout(() => bg.querySelector('#og-title').focus(), 50);
      bg.querySelector('#og-ok').onclick = async () => {
        close(); await patchChat({ ad_title: bg.querySelector('#og-title').value.trim(), ad_url: bg.querySelector('#og-url').value.trim(), from_ad: bg.querySelector('#og-ad').checked });
        toast('Origem atualizada');
      };
    });
  }
  // juntar conversas duplicadas do mesmo cliente
  function mergeModal(c) {
    modal(`<h3>Juntar com outra conversa</h3>
      <p style="margin:0;color:var(--muted)">Use quando o mesmo cliente aparece em duas conversas (por exemplo, uma com o número e outra com um código no lugar do nome). As mensagens das duas ficam numa só, na ordem certa.</p>
      <input class="input" id="mg-q" placeholder="Buscar pelo nome ou número" autocomplete="off">
      <div class="fw-list" id="mg-list"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="mg-ok" disabled>Juntar</button></div>`,
    (bg, close) => {
      let pick = null; const listEl = bg.querySelector('#mg-list'), qEl = bg.querySelector('#mg-q'), ok = bg.querySelector('#mg-ok');
      // sugere primeiro as conversas com a mesma foto ou o mesmo nome
      const score = (x) => (x.avatar && x.avatar === c.avatar ? 2 : 0) + (chatName(x).split(' ')[0].toLowerCase() === chatName(c).split(' ')[0].toLowerCase() ? 1 : 0);
      const draw = () => {
        const t = qEl.value.trim().toLowerCase();
        const rows = [...S.chats.values()].filter(x => x.id !== c.id && (!t || chatName(x).toLowerCase().includes(t) || String(x.phone || '').includes(t.replace(/\D/g, '') || '§')))
          .sort((a, b) => score(b) - score(a) || (b.last_at || 0) - (a.last_at || 0)).slice(0, 40);
        listEl.innerHTML = rows.map(x => `<label class="fw-item ${pick === x.id ? 'on' : ''}"><input type="radio" name="mg" value="${esc(x.id)}" ${pick === x.id ? 'checked' : ''}>${avatarHtml(x)}<span class="fw-name">${esc(chatName(x))}<small>${esc(x.phone ? fmtPhone(x.phone) : 'sem número')} · ${esc(x.last_text || '')}</small></span></label>`).join('') || '<p class="fw-empty">Nenhuma conversa encontrada</p>';
      };
      listEl.onchange = e => { pick = e.target.value; ok.disabled = false; draw(); };
      qEl.oninput = draw; draw();
      ok.onclick = async () => {
        ok.disabled = true;
        try { const r = await A.post(`/api/chats/${encodeURIComponent(c.id)}/merge`, { into: pick }); close(); onChatEvent(r.chat); openChat(r.chat.id); toast('Conversas juntadas'); }
        catch (e) { toast(e.message, true); ok.disabled = false; }
      };
    });
  }
  // entregar para um corretor como se o lead tivesse acabado de chegar
  function asNewModal(c) {
    const brokers = S.users.filter(u => u.active && !u.deleted).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    modal(`<h3>Distribuir como lead novo</h3>
      <p style="margin:0;color:var(--muted)">${esc(chatName(c))} vai para o corretor como um lead que acabou de chegar: ele recebe o aviso de lead novo (no celular e no WhatsApp de avisos), o lead volta para a etapa inicial e vale o prazo de resposta da fila.</p>
      <div class="field"><label for="an-to">Para quem</label>
        <select class="input" id="an-to"><option value="fila">Próximo da fila (rodízio)</option>${brokers.map(u => `<option value="${u.id}" ${u.id === c.assigned_to ? 'disabled' : ''}>${esc(u.name)}${u.id === c.assigned_to ? ' (já está com ele)' : ''}</option>`).join('')}</select></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="an-ok">${I.send}Distribuir</button></div>`,
    (bg, close) => bg.querySelector('#an-ok').onclick = async () => {
      const v = bg.querySelector('#an-to').value;
      close(); patchChat.last = null; await patchChat({ as_new: v === 'fila' ? 'fila' : Number(v) });
      const r = patchChat.last; if (!r) return;
      const who = r.chat && r.chat.assigned_to ? userById(r.chat.assigned_to) : null;
      const name = who ? who.name : 'o corretor';
      if (!r.aviso) toast(`Lead entregue como novo para ${name}`);
      else if (r.aviso.ok) toast(`Lead entregue para ${name}. Aviso enviado no WhatsApp dele(a).`);
      else toast(`Lead entregue para ${name}, mas o aviso no WhatsApp não vai chegar: ${r.aviso.why}`, true);
    });
  }
  function confirmOut(c, stage) {
    const lost = stage === 'perdido';
    modal(`<h3>${lost ? 'Marcar como perdido?' : 'Arquivar este lead?'}</h3>
      <p style="margin:0;color:var(--muted)">${esc(chatName(c))} sai das conversas e do funil e fica em Perdidos e arquivados. Se o cliente mandar mensagem de novo, o lead volta sozinho.</p>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="out-ok">${lost ? 'Marcar como perdido' : 'Arquivar'}</button></div>`,
    (bg, close) => bg.querySelector('#out-ok').onclick = async () => {
      close(); await patchChat({ stage });
      toast(lost ? 'Lead marcado como perdido' : 'Lead arquivado');
    });
  }

  // ---------- modais ----------
  // ---------- selecionar várias mensagens ----------
  let selIds = null; const SEL_MAX = 20;
  const selectable = (m) => m && !m._tmp && !m.deleted && !['system', 'note'].includes(m.kind);
  function startSelect(id) {
    selIds = new Set(); const m = S.messages.find(x => x.id === id); if (selectable(m)) selIds.add(id);
    $('#messages')?.classList.add('selecting');
    if ($('#composer')) $('#composer').hidden = true;
    if ($('#sel-bar')) {
      $('#sel-bar').hidden = false;
      $('#sel-cancel').onclick = endSelect;
      $('#sel-fw').onclick = () => { const list = S.messages.filter(x => selIds.has(x.id)); if (list.length) openForward(list); };
    }
    document.querySelectorAll('#messages .msg[data-mid]').forEach(el => el.classList.toggle('sel', selIds.has(el.dataset.mid)));
    updateSel();
  }
  function toggleSel(id) {
    const m = S.messages.find(x => x.id === id);
    if (!selectable(m)) return toast('Essa mensagem não pode ser encaminhada', true);
    if (selIds.has(id)) selIds.delete(id);
    else { if (selIds.size >= SEL_MAX) return toast(`Máximo de ${SEL_MAX} mensagens por vez`, true); selIds.add(id); }
    document.querySelector(`#messages .msg[data-mid="${CSS.escape(id)}"]`)?.classList.toggle('sel', selIds.has(id));
    updateSel();
  }
  function updateSel() {
    const n = selIds ? selIds.size : 0;
    if ($('#sel-count')) $('#sel-count').textContent = n ? `${n} selecionada${n > 1 ? 's' : ''}` : 'Toque nas mensagens';
    if ($('#sel-fw')) $('#sel-fw').disabled = !n;
  }
  function endSelect() {
    selIds = null;
    $('#messages')?.classList.remove('selecting');
    document.querySelectorAll('#messages .msg.sel').forEach(el => el.classList.remove('sel'));
    if ($('#composer')) $('#composer').hidden = false;
    if ($('#sel-bar')) $('#sel-bar').hidden = true;
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && selIds && !document.querySelector('.modal-bg')) endSelect(); });

  // ---------- encaminhar ----------
  function openForward(list) {
    const from = S.current; const sel = new Set(); const MAX = 5;
    list = [].concat(list).sort((a, b) => a.ts - b.ts);
    const m = list[0];
    const pool = () => [...S.chats.values()]
      .filter(c => c.id !== from && (isAdmin() || c.assigned_to === S.me.id))
      .sort((a, b) => (b.last_at || b.created_at) - (a.last_at || a.created_at));
    const what = m.kind === 'text' ? esc(trunc(m.body || '', 90)) : `${m.kind === 'image' ? '📷 Foto' : m.kind === 'video' ? '🎬 Vídeo' : m.kind === 'audio' ? '🎤 Áudio' : `📎 ${esc(m.file_name || 'Arquivo')}`}${m.body ? ' · ' + esc(trunc(m.body, 60)) : ''}`;
    modal(`<h3>Encaminhar ${list.length > 1 ? `${list.length} mensagens` : 'mensagem'}</h3>
      <div class="fw-preview">${list.length > 1 ? `${what} <b>+ ${list.length - 1}</b>` : what}</div>
      <input class="input" id="fw-q" placeholder="Buscar conversa" autocomplete="off">
      <div class="fw-list" id="fw-list"></div>
      <div class="form-error" id="fw-err"></div>
      <div class="modal-actions"><span class="fw-count" id="fw-count">Escolha até ${MAX} conversas</span><button class="btn" data-close>Cancelar</button><button class="btn primary" id="fw-ok" disabled>Encaminhar</button></div>`,
    (bg, close) => {
      const listEl = bg.querySelector('#fw-list'), q = bg.querySelector('#fw-q'), ok = bg.querySelector('#fw-ok');
      const draw = () => {
        const t = q.value.trim().toLowerCase();
        const rows = pool().filter(c => !t || chatName(c).toLowerCase().includes(t) || (c.ad_title || '').toLowerCase().includes(t)).slice(0, 60);
        listEl.innerHTML = rows.length ? rows.map(c => `<label class="fw-item ${sel.has(c.id) ? 'on' : ''}"><input type="checkbox" value="${esc(c.id)}" ${sel.has(c.id) ? 'checked' : ''} ${!sel.has(c.id) && sel.size >= MAX ? 'disabled' : ''}>${avatarHtml(c)}<span class="fw-name">${esc(chatName(c))}<small>${esc(c.ad_title || stageName(c.stage) || '')}</small></span></label>`).join('')
          : `<p class="fw-empty">${isAdmin() ? 'Nenhuma conversa encontrada' : 'Nenhum lead seu encontrado'}</p>`;
        ok.disabled = !sel.size;
        ok.textContent = sel.size ? `Encaminhar (${sel.size})` : 'Encaminhar';
        bg.querySelector('#fw-count').textContent = sel.size >= MAX ? `Máximo de ${MAX} por vez` : `Escolha até ${MAX} conversas`;
      };
      listEl.onchange = e => { const v = e.target.value; if (e.target.checked) sel.add(v); else sel.delete(v); draw(); };
      q.oninput = draw; draw(); setTimeout(() => q.focus(), 50);
      ok.onclick = async () => {
        ok.disabled = true; ok.textContent = 'Encaminhando…';
        try {
          const r = await A.post(`/api/chats/${encodeURIComponent(from)}/forward`, { messageIds: list.map(x => x.id), to: [...sel] });
          const bad = (r.results || []).filter(x => !x.ok);
          close(); endSelect();
          const what2 = list.length > 1 ? `${list.length} mensagens encaminhadas` : 'Mensagem encaminhada';
          if (!bad.length) toast(sel.size > 1 ? `${what2} para ${sel.size} conversas` : what2);
          else toast(`Não encaminhou para ${bad.map(x => chatName(S.chats.get(x.to) || {})).join(', ')}: ${bad[0].error}`, true);
        } catch (err) { bg.querySelector('#fw-err').textContent = err.message; draw(); }
      };
    });
  }
  function modal(html, onReady) {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(bg);
    const close = () => bg.remove();
    bg.addEventListener('mousedown', e => { if (e.target === bg) close(); });
    bg.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    bg.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
    onReady(bg, close);
    const f = bg.querySelector('input, textarea, select'); if (f) f.focus();
  }
  function renameModal(c) {
    modal(`<h3>Nome do contato</h3>
      <div class="field"><label for="rn">Nome</label><input class="input" id="rn" value="${esc(c.name || c.push_name || '')}" placeholder="Como você quer chamar este lead"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="rn-ok">Salvar</button></div>`,
    (bg, close) => { bg.querySelector('#rn-ok').onclick = async () => { await patchChat({ name: bg.querySelector('#rn').value }); close(); }; });
  }
  // ================= funil =================
  let funnelTimer;
  function scheduleFunnel() { clearTimeout(funnelTimer); funnelTimer = setTimeout(renderFunnelCols, 80); }
  function renderFunnel() {
    $('#view').innerHTML = `<div class="page">
      <div class="page-head"><div><h1>Funil de leads</h1><p>O lead entra aqui quando recebe a primeira resposta. Arraste os cartões entre as etapas.</p></div>
        <div class="funnel-filters">
          <input class="input" id="fn-q" placeholder="Buscar lead ou anúncio" value="${esc(S.q)}">
          ${isAdmin() ? `<select class="input" id="fn-broker"><option value="">Todos os corretores</option><option value="queue" ${S.brokerFilter === 'queue' ? 'selected' : ''}>Fila</option>${brokers().map(u => `<option value="${u.id}" ${S.brokerFilter === String(u.id) ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
        </div></div>
      <div class="kanban" id="kanban"></div></div>`;
    $('#fn-q').oninput = e => { S.q = e.target.value; renderFunnelCols(); };
    const fb = $('#fn-broker'); if (fb) fb.onchange = e => { S.brokerFilter = e.target.value; renderFunnelCols(); };
    renderFunnelCols();
  }
  const STAGE_COLORS = { tratativa: '#2F6FFF', agendamento: '#8E5BD9', documento: '#F5B544', aprovado: '#2A9BC4', comprou: '#3DD68C' };
  function renderFunnelCols() {
    const k = $('#kanban'); if (!k) return;
    const q = S.q.trim().toLowerCase();
    const list = [...S.chats.values()].filter(c => {
      if (!inFunnel(c)) return false;
      if (S.brokerFilter === 'queue' && c.assigned_to != null) return false;
      if (S.brokerFilter && S.brokerFilter !== 'queue' && String(c.assigned_to) !== S.brokerFilter) return false;
      if (q && !`${chatName(c)} ${c.ad_title || ''} ${c.phone || ''}`.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => (b.last_at || 0) - (a.last_at || 0));
    k.innerHTML = S.stages.map(s => {
      const items = list.filter(c => c.stage === s.id);
      return `<section class="col" data-col="${s.id}">
        <div class="col-head"><span class="pin" style="background:${STAGE_COLORS[s.id] || 'var(--faint)'}"></span>${esc(s.name)}<span class="n">${items.length}</span></div>
        <div class="col-body">${items.map(c => {
          const b = c.assigned_to ? userById(c.assigned_to) : null;
          return `<article class="card" draggable="true" data-card="${esc(c.id)}">
            <div class="card-top">${avatarHtml(c, 'sm')}<strong>${esc(chatName(c))}</strong>${c.unread ? `<span class="badge" style="margin-left:auto">${c.unread}</span>` : ''}</div>
            ${c.ad_title ? `<div class="sub">${esc(c.ad_title)}</div>` : `<div class="sub">${esc(c.last_text || '')}</div>`}
            ${c.tags.length ? `<div class="chips">${c.tags.slice(0, 3).map(id => { const t = tagById(id); return t ? `<span class="chip"><span class="sw" style="background:${esc(t.color)}"></span>${esc(t.name)}</span>` : ''; }).join('')}</div>` : ''}
            <div class="card-foot"><span>${b ? esc(b.name.split(' ')[0]) : 'Fila'}</span><span>${fmtTime(c.last_at || c.created_at)}</span></div>
          </article>`;
        }).join('')}</div></section>`;
    }).join('');
    let dragId = null;
    k.querySelectorAll('.card').forEach(card => {
      card.addEventListener('dragstart', e => { dragId = card.dataset.card; card.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
      card.addEventListener('dragend', () => card.classList.remove('dragging'));
      card.addEventListener('click', () => { S.current = card.dataset.card; goView('inbox'); });
    });
    k.querySelectorAll('.col').forEach(col => {
      col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('drop'); });
      col.addEventListener('dragleave', () => col.classList.remove('drop'));
      col.addEventListener('drop', async e => {
        e.preventDefault(); col.classList.remove('drop');
        const c = S.chats.get(dragId); if (!c || c.stage === col.dataset.col) return;
        c.stage = col.dataset.col; renderFunnelCols();
        try { const r = await A.patch(`/api/chats/${encodeURIComponent(c.id)}`, { stage: col.dataset.col }); S.chats.set(c.id, r.chat); }
        catch (err) { toast(err.message, true); loadChats(); }
      });
    });
  }

  // ================= fila de distribuição =================
  async function renderQueue() {
    $('#view').innerHTML = `<div class="page"><div class="page-head"><div><h1>Fila de distribuição</h1><p>Ordem em que os leads novos são entregues aos corretores. Arraste pelo ícone para mudar a posição.</p></div></div>
      <div class="settings"><section class="panel" id="queue-panel"><div class="sys" style="display:inline-block">Carregando…</div></section></div></div>`;
    try { renderQueuePanel(await A.get('/api/queue')); } catch (e) { toast(e.message, true); }
  }
  function renderQueuePanel(st) {
    const el = $('#queue-panel'); if (!el) return;
    S.settings.auto_distribute = st.auto;
    const onCount = st.members.filter(m => m.on).length;
    el.innerHTML = `
      <label class="switch q-auto"><input type="checkbox" id="q-auto" ${st.auto ? 'checked' : ''}><span><strong>Distribuir leads automaticamente</strong><small>${st.auto ? 'Cada lead novo vai para o próximo corretor da fila, em rodízio.' : 'Desligado: os leads novos ficam em Não lidas e o primeiro corretor que responder assume.'}</small></span></label>
      <div class="q-reassign ${st.auto ? '' : 'disabled'}">
        <label class="switch"><input type="checkbox" id="q-re" ${st.reassignOn ? 'checked' : ''} ${st.auto ? '' : 'disabled'}><span><strong>Repassar se não responder</strong><small>Se o corretor não responder o lead no tempo escolhido, ele vai para o próximo da fila. Se ninguém responder, volta para Não lidas.</small></span></label>
        <select class="input" id="q-min" aria-label="Tempo para repassar" ${st.auto && st.reassignOn ? '' : 'disabled'}>${[2, 3, 5, 10, 15, 30].map(m => `<option value="${m}" ${st.reassignMin === m ? 'selected' : ''}>${m} min</option>`).join('')}</select>
      </div>
      ${st.hold ? `<div class="q-hold ${st.hold.on ? '' : 'disabled'}">
        <label class="switch"><input type="checkbox" id="q-hold" ${st.hold.on ? 'checked' : ''}><span><strong>Represar leads fora do horário</strong><small>Leads que chegarem nesse horário ficam só com os administradores. Quando o horário termina, todos são liberados em fila.</small></span></label>
        <div class="q-hours"><span>Das</span><input type="time" class="input" id="q-hs" value="${esc(st.hold.start)}" ${st.hold.on ? '' : 'disabled'} aria-label="Início"><span>às</span><input type="time" class="input" id="q-he" value="${esc(st.hold.end)}" ${st.hold.on ? '' : 'disabled'} aria-label="Fim"></div>
        ${st.hold.on ? `<p class="q-hold-st">${st.hold.active ? '<span class="dot-on"></span>Represando agora' : 'Fora do horário de represamento'}${st.hold.count ? ` · <strong>${st.hold.count} lead${st.hold.count > 1 ? 's' : ''} represado${st.hold.count > 1 ? 's' : ''}</strong> <button class="btn sm" id="q-release">Liberar agora</button>` : ''}</p>` : ''}
      </div>` : ''}
      ${st.members.length ? `<ol class="q-list" id="q-list">${st.members.map((m, i) => `
        <li class="q-item ${m.on ? '' : 'off'}" data-id="${m.id}">
          <button class="q-grip" aria-label="Arrastar ${esc(m.name)}" title="Arraste para mudar a posição">${I.grip}</button>
          <span class="q-pos num">${i + 1}º</span>
          <div class="avatar sm" style="background:${colorFor('u' + m.id)}">${esc(initials(m.name))}</div>
          <div class="grow"><strong>${esc(m.name)}</strong>${st.auto && st.nextId === m.id ? '<span class="pill admin"><span class="q-full">Próximo a receber</span><span class="q-short">Próximo</span></span>' : ''}${m.on ? '' : '<span class="pill">Pausado</span>'}${st.auto && m.on && st.nextId !== m.id ? `<button class="btn sm q-next" data-next="${m.id}" title="O próximo lead vai para ${esc(m.name)}" aria-label="Definir ${esc(m.name)} como próximo"><span class="q-full">Definir como próximo</span><span class="q-short">Definir como próximo</span></button>` : ''}</div>
          <label class="switch" title="${m.on ? 'Recebe leads' : 'Não recebe leads'}"><input type="checkbox" data-toggle="${m.id}" ${m.on ? 'checked' : ''} aria-label="${esc(m.name)} recebe leads"><span class="q-lbl">${m.on ? 'Recebe' : 'Pausado'}</span></label>
        </li>`).join('')}</ol>
        <p class="q-foot">${onCount} de ${st.members.length} corretores recebendo leads.${!onCount && st.auto ? ' Com todos pausados, os leads ficam em Não lidas.' : ''}</p>`
      : '<div class="empty">Nenhum corretor cadastrado. Adicione a equipe em Configurações › Equipe.</div>'}`;
    $('#q-auto').onchange = async e => { try { renderQueuePanel(await A.patch('/api/queue', { auto: e.target.checked })); toast(e.target.checked ? 'Distribuição automática ligada' : 'Distribuição automática desligada'); } catch (err) { toast(err.message, true); } };
    const hp = async (body, msg) => { try { renderQueuePanel(await A.patch('/api/queue', body)); if (msg) toast(msg); } catch (err) { toast(err.message, true); } };
    if ($('#q-hold')) {
      $('#q-hold').onchange = e => hp({ holdOn: e.target.checked }, e.target.checked ? 'Represamento ligado' : 'Represamento desligado: leads represados foram liberados');
      $('#q-hs').onchange = e => e.target.value && hp({ holdStart: e.target.value }, `Represa a partir das ${e.target.value}`);
      $('#q-he').onchange = e => e.target.value && hp({ holdEnd: e.target.value }, `Libera às ${e.target.value}`);
      if ($('#q-release')) $('#q-release').onclick = () => hp({ releaseNow: true }, 'Leads liberados para a fila');
    }
    $('#q-re').onchange = async e => { try { renderQueuePanel(await A.patch('/api/queue', { reassignOn: e.target.checked })); } catch (err) { toast(err.message, true); } };
    $('#q-min').onchange = async e => { try { renderQueuePanel(await A.patch('/api/queue', { reassignMin: Number(e.target.value) })); toast(`Repasse em ${e.target.value} min sem resposta`); } catch (err) { toast(err.message, true); } };
    el.querySelectorAll('[data-next]').forEach(b => b.onclick = async () => {
      try { const r = await A.patch('/api/queue', { next: Number(b.dataset.next) }); renderQueuePanel(r); const m = r.members.find(x => x.id === r.nextId); toast(`Próximo lead vai para ${m ? m.name : 'o corretor escolhido'}`); }
      catch (err) { toast(err.message, true); }
    });
    el.querySelectorAll('[data-toggle]').forEach(t => t.onchange = async () => {
      try { renderQueuePanel(await A.patch('/api/queue', { member: { id: Number(t.dataset.toggle), on: t.checked } })); } catch (err) { toast(err.message, true); }
    });
    const list = $('#q-list'); if (list) enableDrag(list);
  }
  // arrastar com mouse ou dedo, pelo ícone (os eventos ficam na janela porque o item muda de lugar no meio do gesto)
  function enableDrag(list) {
    let item = null; let startY = 0; let moved = false;
    const onMove = (e) => {
      if (!item) return;
      const y = e.clientY;
      const sibs = [...list.children].filter(x => x !== item);
      const ref = sibs.find(x => { const r = x.getBoundingClientRect(); return y < r.top + r.height / 2; }) || null;
      if (ref !== item.nextElementSibling) {
        const before = item.offsetTop;
        list.insertBefore(item, ref);
        startY += item.offsetTop - before;
        moved = true; renumber(list);
      }
      item.style.transform = `translateY(${y - startY}px)`;
      e.preventDefault();
    };
    const onEnd = async () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      if (!item) return;
      item.classList.remove('dragging'); item.style.transform = ''; const was = moved; item = null;
      if (!was) return;
      const order = [...list.children].map(x => Number(x.dataset.id));
      try { renderQueuePanel(await A.patch('/api/queue', { order })); toast('Ordem da fila salva'); } catch (err) { toast(err.message, true); }
    };
    list.querySelectorAll('.q-grip').forEach(g => {
      g.addEventListener('pointerdown', e => {
        item = g.closest('.q-item'); startY = e.clientY; moved = false;
        item.classList.add('dragging'); e.preventDefault();
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onEnd);
        window.addEventListener('pointercancel', onEnd);
      });
      g.addEventListener('keydown', async e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault(); const it = g.closest('.q-item');
        if (e.key === 'ArrowUp' && it.previousElementSibling) list.insertBefore(it, it.previousElementSibling);
        else if (e.key === 'ArrowDown' && it.nextElementSibling) list.insertBefore(it.nextElementSibling, it);
        const order = [...list.children].map(x => Number(x.dataset.id));
        const id = it.dataset.id;
        renderQueuePanel(await A.patch('/api/queue', { order }));
        $(`.q-item[data-id="${id}"] .q-grip`)?.focus();
      });
    });
  }
  function renumber(list) { [...list.children].forEach((x, i) => { const p = x.querySelector('.q-pos'); if (p) p.textContent = `${i + 1}º`; }); }

  // ================= perdidos e arquivados =================
  function renderArchive() {
    $('#view').innerHTML = `<div class="page">
      <div class="page-head"><div><h1>Perdidos e arquivados</h1><p>Leads que saíram das conversas. Os que compraram ficam em Arquivados e continuam contando como venda no funil e no painel. Se o cliente voltar a mandar mensagem, o lead volta sozinho para as conversas.</p></div></div>
      <div class="tabs" id="arc-tabs" style="margin-bottom:12px"></div>
      <div class="panel" style="padding:0"><div id="arc-list"></div></div></div>`;
    renderArchiveList();
  }
  function renderArchiveList() {
    const tabs = $('#arc-tabs'); const el = $('#arc-list'); if (!tabs || !el) return;
    const all = [...S.chats.values()];
    const inTab = (c, t) => t === 'arquivado' ? (c.stage === 'arquivado' || c.stage === 'comprou') : c.stage === t;
    const n = { perdido: all.filter(c => inTab(c, 'perdido')).length, arquivado: all.filter(c => inTab(c, 'arquivado')).length };
    tabs.innerHTML = [['perdido', 'Perdidos'], ['arquivado', 'Arquivados']].map(([k, l]) => `<button class="tab ${S.archiveTab === k ? 'active' : ''}" data-a="${k}">${l}<span class="count">${n[k]}</span></button>`).join('');
    tabs.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { S.archiveTab = b.dataset.a; renderArchiveList(); } };
    const list = all.filter(c => inTab(c, S.archiveTab)).sort((a, b) => (b.stage_changed_at || 0) - (a.stage_changed_at || 0));
    if (!list.length) { el.innerHTML = `<div class="empty">${S.archiveTab === 'perdido' ? I.lost : I.archive}<strong>${S.archiveTab === 'perdido' ? 'Nenhum lead perdido' : 'Nenhum lead arquivado'}</strong><span>Na conversa, escolha Perdido, Arquivado ou Comprou no seletor de etapa, no topo do chat.</span></div>`; return; }
    el.innerHTML = list.map(c => {
      const b = c.assigned_to ? userById(c.assigned_to) : null;
      return `<div class="arc-row">
        ${avatarHtml(c)}
        <div class="grow"><strong>${esc(chatName(c))}${c.stage === 'comprou' ? ' <span class="pill bought">Comprou</span>' : ''}</strong><small>${esc(c.ad_title || 'Sem anúncio')} · ${esc(b ? b.name : 'Fila')} · ${c.stage === 'comprou' ? 'comprou' : S.archiveTab === 'perdido' ? 'perdido' : 'arquivado'} ${esc(fmtTime(c.stage_changed_at))}</small></div>
        <div class="arc-actions"><button class="btn sm" data-open="${esc(c.id)}">Ver conversa</button>${c.stage === 'comprou' ? '' : `<button class="btn sm primary" data-restore="${esc(c.id)}">${I.undo}Reativar</button>`}</div>
      </div>`;
    }).join('');
    el.onclick = async e => {
      const o = e.target.closest('[data-open]'); const r = e.target.closest('[data-restore]');
      if (o) { S.current = o.dataset.open; goView('inbox'); }
      if (r) {
        try { const res = await A.patch(`/api/chats/${encodeURIComponent(r.dataset.restore)}`, { restore: true }); S.chats.set(res.chat.id, res.chat); renderArchiveList(); updateTitle(); toast('Lead reativado e de volta às conversas'); }
        catch (err) { toast(err.message, true); }
      }
    };
  }

  // ================= painel =================
  const DASH_PERIODS = [['hoje', 'Hoje'], ['7d', '7 dias'], ['30d', '30 dias'], ['semana', 'Esta semana'], ['mes', 'Este mês'], ['total', 'Total']];
  function periodSince(p) {
    const m = new Date(); m.setHours(0, 0, 0, 0);
    if (p === 'hoje') return m.getTime();
    if (p === '7d') return Date.now() - 7 * 864e5;
    if (p === '30d') return Date.now() - 30 * 864e5;
    if (p === 'semana') { m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m.getTime(); }
    if (p === 'mes') { m.setDate(1); return m.getTime(); }
    return 0;
  }
  async function renderDashboard() {
    if (!S._dashLoaded) { S._dashLoaded = true; S.dashPeriod = store.get('dashPeriod', S.dashPeriod); }
    if (!DASH_PERIODS.some(([v]) => v === S.dashPeriod)) S.dashPeriod = '30d';
    $('#view').innerHTML = `<div class="page">
      <div class="page-head"><div><h1>Painel</h1><p>${isAdmin() ? 'Desempenho da equipe e dos anúncios' : 'Seus atendimentos'}</p></div>
        <select class="input" id="dash-days" style="width:auto;height:34px">${DASH_PERIODS.map(([v, l]) => `<option value="${v}" ${S.dashPeriod === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div id="dash"><div class="sys" style="display:inline-block">Carregando…</div></div></div>`;
    $('#dash-days').onchange = e => { S.dashPeriod = e.target.value; store.set('dashPeriod', S.dashPeriod); renderDashboard(); };
    let d; try { d = await A.get(`/api/dashboard?period=${S.dashPeriod}`); } catch (e) { $('#dash').innerHTML = `<div class="empty">${esc(e.message)}</div>`; return; }
    const pct = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '—');
    const stageMap = Object.fromEntries(d.byStage.map(r => [r.stage, r.n]));
    const maxStage = Math.max(1, ...S.stages.map(s => stageMap[s.id] || 0));
    const maxAd = Math.max(1, ...d.byAd.map(r => r.n));
    $('#dash').innerHTML = `
      <div class="kpis">
        <div class="kpi"><span class="label">Leads novos</span><span class="value">${d.leads}</span><span class="hint">${pct(d.fromAds, d.leads)} vieram de anúncio</span></div>
        <div class="kpi ${d.waiting ? 'alert' : ''}"><span class="label">Aguardando resposta</span><span class="value">${d.waiting}</span><span class="hint">Conversas com mensagem não lida do cliente</span></div>
        <div class="kpi"><span class="label">Tempo da 1ª resposta</span><span class="value" style="font-size:24px">${fmtDuration(d.avgResponseMs)}</span><span class="hint">Média do período</span></div>
        <div class="kpi"><span class="label">Agendaram ou mais</span><span class="value">${d.visits}</span><span class="hint">${pct(d.visits, d.leads)} dos leads do período</span></div>
        <div class="kpi"><span class="label">Compraram</span><span class="value">${d.sales}</span><span class="hint">Movidos para Comprou no período</span></div>
        <div class="kpi"><span class="label">Perdidos e arquivados</span><span class="value">${d.lost ?? 0}</span><span class="hint">Encerrados no período</span></div>
      </div>
      <div class="grid-2">
        <div class="panel"><h2>${d.period === 'hoje' ? 'Leads por hora' : 'Leads por dia'}</h2>${sparkSvg(d.perDay, d.period, d.since)}</div>
        <div class="panel"><h2>Funil agora</h2><div class="bars">${S.stages.map(s => barRow(s.name, stageMap[s.id] || 0, maxStage, STAGE_COLORS[s.id])).join('')}</div></div>
        <div class="panel"><h2>Leads por anúncio</h2><div class="bars">${d.byAd.length ? d.byAd.map(r => barRow(r.title, r.n, maxAd)).join('') : '<span class="phone">Sem leads no período.</span>'}</div></div>
        ${isAdmin() ? `<div class="panel wide"><h2>Corretores</h2><div class="table-wrap"><table class="t"><thead><tr><th>Corretor</th><th class="n">Leads</th><th class="n">Agend.+</th><th class="n">Compras</th><th class="n">1ª resp.</th></tr></thead><tbody>
          ${d.byBroker.map(b => `<tr><td>${esc(b.name)}</td><td class="n">${b.leads}</td><td class="n">${b.avancados}</td><td class="n">${b.vendas}</td><td class="n">${fmtDuration(b.resp)}</td></tr>`).join('') || '<tr><td colspan="5">Cadastre corretores em Configurações.</td></tr>'}
        </tbody></table></div></div>` : ''}
      </div>`;
  }
  const barRow = (label, v, max, color) => `<div class="bar-row"><span class="lbl" title="${esc(label)}">${esc(label)}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / max) * 100}%;${color ? `background:${color}` : ''}"></div></div><span class="v">${v}</span></div>`;
  function sparkSvg(times, period, since) {
    const today = period === 'hoje';
    const mid = new Date(); mid.setHours(0, 0, 0, 0);
    // começo do gráfico: o início do período (no Total, o dia do primeiro lead)
    let start = new Date(since || 0); start.setHours(0, 0, 0, 0);
    if (!since) { const first = times.length ? Math.min(...times) : Date.now(); start = new Date(first); start.setHours(0, 0, 0, 0); }
    if (period === '7d') { start = new Date(mid); start.setDate(start.getDate() - 6); }
    if (period === '30d') { start = new Date(mid); start.setDate(start.getDate() - 29); }
    const spanDays = Math.round((mid - start) / 864e5) + 1;
    const monthly = !today && spanDays > 62; // período longo: uma barra por mês
    let n, idxOf;
    if (today) { n = 24; idxOf = t => Math.floor((t - mid) / 36e5); }
    else if (monthly) { n = (mid.getFullYear() - start.getFullYear()) * 12 + mid.getMonth() - start.getMonth() + 1; idxOf = t => { const d = new Date(t); return (d.getFullYear() - start.getFullYear()) * 12 + d.getMonth() - start.getMonth(); }; }
    else { n = spanDays; idxOf = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return Math.round((d - start) / 864e5); }; }
    const counts = new Array(Math.max(n, 1)).fill(0); n = counts.length;
    times.forEach(t => { const i = idxOf(t); if (i >= 0 && i < n) counts[i]++; });
    const nowIdx = today ? new Date().getHours() : n - 1;
    const max = Math.max(1, ...counts); const W = 420, H = 170, pad = 22, bw = (W - pad) / n;
    const nice = max <= 4 ? max : Math.ceil(max / 2) * 2;
    const lbl = (i) => { if (today) return `${i}h`; const d = new Date(start); if (monthly) { d.setDate(1); d.setMonth(start.getMonth() + i); return d.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }); } d.setDate(start.getDate() + i); return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
    let bars = '';
    counts.forEach((c, i) => {
      const h = (c / nice) * (H - 30);
      bars += `<rect x="${pad + i * bw + 1.5}" y="${H - 18 - h}" width="${Math.max(bw - 3, 2)}" height="${h}" rx="2" fill="var(--accent)" opacity="${i === nowIdx ? 1 : .7}"><title>${lbl(i)}: ${c} lead(s)</title></rect>`;
    });
    const d0 = lbl(0);
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="${today ? 'Leads por hora' : monthly ? 'Leads por mês' : 'Leads por dia'}">
      <line x1="${pad}" y1="${H - 18}" x2="${W}" y2="${H - 18}" stroke="var(--line)"/>
      <line x1="${pad}" y1="${12}" x2="${W}" y2="${12}" stroke="var(--line)" stroke-dasharray="3 4"/>
      <text x="0" y="16">${nice}</text><text x="0" y="${H - 18}">0</text>
      ${bars}
      <text x="${pad}" y="${H - 3}">${d0}</text><text x="${W}" y="${H - 3}" text-anchor="end">${today ? '23h' : monthly ? 'este mês' : 'hoje'}</text></svg>`;
  }

  // ================= configurações =================
  function renderConfig() {
    const prevPage = S.view === 'config' ? $('#view .page') : null;
    const keepScroll = prevPage ? prevPage.scrollTop : 0;
    requestAnimationFrame(() => { const pg = $('#view .page'); if (pg && keepScroll) pg.scrollTop = keepScroll; });
    const admin = isAdmin();
    $('#view').innerHTML = `<div class="page"><div class="page-head"><div><h1>Configurações</h1></div></div><div class="settings">
      ${admin ? `<section class="panel"><h2>Conexão do WhatsApp</h2><p>O número conectado aqui é espelhado para toda a equipe. O celular continua funcionando normalmente.</p><div id="wa-box"></div></section>
      ${admin ? `<section class="panel"><h2>Número de avisos</h2><p>Um segundo WhatsApp, só para avisar a equipe. Ele manda mensagem para o corretor quando chega lead novo para ele. Não recebe conversas de clientes.</p><div id="av-box"><div class="sys" style="display:inline-block">Carregando…</div></div></section>` : ''}
      <section class="panel"><h2>Equipe</h2><p>Corretores veem a Fila e as conversas deles. Administradores veem tudo.</p><div class="row-list" id="users-list"></div>
        <form class="inline-form" id="user-form"><input class="input" id="u-name" placeholder="Nome" required><input class="input" id="u-email" type="text" placeholder="Usuário (ex: ana.paula)" autocapitalize="none" autocorrect="off" spellcheck="false" required><input class="input" id="u-pass" type="text" placeholder="Senha inicial" required minlength="6"><input class="input" id="u-whats" inputmode="tel" placeholder="WhatsApp (avisos)"><select class="input" id="u-role" style="flex:0 0 130px"><option value="corretor">Corretor</option><option value="admin">Administrador</option></select><button class="btn primary" type="submit">${I.plus}Adicionar</button></form></section>
      <section class="panel"><h2>Etiquetas</h2><div class="row-list" id="tags-list"></div>
        <form class="inline-form" id="tag-form"><input class="input" id="t-name" placeholder="Nova etiqueta" required><input type="color" class="input" id="t-color" value="#2F6FFF" aria-label="Cor"><button class="btn primary" type="submit">${I.plus}Adicionar</button></form></section>
      <section class="panel"><h2>Respostas rápidas</h2><p>Na conversa, digite / e o atalho para inserir o texto. Pode anexar até 5 mídias (book, tabela, fotos) em cada resposta.</p><div class="row-list" id="qr-list"></div>
        <form class="inline-form qr-form" id="qr-form"><input class="input" id="q-short" placeholder="atalho" required><textarea class="input" id="q-text" rows="4" placeholder="Texto da resposta (ou legenda da mídia). Aperte Enter para pular linha."></textarea><div class="qr-files" id="q-files"></div><div class="qr-form-actions"><label class="btn"><input type="file" id="q-file" multiple hidden>${I.clip}Adicionar mídia</label><button class="btn primary" type="submit">${I.plus}Adicionar</button></div></form></section>` : ''}
      <section class="panel"><h2>Como o lead me vê</h2><p>Foto e nome que o cliente vê no WhatsApp.</p><div id="wa-profile"><div class="sys" style="display:inline-block">Carregando…</div></div></section>
      <section class="panel"><h2>App e avisos no celular</h2><p>Instale a Central como app e receba um aviso sempre que chegar lead para você.</p><div class="app-box" id="app-box"></div></section>
      <section class="panel"><h2>Minha conta</h2><p>${esc(S.me.name)} · ${esc(S.me.email)}</p>
        <div style="display:grid;gap:12px">
          <div class="snd-row"><label class="switch"><input type="checkbox" id="snd" ${store.get('sound', true) ? 'checked' : ''}><span>Som de sino ao chegar mensagem (com o Quero Leads aberto)</span></label><button class="btn sm" id="snd-test" type="button">${I.bell || ''}Testar som</button></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <select class="input" id="theme-sel" style="width:auto"><option value="dark">Tema escuro (padrão)</option><option value="light">Tema claro</option></select>
          </div>
          <form class="inline-form" id="pw-form" style="margin:0"><input class="input" id="pw-new" type="password" placeholder="Nova senha" minlength="6" autocomplete="new-password" required><button class="btn" type="submit">Trocar senha</button></form>
          <div><button class="btn danger" id="logout-btn">${I.logout}Sair</button></div>
        </div></section>
    </div></div>`;
    if (admin) { renderWaBox(); refreshWa(); bindAdminConfig(); refreshAvisos(); }
    loadProfile();
    $('#snd').onchange = e => store.set('sound', e.target.checked);
    $('#snd-test').onclick = () => beep(true);
    $('#theme-sel').value = store.get('theme', 'dark') === 'light' ? 'light' : 'dark';
    $('#theme-sel').onchange = e => { store.set('theme', e.target.value); applyTheme(); };
    renderAppBox();
    $('#pw-form').onsubmit = async e => { e.preventDefault(); try { await A.patch(`/api/users/${S.me.id}`, { password: $('#pw-new').value }); $('#pw-new').value = ''; toast('Senha alterada'); } catch (err) { toast(err.message, true); } };
    $('#logout-btn').onclick = async () => { if (DEMO) return toast('Na demonstração não há login'); await disablePushHere(); await A.post('/api/logout'); location.reload(); };
  }
  async function loadProfile(fresh) {
    const el = $('#wa-profile'); if (!el) return;
    let p; try { p = await A.get('/api/wa/profile' + (fresh ? '?fresh=1' : '')); } catch (e) { el.innerHTML = `<div class="phone">${esc(e.message)}</div>`; return; }
    if (!$('#wa-profile')) return;
    if (!p.connected) { el.innerHTML = `<div class="phone">${isAdmin() ? 'Conecte o número acima para ver o perfil.' : 'O número do WhatsApp ainda não está conectado.'}</div>`; return; }
    el.innerHTML = `<div class="wp-card" aria-label="Perfil no WhatsApp">
        <div class="wp-photo">${p.picture ? `<img src="${esc(p.picture)}" alt="Foto do perfil" onerror="this.remove()">` : ''}<span>${esc(initials(p.name || 'WhatsApp'))}</span></div>
        <div class="wp-name">${esc(p.name || 'Sem nome no perfil')}</div>
      </div>`;
  }
  // ---------- número de avisos ----------
  let avTimer = null;
  async function refreshAvisos(data) {
    clearTimeout(avTimer);
    try { S.avisos = { ...(S.avisos || {}), ...(data || await A.get('/api/avisos')) }; } catch (e) { const el = $('#av-box'); if (el) el.innerHTML = `<p class="form-error">${esc(e.message)}</p>`; return; }
    renderAvisos();
    // aguardando a leitura do QR: confere sozinho a cada 4 segundos
    if (S.view === 'config' && $('#av-box') && S.avisos.state === 'connecting') avTimer = setTimeout(async () => { try { const d = await A.get('/api/avisos'); if (d.state === 'open') { S.avisos.qr = null; toast('Número de avisos conectado'); } refreshAvisos(d); } catch {} }, 4000);
  }
  function renderAvisos() {
    const el = $('#av-box'); if (!el) return;
    const a = S.avisos || {}; const st = a.state;
    const label = { open: 'Conectado', connecting: 'Aguardando leitura do QR Code', close: 'Desconectado', missing: 'Ainda não conectado', offline: 'Servidor do WhatsApp fora do ar' }[st] || 'Verificando…';
    const withPhone = S.users.filter(u => u.active && !u.deleted && u.whats).length;
    const total = S.users.filter(u => u.active && !u.deleted).length;
    el.innerHTML = `<div class="wa-box">
      <div class="qr-frame">${st === 'open' ? (a.profile?.picture ? `<img src="${esc(a.profile.picture)}" alt="" style="border-radius:50%;width:120px;height:120px;object-fit:cover">` : `<div class="ph" style="color:var(--ok)">${I.check.replace('<svg', '<svg style="width:56px;height:56px"')}<br>Conectado</div>`) : (a.qr ? `<img src="${esc(a.qr)}" alt="QR Code do número de avisos">` : '<div class="ph">Clique em Gerar QR Code</div>')}</div>
      <div style="display:grid;gap:12px;align-content:start">
        <div><span class="status-pill ${esc(st || 'unknown')}"><span class="d"></span>${esc(label)}</span>${st === 'open' && a.profile?.name ? ` <strong style="margin-left:6px">${esc(a.profile.name)}</strong>` : ''}</div>
        ${st === 'open' ? `
          <label class="switch"><input type="checkbox" id="av-on" ${a.on ? 'checked' : ''}><span><strong>Avisar lead novo</strong><small>Só quando entra lead novo: o corretor recebe quando o lead cai para ele, e os administradores a cada lead novo ou represado. Mensagens seguintes do cliente não geram aviso.</small></span></label>
          <p style="margin:0;color:var(--muted);font-size:13px">${withPhone} de ${total} pessoas da equipe com WhatsApp cadastrado. Cadastre em Equipe › Editar.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="av-test">Enviar teste para mim</button><button class="btn danger" id="av-logout">Desconectar</button></div>` : `
          <ol class="steps"><li>No celular, abra o WhatsApp do número de avisos.</li><li>Toque em Configurações e depois em Dispositivos conectados.</li><li>Toque em Conectar dispositivo e aponte para o QR Code.</li></ol>
          ${a.pairingCode ? `<div><span class="label">Ou digite este código no celular</span><div class="pairing">${esc(a.pairingCode)}</div></div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="av-connect">${a.qr ? 'Gerar novo QR Code' : 'Gerar QR Code'}</button><button class="btn" id="av-code">${I.phone}Conectar com código</button></div>`}
      </div></div>`;
    const c = $('#av-connect'); if (c) c.onclick = async () => { c.disabled = true; try { refreshAvisos(await A.post('/api/avisos/connect')); } catch (e) { toast(e.message, true); c.disabled = false; } };
    const pc = $('#av-code'); if (pc) pc.onclick = () => modal(`<h3>Conectar com código</h3><p style="margin:0;color:var(--muted)">Informe o número de avisos.</p>
      <div class="field"><label for="avc-num">Número com DDD</label><input class="input num" id="avc-num" inputmode="tel" placeholder="(11) 91234-5678"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="avc-ok">Gerar código</button></div>`,
      (bg, close) => bg.querySelector('#avc-ok').onclick = async () => {
        let n = bg.querySelector('#avc-num').value.replace(/\D/g, ''); if (n.length <= 11) n = '55' + n;
        try { const d = await A.post('/api/avisos/connect', { number: n }); close(); refreshAvisos(d); } catch (e) { toast(e.message, true); }
      });
    const on = $('#av-on'); if (on) on.onchange = async e => { try { refreshAvisos(await A.patch('/api/avisos', { on: e.target.checked })); } catch (err) { toast(err.message, true); } };
    const mg = $('#av-msg'); if (mg) mg.onchange = async e => { try { refreshAvisos(await A.patch('/api/avisos', { msg: e.target.checked })); } catch (err) { toast(err.message, true); } };
    const t = $('#av-test'); if (t) t.onclick = () => sendAvisoTest(S.me.id);
    const lo = $('#av-logout'); if (lo) lo.onclick = () => modal(`<h3>Desconectar o número de avisos?</h3><p style="margin:0;color:var(--muted)">Os corretores param de receber avisos no WhatsApp. As notificações no celular continuam.</p>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="avl-ok" style="background:var(--danger);border-color:var(--danger);color:#fff">Desconectar</button></div>`,
      (bg, close) => bg.querySelector('#avl-ok').onclick = async () => { try { const d = await A.post('/api/avisos/logout'); close(); refreshAvisos({ ...d, qr: null, pairingCode: null }); } catch (e) { toast(e.message, true); } });
  }
  async function sendAvisoTest(userId) {
    try { await A.post('/api/avisos/test', { userId }); toast('Mensagem de teste enviada'); } catch (e) { toast(e.message, true); }
  }
  async function refreshWa() { try { S.waFull = await A.get('/api/wa/status'); S.wa.state = S.waFull.state; renderWaBox(); renderWaWarn(); } catch (e) { toast(e.message, true); } }
  function renderWaBox() {
    const el = $('#wa-box'); if (!el) return;
    const w = S.waFull || S.wa; const st = w.state;
    const label = { open: 'Conectado', connecting: 'Aguardando leitura do QR Code', close: 'Desconectado', missing: 'Ainda não conectado', offline: 'Servidor do WhatsApp fora do ar', unknown: 'Verificando…' }[st] || st;
    el.innerHTML = `<div class="wa-box">
      <div class="qr-frame">${st === 'open' ? `<div class="ph" style="color:var(--ok)">${I.check.replace('<svg', '<svg style="width:56px;height:56px"')}<br>Número conectado</div>` : (w.qr ? `<img src="${esc(w.qr)}" alt="QR Code para conectar o WhatsApp">` : '<div class="ph">Clique em Gerar QR Code</div>')}</div>
      <div style="display:grid;gap:12px">
        <div><span class="status-pill ${st}"><span class="d"></span>${esc(label)}</span></div>
        ${st === 'open' ? `<p style="margin:0;color:var(--muted)">Tudo certo. As mensagens novas aparecem em Conversas na hora.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="wa-sync">Buscar mensagens que faltaram</button><button class="btn danger" id="wa-logout">Desconectar número</button></div>
          <p style="margin:0;color:var(--muted);font-size:12.5px">O Quero Leads já confere sozinho a cada 2 minutos. Use o botão se notar alguma mensagem que está no celular e não apareceu aqui.</p>` : `
          <ol class="steps"><li>No celular, abra o WhatsApp Business do número de trabalho.</li><li>Toque em Configurações e depois em Dispositivos conectados.</li><li>Toque em Conectar dispositivo e aponte para o QR Code.</li></ol>
          ${w.pairingCode ? `<div><span class="label">Ou digite este código no celular</span><div class="pairing">${esc(w.pairingCode)}</div></div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="wa-connect">${w.qr ? 'Gerar novo QR Code' : 'Gerar QR Code'}</button><button class="btn" id="wa-code">${I.phone}Conectar com código</button></div>`}
      </div></div>`;
    const c = $('#wa-connect'); if (c) c.onclick = async () => { c.disabled = true; try { S.waFull = await A.post('/api/wa/connect'); renderWaBox(); } catch (e) { toast(e.message, true); c.disabled = false; } };
    const pc = $('#wa-code'); if (pc) pc.onclick = () => modal(`<h3>Conectar com código</h3><p style="margin:0;color:var(--muted)">Útil quando você está no celular e não dá para ler o QR Code. Informe o número que vai ser conectado.</p>
      <div class="field"><label for="pc-num">Número com DDD</label><input class="input num" id="pc-num" inputmode="tel" placeholder="(11) 91234-5678"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="pc-ok">Gerar código</button></div>`,
      (bg, close) => bg.querySelector('#pc-ok').onclick = async () => {
        let n = bg.querySelector('#pc-num').value.replace(/\D/g, ''); if (n.length <= 11) n = '55' + n;
        try { S.waFull = await A.post('/api/wa/connect', { number: n }); close(); renderWaBox(); } catch (e) { toast(e.message, true); }
      });
    const sy = $('#wa-sync'); if (sy) sy.onclick = async () => {
      sy.disabled = true; sy.textContent = 'Buscando…';
      try { const r = await A.post('/api/wa/sync'); toast(r.added ? `${r.added} mensagem(ns) recuperada(s)` : 'Tudo em dia: nenhuma mensagem faltando'); }
      catch (e) { toast(e.message, true); }
      sy.disabled = false; sy.textContent = 'Buscar mensagens que faltaram';
    };
    const lo = $('#wa-logout'); if (lo) lo.onclick = () => modal(`<h3>Desconectar o número?</h3><p style="margin:0;color:var(--muted)">A equipe para de receber mensagens aqui até você conectar de novo. O histórico já salvo continua na plataforma.</p>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="lo-ok" style="background:var(--danger);border-color:var(--danger);color:#fff">Desconectar</button></div>`,
      (bg, close) => bg.querySelector('#lo-ok').onclick = async () => { try { S.waFull = await A.post('/api/wa/logout'); close(); renderWaBox(); renderWaWarn(); } catch (e) { toast(e.message, true); } });
  }
  const QR_MAX = 5;
  const fmtSize = (n) => n >= 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
  const fileChip = (name, size, attr, isNew) => `<span class="qr-file ${isNew ? 'new' : ''}">${I.doc}<span>${esc(name)}<small>${size ? fmtSize(size) : ''}${isNew ? ' · novo' : ''}</small></span><button type="button" class="icon-btn" ${attr} aria-label="Remover ${esc(name)}">${I.x}</button></span>`;
  function addQrFiles(list, files, already) {
    for (const f of files) {
      if (f.size > 100 * 1024 * 1024) { toast(`${f.name} passa de 100 MB`, true); continue; }
      if (already + list.length >= QR_MAX) { toast(`Máximo de ${QR_MAX} arquivos por resposta`, true); break; }
      list.push(f);
    }
    return list;
  }
  function uploadQrMedia(id, file) {
    if (DEMO) return A.post(`/api/quick-replies/${id}/media`, { name: file.name, mime: file.type, size: file.size });
    return new Promise((resolve, reject) => {
      const x = new XMLHttpRequest();
      x.open('POST', `/api/quick-replies/${id}/media?name=${encodeURIComponent(file.name)}`);
      x.setRequestHeader('X-Requested-With', 'plataforma');
      x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      x.onload = () => { let d = {}; try { d = JSON.parse(x.responseText); } catch {} x.status < 300 ? resolve(d) : reject(new Error(d.error || `Não consegui enviar ${file.name}`)); };
      x.onerror = () => reject(new Error('Falha de conexão no envio'));
      x.send(file);
    });
  }
  function editQuickReply(r) {
    if (!r) return;
    modal(`<h3>Editar resposta rápida</h3>
      <div class="field"><label for="eq-short">Atalho</label><input class="input" id="eq-short" value="${esc(r.shortcut)}" autocapitalize="none" autocorrect="off" spellcheck="false"></div>
      <div class="field"><label for="eq-text">Texto da resposta</label><textarea class="input" id="eq-text" rows="8">${esc(r.text)}</textarea></div>
      <div class="field"><label>Mídias (até ${QR_MAX} arquivos)</label><div class="qr-files" id="eq-files"></div>
        <label class="btn qr-add"><input type="file" id="eq-file" multiple hidden>${I.clip}Adicionar mídia</label></div>
      <div class="form-error" id="eq-err"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="eq-ok">Salvar</button></div>`,
    (bg, close) => {
      const media = [...(r.media || [])]; const removed = []; let added = [];
      const draw = () => { bg.querySelector('#eq-files').innerHTML = media.map((m, i) => fileChip(m.name, m.size, `data-rmold="${i}"`)).join('') + added.map((f, i) => fileChip(f.name, f.size, `data-rmnew="${i}"`, true)).join(''); };
      draw();
      bg.querySelector('#eq-file').onchange = e => { added = addQrFiles(added, [...e.target.files], media.length); e.target.value = ''; draw(); };
      bg.querySelector('#eq-files').onclick = e => {
        const o = e.target.closest('[data-rmold]'); if (o) { const i = Number(o.dataset.rmold); removed.push((r.media || []).indexOf(media[i])); media.splice(i, 1); draw(); }
        const n = e.target.closest('[data-rmnew]'); if (n) { added.splice(Number(n.dataset.rmnew), 1); draw(); }
      };
      bg.querySelector('#eq-ok').onclick = async () => {
        const shortcut = bg.querySelector('#eq-short').value.trim().replace(/^\//, '');
        const text = bg.querySelector('#eq-text').value;
        if (!shortcut) { bg.querySelector('#eq-err').textContent = 'Preencha o atalho'; return; }
        if (!text.trim() && !media.length && !added.length) { bg.querySelector('#eq-err').textContent = 'Escreva o texto ou deixe ao menos uma mídia'; return; }
        const ok = bg.querySelector('#eq-ok'); ok.disabled = true;
        try {
          await A.patch(`/api/quick-replies/${r.id}`, { shortcut, text });
          // remove do fim para o começo para não bagunçar as posições
          for (const i of removed.sort((a, b) => b - a)) await A.del(`/api/quick-replies/${r.id}/media/${i}`);
          for (let i = 0; i < added.length; i++) { ok.textContent = `Enviando mídia ${i + 1} de ${added.length}…`; await uploadQrMedia(r.id, added[i]); }
          close(); await reloadBootstrap(); renderConfig(); toast('Resposta salva');
        } catch (err) { bg.querySelector('#eq-err').textContent = err.message; ok.disabled = false; ok.textContent = 'Salvar'; }
      };
    });
  }
  function editUserModal(u) {
    if (!u) return;
    const self = u.id === S.me.id;
    modal(`<h3>Editar ${esc(u.name)}</h3>
      <div class="field"><label for="eu-name">Nome</label><input class="input" id="eu-name" value="${esc(u.name)}"></div>
      <div class="field"><label for="eu-user">${u.email.includes('@') ? 'Login (usuário ou e-mail)' : 'Usuário'}</label><input class="input" id="eu-user" value="${esc(u.email)}" autocapitalize="none" autocorrect="off" spellcheck="false"></div>
      ${self ? '' : `<div class="field"><label for="eu-role">Tipo de acesso</label><select class="input" id="eu-role"><option value="corretor" ${u.role === 'corretor' ? 'selected' : ''}>Corretor</option><option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Administrador</option></select></div>`}
      <div class="field"><label for="eu-whats">WhatsApp para avisos</label><input class="input num" id="eu-whats" inputmode="tel" placeholder="(11) 91234-5678" value="${esc(fmtPhone(u.whats))}"></div>
      <label class="switch"><input type="checkbox" id="eu-av" ${u.avisos !== false ? 'checked' : ''}><span>Receber avisos de lead no WhatsApp</span></label>
      ${u.whats ? `<div><button class="btn sm" type="button" id="eu-test">Enviar mensagem de teste</button></div>` : ''}
      <div class="field"><label for="eu-pass">Nova senha (deixe em branco para manter)</label><input class="input" id="eu-pass" type="text" autocomplete="off" placeholder="Mínimo 6 caracteres"></div>
      <div class="form-error" id="eu-err"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="eu-ok">Salvar</button></div>`,
    (bg, close) => { const tb = bg.querySelector('#eu-test'); if (tb) tb.onclick = () => sendAvisoTest(u.id);
      bg.querySelector('#eu-ok').onclick = async () => {
      const body = { name: bg.querySelector('#eu-name').value.trim() };
      const login = bg.querySelector('#eu-user').value.trim().toLowerCase();
      if (login !== u.email) body.username = login;
      const role = bg.querySelector('#eu-role'); if (role && role.value !== u.role) body.role = role.value;
      const pw = bg.querySelector('#eu-pass').value; if (pw) body.password = pw;
      const wv = bg.querySelector('#eu-whats').value.replace(/\D/g, ''); if (wv !== String(u.whats || '').replace(/^55/, '') && wv !== String(u.whats || '')) body.whats = wv;
      const av = bg.querySelector('#eu-av').checked; if (av !== (u.avisos !== false)) body.avisos = av;
      if (!body.name) { bg.querySelector('#eu-err').textContent = 'O nome não pode ficar vazio'; return; }
      try { await A.patch(`/api/users/${u.id}`, body); close(); await reloadBootstrap(); renderConfig(); toast('Dados salvos'); }
      catch (err) { bg.querySelector('#eu-err').textContent = err.message; }
    }; });
  }
  function deleteUserModal(u) {
    if (!u) return;
    const n = [...S.chats.values()].filter(c => c.assigned_to === u.id).length;
    const others = S.users.filter(x => x.active && !x.deleted && x.id !== u.id);
    modal(`<h3>Excluir ${esc(u.name)}?</h3>
      <p style="margin:0;color:var(--muted)">O login deixa de funcionar na hora. O nome continua aparecendo no histórico das conversas. Não dá para desfazer.</p>
      <div class="field"><label for="del-to">${n ? `Transferir ${n === 1 ? 'o lead' : `os ${n} leads`} de ${esc(u.name)} para` : 'Leads futuros dele, se houver, vão para'}</label>
        <select class="input" id="del-to">${others.map(x => `<option value="${x.id}">${esc(x.name)}${x.role === 'admin' ? ' (admin)' : ''}</option>`).join('')}<option value="">Fila (sem corretor)</option></select></div>
      <div class="form-error" id="del-err"></div>
      <div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="del-ok" style="background:var(--danger);border-color:var(--danger);color:#fff">Excluir e transferir</button></div>`,
    (bg, close) => bg.querySelector('#del-ok').onclick = async () => {
      const to = bg.querySelector('#del-to').value;
      try {
        const r = await A.post(`/api/users/${u.id}/delete`, { transferTo: to ? Number(to) : null });
        close(); await reloadBootstrap(); await loadChats(); renderConfig();
        const dest = to ? userById(Number(to))?.name : 'a Fila';
        toast(r.moved ? `${u.name} excluído. ${r.moved} ${r.moved === 1 ? 'lead foi' : 'leads foram'} para ${dest}.` : `${u.name} excluído.`);
      } catch (err) { bg.querySelector('#del-err').textContent = err.message; }
    });
  }
  function bindAdminConfig() {
    const ul = $('#users-list');
    ul.innerHTML = S.users.filter(u => !u.deleted).map(u => `<div class="row-item"><div class="avatar sm" style="background:${colorFor('u' + u.id)}">${esc(initials(u.name))}</div>
      <div class="grow"><strong>${esc(u.name)}</strong><small>${esc(u.email)}${u.whats ? ` · ${I.phone}${esc(fmtPhone(u.whats))}${u.avisos ? '' : ' (avisos desligados)'}` : ' · sem WhatsApp de avisos'}</small></div>
      <span class="pill ${u.role === 'admin' ? 'admin' : ''} ${u.active ? '' : 'off'}">${u.active ? (u.role === 'admin' ? 'Admin' : 'Corretor') : 'Inativo'}</span>
      <button class="btn sm ghost" data-edit="${u.id}">${I.edit}Editar</button>
      ${u.id !== S.me.id ? `<button class="btn sm ghost" data-toggle="${u.id}">${u.active ? 'Desativar' : 'Reativar'}</button><button class="icon-btn" data-del="${u.id}" aria-label="Excluir ${esc(u.name)}" title="Excluir">${I.trash}</button>` : ''}</div>`).join('');
    ul.onclick = async e => {
      const t = e.target.closest('[data-toggle]'); const r = e.target.closest('[data-reset]'); const d = e.target.closest('[data-del]');
      if (d) return deleteUserModal(userById(Number(d.dataset.del)));
      const ed = e.target.closest('[data-edit]'); if (ed) return editUserModal(userById(Number(ed.dataset.edit)));
      if (t) { const u = userById(Number(t.dataset.toggle)); try { await A.patch(`/api/users/${u.id}`, { active: !u.active }); await reloadBootstrap(); renderConfig(); } catch (err) { toast(err.message, true); } }
      if (r) modal(`<h3>Nova senha</h3><div class="field"><label for="np">Senha (mínimo 6 caracteres)</label><input class="input" id="np" type="text"></div><div class="modal-actions"><button class="btn" data-close>Cancelar</button><button class="btn primary" id="np-ok">Salvar</button></div>`,
        (bg, close) => bg.querySelector('#np-ok').onclick = async () => { try { await A.patch(`/api/users/${r.dataset.reset}`, { password: bg.querySelector('#np').value }); close(); toast('Senha alterada'); } catch (err) { toast(err.message, true); } });
    };
    $('#user-form').onsubmit = async e => {
      e.preventDefault();
      try { await A.post('/api/users', { name: $('#u-name').value, username: $('#u-email').value, password: $('#u-pass').value, role: $('#u-role').value, whats: $('#u-whats').value }); await reloadBootstrap(); renderConfig(); toast('Usuário criado. Envie o usuário e a senha para ele.'); }
      catch (err) { toast(err.message, true); }
    };
    $('#tags-list').innerHTML = S.tags.map(t => `<div class="row-item"><span class="chip"><span class="sw" style="background:${esc(t.color)}"></span>${esc(t.name)}</span><span class="grow"></span><button class="icon-btn" data-deltag="${t.id}" aria-label="Excluir etiqueta">${I.trash}</button></div>`).join('');
    $('#tags-list').onclick = async e => { const b = e.target.closest('[data-deltag]'); if (b) { await A.del(`/api/tags/${b.dataset.deltag}`); await reloadBootstrap(); renderConfig(); } };
    $('#tag-form').onsubmit = async e => { e.preventDefault(); await A.post('/api/tags', { name: $('#t-name').value, color: $('#t-color').value }); await reloadBootstrap(); renderConfig(); };
    $('#qr-list').innerHTML = S.quickReplies.map(r => `<div class="row-item"><div class="grow"><strong class="num">/${esc(r.shortcut)}</strong>${r.text ? `<small>${esc(r.text)}</small>` : ''}${(r.media || []).length ? `<span class="qr-media-chip">${I.clip}${r.media.map(m => esc(m.name)).join(' · ')}</span>` : ''}</div><button class="icon-btn" data-editqr="${r.id}" aria-label="Editar resposta" title="Editar">${I.edit}</button><button class="icon-btn" data-delqr="${r.id}" aria-label="Excluir resposta" title="Excluir">${I.trash}</button></div>`).join('');
    $('#qr-list').onclick = async e => {
      const ed = e.target.closest('[data-editqr]'); if (ed) return editQuickReply(S.quickReplies.find(r => r.id === Number(ed.dataset.editqr)));
      const b = e.target.closest('[data-delqr]'); if (b) { await A.del(`/api/quick-replies/${b.dataset.delqr}`); await reloadBootstrap(); renderConfig(); }
    };
    let newFiles = [];
    const drawNew = () => { $('#q-files').innerHTML = newFiles.map((f, i) => fileChip(f.name, f.size, `data-rmnew="${i}"`)).join(''); };
    $('#q-file').onchange = e => { newFiles = addQrFiles(newFiles, [...e.target.files], 0); e.target.value = ''; drawNew(); };
    $('#q-files').onclick = e => { const b = e.target.closest('[data-rmnew]'); if (b) { newFiles.splice(Number(b.dataset.rmnew), 1); drawNew(); } };
    $('#qr-form').onsubmit = async e => {
      e.preventDefault();
      const shortcut = $('#q-short').value.trim().replace(/^\//, ''); const text = $('#q-text').value;
      if (!shortcut) return toast('Preencha o atalho', true);
      if (!text.trim() && !newFiles.length) return toast('Escreva o texto ou adicione uma mídia', true);
      const btn = e.submitter || $('#qr-form [type=submit]'); btn.disabled = true;
      try {
        const r = await A.post('/api/quick-replies', { shortcut, text });
        for (let i = 0; i < newFiles.length; i++) { btn.textContent = `Enviando mídia ${i + 1} de ${newFiles.length}…`; await uploadQrMedia(r.item.id, newFiles[i]); }
        await reloadBootstrap(); renderConfig(); toast('Resposta rápida criada');
      } catch (err) { toast(err.message, true); btn.disabled = false; btn.innerHTML = `${I.plus}Adicionar`; }
    };
  }

  // ================= modo demonstração =================
  function demoMedia(m) {
    if (m._src) return m._src;
    if (m.kind === 'image') return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#cfe3dc"/><rect x="40" y="70" width="110" height="110" fill="#8fb7a8"/><rect x="160" y="40" width="120" height="140" fill="#6f9e8d"/><g fill="#e8f2ee">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${172 + c * 36}" y="${52 + r * 30}" width="24" height="18"/>`).join('')).join('')}</g><text x="16" y="28" font-family="sans-serif" font-size="13" fill="#2c4a40">Planta 2 dorms · 41 m²</text></svg>`);
    return '';
  }
  function demoApi() {
    const now = Date.now(); const min = 60e3; const hr = 60 * min; const day = 24 * hr;
    const users = [
      { id: 1, name: 'Kevin Araujo', email: 'kevin@exemplo.com', role: 'admin', active: true, whats: '5511987654321', avisos: true },
      { id: 2, name: 'Ana Paula Ribeiro', email: 'ana.paula', role: 'corretor', active: true, whats: '5511912345678', avisos: true },
      { id: 3, name: 'Rafael Souza', email: 'rafael', role: 'corretor', active: true, whats: '5511998877665', avisos: true },
      { id: 4, name: 'Juliana Lima', email: 'juliana', role: 'corretor', active: true },
    ];
    const tags = [{ id: 1, name: 'Análise assessoria', color: '#3e6fd0' }, { id: 2, name: 'Fazer follow up', color: '#f5a524' }, { id: 3, name: 'IR 2027', color: '#2A9BC4' }, { id: 4, name: 'Restrição', color: '#e5484d' }, { id: 5, name: 'Perfil de comprador', color: '#8e4ec6' }];
    const qrs = [
      { id: 1, shortcut: 'oi', text: 'Olá! Tudo bem? Aqui é da equipe de parcerias Cury. Vi que você se interessou pelo nosso anúncio. Qual empreendimento chamou sua atenção?' },
      { id: 2, shortcut: 'renda', text: 'Para eu te passar as melhores condições, me conta: qual a sua renda familiar aproximada e se você tem FGTS disponível?' },
      { id: 3, shortcut: 'visita', text: 'Que tal conhecer o decorado pessoalmente? Tenho horários disponíveis esta semana. Qual dia fica melhor para você?' },
      { id: 4, shortcut: 'book', text: 'Segue o book do Lyne Santo Amaro com plantas e condições. Qualquer dúvida me chama!', media: [{ name: 'Book Lyne Santo Amaro.pdf', mime: 'application/pdf', size: 8650000 }] },
    ];
    const stages = [{ id: 'tratativa', name: 'Tratativa' }, { id: 'agendamento', name: 'Agendamento' }, { id: 'documento', name: 'Captar documento' }, { id: 'aprovado', name: 'Aprovado' }, { id: 'comprou', name: 'Comprou' }];
    const outStages = [{ id: 'perdido', name: 'Perdido' }, { id: 'arquivado', name: 'Arquivado' }];
    const ADS = ['Lyne Santo Amaro · 2 dorms', 'Estoque Zona Sul · pronto para morar', 'Lançamento Vila Prudente', null];
    const people = [
      ['Mariana Costa', '5511987654321', 0, 'novo', null, [], 3 * min],
      ['Carlos Eduardo', '5511976543210', 0, 'tratativa', 2, [1, 3], 18 * min],
      ['Fernanda Alves', '5511965432109', 1, 'agendamento', 3, [5], 2 * hr],
      ['João Pedro Martins', '5511954321098', 0, 'tratativa', 4, [2], 5 * hr],
      ['Patrícia Gomes', '5511943210987', 2, 'documento', 2, [1], 1 * day],
      ['Ricardo Nunes', '5511932109876', 1, 'novo', null, [], 40 * min],
      ['Beatriz Santos', '5511921098765', 0, 'comprou', 3, [5], 3 * day],
      ['Lucas Oliveira', '5511910987654', 3, 'perdido', 4, [4], 4 * day],
      ['Amanda Ferreira', '5511998877665', 2, 'aprovado', 2, [3], 26 * hr],
      ['Thiago Rocha', '5511987766554', 0, 'agendamento', 4, [2, 5], 2 * day],
    ];
    const chats = new Map(); const msgs = new Map(); let seq = 1;
    const addMsg = (cid, m) => { const arr = msgs.get(cid) || []; const full = { id: 'm' + (seq++), status: m.from_me ? 'READ' : null, author_id: null, deleted: false, edited: false, mime: null, file_name: null, ...m }; arr.push(full); msgs.set(cid, arr); return full; };
    people.forEach(([name, phone, ad, stage, who, tg, ago], i) => {
      const id = phone + '@s.whatsapp.net'; const created = now - ago - 20 * min;
      const adTitle = ADS[ad];
      const c = { id, lid: null, phone, name: null, push_name: name, avatar: null, stage, tags: tg, assigned_to: who, notes: i === 1 ? 'Renda familiar R$ 5.200, tem FGTS. Quer 2 dorms perto do metrô.' : '', unread: 0, last_text: '', last_at: 0, last_from_me: false, origin: adTitle ? 'anuncio' : 'whatsapp', ad_title: adTitle, ad_body: adTitle ? 'Entrada facilitada e parcelas que cabem no bolso.' : null, ad_url: adTitle ? 'https://fb.me/exemplo-anuncio' : null, ad_id: null, created_at: created, first_reply_at: who ? created + (4 + i * 3) * min : null, stage_changed_at: created };
      chats.set(id, c);
      if (adTitle) addMsg(id, { chat_id: id, from_me: false, kind: 'system', body: `Lead veio do anúncio: ${adTitle}`, ts: created - 1000 });
      addMsg(id, { chat_id: id, from_me: false, kind: 'text', body: 'Olá! Tenho interesse e queria mais informações, por favor.', ts: created });
      if (who) {
        addMsg(id, { chat_id: id, from_me: true, kind: 'text', body: qrs[0].text, ts: c.first_reply_at, author_id: who });
        addMsg(id, { chat_id: id, from_me: false, kind: 'text', body: i % 2 ? 'O de 2 dormitórios. Aceita FGTS na entrada?' : 'Quero saber o valor da parcela e se tem vaga de garagem.', ts: c.first_reply_at + 6 * min });
        if (i === 2) addMsg(id, { chat_id: id, from_me: true, kind: 'image', body: 'Essa é a planta do 2 dorms 😊', ts: c.first_reply_at + 9 * min, author_id: who });
        if (stage === 'agendamento') addMsg(id, { chat_id: id, from_me: true, kind: 'text', body: 'Perfeito! Visita confirmada no decorado sábado às *10h*. Te mando a localização.', ts: now - ago, author_id: who });
        else if (stage === 'comprou') addMsg(id, { chat_id: id, from_me: false, kind: 'text', body: 'Contrato assinado! Muito obrigada pela atenção de vocês 🙏', ts: now - ago });
        else addMsg(id, { chat_id: id, from_me: i % 3 === 0, kind: 'text', body: i % 3 === 0 ? 'Vou te mandar a simulação ainda hoje.' : 'Consegue me ligar depois das 18h?', ts: now - ago, author_id: i % 3 === 0 ? who : null });
      } else if (i === 5) addMsg(id, { chat_id: id, from_me: false, kind: 'text', body: 'Esse apartamento ainda está disponível?', ts: now - ago });
      const arr = msgs.get(id).filter(m => m.kind !== 'system' && m.kind !== 'note'); const last = arr[arr.length - 1];
      c.last_text = last.kind === 'image' ? '📷 ' + last.body : last.body; c.last_at = last.ts; c.last_from_me = last.from_me;
      c.unread = last.from_me ? 0 : (i === 0 ? 2 : i === 3 ? 1 : i === 5 ? 1 : 0);
    });
    // mais alguns leads antigos para o painel
    for (let k = 0; k < 34; k++) {
      const id = `55119${String(10000000 + k * 7919).slice(0, 8)}@s.whatsapp.net`; const t = now - (2 + (k * 7) % 28) * day - k * hr;
      const st = ['tratativa', 'agendamento', 'perdido', 'documento', 'aprovado', 'comprou', 'arquivado', 'tratativa'][k % 8];
      chats.set(id, { id, phone: id.split('@')[0], name: null, push_name: ['Gabriel', 'Larissa', 'Rodrigo', 'Camila', 'Felipe', 'Aline', 'Bruno', 'Vanessa'][k % 8] + ' ' + ['Silva', 'Pereira', 'Melo', 'Dias', 'Barros', 'Teixeira'][k % 6], avatar: null, stage: st, tags: [], assigned_to: 2 + (k % 3), notes: '', unread: 0, last_text: 'Obrigado, vou pensar e te retorno.', last_at: t + 2 * hr, last_from_me: false, origin: k % 4 ? 'anuncio' : 'whatsapp', ad_title: k % 4 ? ADS[k % 3] : null, created_at: t, first_reply_at: t + (5 + (k % 9) * 4) * min, stage_changed_at: t + day });
      msgs.set(id, [{ id: 'old' + k, chat_id: id, from_me: false, kind: 'text', body: 'Olá! Tenho interesse e queria mais informações, por favor.', ts: t }]);
    }
    let me = users[0];
    const queue = { auto: true, order: [2, 3, 4], paused: new Set(), last: 3, reOn: true, reMin: 5, hold: { on: true, start: '22:00', end: '08:45' } };
    // um lead que chegou de madrugada, represado
    { const id = '5511955501234@s.whatsapp.net'; const t = now - 3 * hr;
      chats.set(id, { id, phone: '5511955501234', name: null, push_name: 'Patrícia Gomes', avatar: null, stage: 'novo', tags: [], assigned_to: null, held: true, notes: '', unread: 1, last_text: 'Boa noite! Vi o anúncio, ainda tem unidade?', last_at: t, last_from_me: false, origin: 'anuncio', ad_title: ADS[0], created_at: t, first_reply_at: null, stage_changed_at: t });
      msgs.set(id, [{ id: 'held1s', chat_id: id, from_me: false, kind: 'system', body: 'Chegou fora do horário. Represado até as 08:45: só o administrador vê.', ts: t - 1 }, { id: 'held1', chat_id: id, from_me: false, kind: 'text', body: 'Boa noite! Vi o anúncio, ainda tem unidade?', ts: t }]); }
    const demoMyQueue = () => {
      if (me.role === 'admin' || !queue.auto) return null;
      if (holdActiveDemo()) return { state: 'hold', end: queue.hold.end };
      const on = queue.order.filter(id => !queue.paused.has(id));
      const i = on.indexOf(queue.last); const order = [...on.slice(i + 1), ...on.slice(0, i + 1)];
      const pos = order.indexOf(me.id) + 1;
      return pos ? { state: 'on', pos, total: order.length } : { state: 'paused' };
    };
    const avisosDemo = { state: 'open', on: true, msg: true, profile: { name: 'Quero Leads Avisos' } };
    const holdCount = () => [...chats.values()].filter(c => c.held).length;
    const holdActiveDemo = () => { const d = new Date(); const n = d.getHours() * 60 + d.getMinutes(); const tm = x => { const [h, m] = x.split(':').map(Number); return h * 60 + m; }; const a = tm(queue.hold.start), b = tm(queue.hold.end); return queue.hold.on && (a < b ? n >= a && n < b : n >= a || n < b); };
    const releaseDemo = () => { for (const c of chats.values()) if (c.held) { c.held = false; addMsg(c.id, { chat_id: c.id, from_me: true, kind: 'system', body: 'Lead liberado para a equipe (chegou fora do horário)', ts: Date.now() }); emitChat(c); } };
    function queueState() {
      const all = queue.order.map(id => users.find(u => u.id === id)).filter(u => u && u.active && u.role === 'corretor');
      const on = all.filter(u => !queue.paused.has(u.id));
      let next = null; const i = all.findIndex(u => u.id === queue.last);
      for (let k = 1; k <= all.length && !next; k++) { const u = all[(i + k + all.length) % all.length]; if (u && !queue.paused.has(u.id)) next = u; }
      if (!next && on.length) next = on[0];
      return { hold: { ...queue.hold, active: holdActiveDemo(), count: holdCount() }, reassignOn: queue.reOn, reassignMin: queue.reMin, auto: queue.auto, nextId: next ? next.id : null, members: all.map(u => ({ id: u.id, name: u.name, on: !queue.paused.has(u.id) })) };
    }
    const visible = (c) => me.role === 'admin' || (c.assigned_to == null && !c.held) || c.assigned_to === me.id;
    const restoreStage = (c) => (c.prev_stage && c.prev_stage !== 'perdido' && c.prev_stage !== 'arquivado' ? c.prev_stage : (c.first_reply_at ? 'tratativa' : 'novo'));
    const clone = (o) => JSON.parse(JSON.stringify(o));
    const chatOut = (c) => { const o = clone(c); if (me.role !== 'admin') { o.phone = null; o.phone_hidden = true; } return o; };
    const touch = (c, m) => { c.last_text = m.kind === 'image' ? '📷 ' + (m.body || 'Foto') : m.kind === 'document' ? '📄 ' + m.file_name : m.body; c.last_at = m.ts; c.last_from_me = m.from_me; };
    const emitMsg = (cid, m) => setTimeout(() => onMessageEvent(cid, clone(m)), 0);
    const emitChat = (c) => setTimeout(() => (visible(c) ? onChatEvent(chatOut(c)) : onChatRemoved(c.id)), 0);
    function clientReply(cid, text, delay) {
      setTimeout(() => {
        const c = chats.get(cid); if (!c) return;
        const m = addMsg(cid, { chat_id: cid, from_me: false, kind: 'text', body: text, ts: Date.now() });
        touch(c, m); if (S.current !== cid) c.unread++;
        if (c.stage === 'perdido' || c.stage === 'arquivado') { c.stage = restoreStage(c); c.prev_stage = null; emitMsg(cid, addMsg(cid, { chat_id: cid, from_me: true, kind: 'system', body: 'O cliente voltou a conversar. Lead reativado.', ts: Date.now() })); }
        emitChat(c); emitMsg(cid, m);
      }, delay);
    }
    // um lead novo chega alguns segundos depois de abrir
    setTimeout(() => {
      const id = '5511912345678@s.whatsapp.net'; const t = Date.now();
      const c = { id, phone: '5511912345678', name: null, push_name: 'Renata Moreira', avatar: null, stage: 'novo', tags: [], assigned_to: null, notes: '', unread: 1, last_text: '', last_at: t, last_from_me: false, origin: 'anuncio', ad_title: ADS[0], ad_body: 'Entrada facilitada e parcelas que cabem no bolso.', ad_url: 'https://fb.me/exemplo-anuncio', created_at: t, first_reply_at: null, stage_changed_at: t };
      chats.set(id, c);
      addMsg(id, { chat_id: id, from_me: false, kind: 'system', body: `Lead veio do anúncio: ${ADS[0]}`, ts: t - 1 });
      const m = addMsg(id, { chat_id: id, from_me: false, kind: 'text', body: 'Oi! Vi o anúncio do Lyne Santo Amaro. Qual o valor da entrada?', ts: t });
      touch(c, m); emitChat(c); i18nNotify(id, m);
    }, 9000);

    const err = (m, s = 400) => Promise.reject(new Error(m));
    const routes = {
      'GET /api/bootstrap': () => ({ me: clone(me), users: clone(users), tags: clone(tags), quickReplies: clone(qrs), stages, outStages, settings: { auto_distribute: false }, wa: { state: 'open' }, myQueue: demoMyQueue() }),
      'GET /api/chats': () => ({ chats: [...chats.values()].filter(visible).map(chatOut) }),
      'GET /api/wa/status': () => ({ state: 'open', qr: null }),
      'POST /api/wa/connect': () => ({ state: 'open' }),
      'POST /api/wa/logout': () => ({ state: 'open' }),
      'GET /api/wa/profile': () => ({ connected: true, name: 'Kevin Araujo | Parceiro Cury', picture: null }),
      'PATCH /api/settings': (b) => ({ settings: { auto_distribute: !!b.auto_distribute } }),
      'GET /api/queue': () => queueState(),
      'PATCH /api/queue': (b) => {
        if (b.auto !== undefined) queue.auto = !!b.auto;
        if (Array.isArray(b.order)) queue.order = b.order.map(Number);
        if (b.member) { if (b.member.on) queue.paused.delete(b.member.id); else queue.paused.add(b.member.id); }
        if (b.reassignOn !== undefined) queue.reOn = !!b.reassignOn;
        if (b.reassignMin !== undefined) queue.reMin = Number(b.reassignMin);
        if (b.next) { const i = queue.order.indexOf(Number(b.next)); queue.last = queue.order[(i - 1 + queue.order.length) % queue.order.length]; }
        if (b.holdOn !== undefined) queue.hold.on = !!b.holdOn;
        if (b.holdStart) queue.hold.start = b.holdStart;
        if (b.holdEnd) queue.hold.end = b.holdEnd;
        if (b.releaseNow || !holdActiveDemo()) releaseDemo();
        return queueState();
      },
      'GET /api/dashboard': (b, q) => {
        const period = q.get('period') || '30d'; const days = period === 'hoje' ? 0 : 1; const since = periodSince(period); const all = [...chats.values()].filter(c => me.role === 'admin' || c.assigned_to === me.id);
        const inP = all.filter(c => c.created_at >= since);
        const resp = inP.filter(c => c.first_reply_at); const avg = resp.length ? resp.reduce((a, c) => a + (c.first_reply_at - c.created_at), 0) / resp.length : null;
        const byStage = stages.map(s => ({ stage: s.id, n: all.filter(c => c.stage === s.id).length }));
        const adMap = {}; inP.forEach(c => { const k = c.ad_title || 'Sem anúncio'; adMap[k] = (adMap[k] || 0) + 1; });
        const ADV = ['agendamento', 'documento', 'aprovado', 'comprou'];
        return { period, since, days, leads: inP.length, fromAds: inP.filter(c => c.origin === 'anuncio').length, sales: all.filter(c => c.stage === 'comprou' && c.stage_changed_at >= since).length, visits: inP.filter(c => ADV.includes(c.stage)).length, lost: all.filter(c => ['perdido', 'arquivado'].includes(c.stage) && c.stage_changed_at >= since).length, waiting: all.filter(c => c.unread > 0 && !c.last_from_me && !['perdido', 'arquivado'].includes(c.stage)).length, avgResponseMs: avg, byStage,
          byAd: Object.entries(adMap).map(([title, n]) => ({ title, n })).sort((a, b) => b.n - a.n),
          byBroker: me.role !== 'admin' ? [] : users.filter(u => u.active).map(u => { const mine = all.filter(c => c.assigned_to === u.id); const r = mine.filter(c => c.first_reply_at && c.created_at >= since); return { id: u.id, name: u.name, leads: mine.filter(c => c.created_at >= since).length, avancados: mine.filter(c => ['agendamento', 'documento', 'aprovado', 'comprou'].includes(c.stage)).length, vendas: mine.filter(c => c.stage === 'comprou').length, resp: r.length ? r.reduce((a, c) => a + (c.first_reply_at - c.created_at), 0) / r.length : null }; }).sort((a, b) => b.leads - a.leads),
          perDay: inP.map(c => c.created_at) };
      },
    };
    async function handle(method, url, body) {
      await new Promise(r => setTimeout(r, 60));
      const u = new URL(url, 'http://x'); const path = u.pathname; const key = `${method} ${path}`;
      if (routes[key]) return routes[key](body || {}, u.searchParams);
      let m;
      if ((m = path.match(/^\/api\/chats\/([^/]+)(\/[\w-]+)?$/))) {
        const id = decodeURIComponent(m[1]); const sub = m[2];
        if (id === 'new' && method === 'POST') {
          let d = String(body.phone || '').replace(/\D/g, ''); if (d.length <= 11) d = '55' + d; if (d.length < 12) return err('Número inválido. Use DDD + número.');
          const cid = d + '@s.whatsapp.net';
          if (!chats.has(cid)) chats.set(cid, { id: cid, phone: d, name: null, push_name: null, avatar: null, stage: 'tratativa', tags: [], assigned_to: me.id, notes: '', unread: 0, last_text: '', last_at: Date.now(), last_from_me: true, origin: 'whatsapp', created_at: Date.now(), first_reply_at: null, stage_changed_at: Date.now() });
          const c = chats.get(cid); const msg = addMsg(cid, { chat_id: cid, from_me: true, kind: 'text', body: body.text, ts: Date.now(), author_id: me.id, status: 'SERVER_ACK' }); touch(c, msg);
          return { chat: chatOut(c) };
        }
        const c = chats.get(id); if (!c || !visible(c)) return err('Conversa não encontrada', 404);
        if (!sub && method === 'PATCH' && body.assigned_to !== undefined && me.role !== 'admin' && c.assigned_to != null && c.assigned_to !== me.id) return err('Sem permissão');
        if (!sub && method === 'GET') { const arr = msgs.get(id) || []; const before = Number(u.searchParams.get('before')) || Infinity; const list = arr.filter(x => x.ts < before); return { chat: chatOut(c), messages: clone(list.slice(-150)), hasMore: list.length > 150 }; }
        if (sub === '/read') { c.unread = 0; return { ok: true }; }
        if (sub === '/send-quick') {
          const r = qrs.find(t => t.id === Number(body.qrId)); const f = r?.media?.[body.idx]; if (!f) return err('Arquivo não encontrado');
          const msg = addMsg(id, { chat_id: id, from_me: true, kind: (f.mime || '').startsWith('image/') ? 'image' : 'document', body: body.caption || '', file_name: f.name, mime: f.mime, ts: Date.now(), author_id: me.id, status: 'SERVER_ACK' });
          touch(c, msg); emitChat(c); emitMsg(id, msg); return { message: clone(msg) };
        }
        if (sub === '/unread') { c.unread = Math.max(1, c.unread || 0); emitChat(c); return { ok: true }; }
        if (sub === '/forward') {
          const list = (msgs.get(id) || []).filter(x => (body.messageIds || []).includes(x.id)); if (!list.length) return err('Mensagem não encontrada');
          for (const t of body.to) for (const orig of list) { const tc = chats.get(t); if (!tc) continue;
            const msg = addMsg(t, { chat_id: t, from_me: true, kind: orig.kind, body: orig.body, file_name: orig.file_name || null, mime: orig.mime, ts: Date.now(), author_id: me.id, status: 'SERVER_ACK' });
            if (orig._src) msg._src = orig._src; touch(tc, msg); emitChat(tc); }
          return { results: body.to.map(t => ({ to: t, ok: true })) };
        }
        if (!sub && method === 'PATCH') {
          const sys = [];
          const OUT = ['perdido', 'arquivado'];
          if (body.restore && OUT.includes(c.stage)) { c.stage = restoreStage(c); c.prev_stage = null; c.stage_changed_at = Date.now(); sys.push(`${me.name} reativou o lead`); }
          else if (body.stage && body.stage !== c.stage) {
            const wasOut = OUT.includes(c.stage); const out = OUT.includes(body.stage);
            if (out && !wasOut) c.prev_stage = c.stage;
            if (out) sys.push(body.stage === 'perdido' ? `${me.name} marcou como perdido` : `${me.name} arquivou o lead`);
            else if (wasOut) sys.push(`${me.name} reativou o lead`);
            c.stage = body.stage; c.stage_changed_at = Date.now();
          }
          if (body.tags) c.tags = body.tags;
          if (body.notes !== undefined) c.notes = body.notes;
          if (body.name !== undefined) c.name = body.name || null;
          if (body.assigned_to !== undefined && body.assigned_to !== c.assigned_to) {
            const t = users.find(x => x.id === body.assigned_to);
            sys.push(t ? (t.id === me.id ? `${me.name} assumiu o atendimento` : `${me.name} transferiu para ${t.name}`) : `${me.name} devolveu para a fila`);
            c.assigned_to = body.assigned_to;
          }
          if (body.ad_url !== undefined) c.ad_url = body.ad_url ? (/^https?:\/\//.test(body.ad_url) ? body.ad_url : 'https://' + body.ad_url) : null;
          if (body.ad_title !== undefined) { c.ad_title = body.ad_title || null; c.origin = body.from_ad ? 'anuncio' : 'whatsapp'; sys.push(body.ad_title ? `${me.name} definiu a origem: ${body.ad_title}${body.from_ad ? ' (anúncio)' : ''}` : `${me.name} limpou a origem do lead`); }
          if (body.as_new !== undefined) {
            const t = body.as_new === 'fila' ? users.find(x => x.id === queue.order.filter(i => !queue.paused.has(i))[0]) : users.find(x => x.id === body.as_new);
            if (t) { c.assigned_to = t.id; c.stage = 'novo'; c.first_reply_at = null; c.unread = Math.max(1, c.unread || 0); c.stage_changed_at = Date.now(); sys.push(`${me.name} distribuiu como lead novo para ${t.name}`); }
          }
          sys.forEach(s => addMsg(id, { chat_id: id, from_me: true, kind: 'system', body: s, ts: Date.now() }));
          return { chat: chatOut(c) };
        }
        if (sub === '/send' || sub === '/media' || sub === '/note') {
          const kind = sub === '/note' ? 'note' : sub === '/media' ? (body.mime.startsWith('image/') ? 'image' : 'document') : 'text';
          const msg = addMsg(id, { chat_id: id, from_me: true, kind, body: sub === '/media' ? body.caption : body.text, file_name: body.fileName || null, ts: Date.now(), author_id: me.id, status: kind === 'note' ? null : 'SERVER_ACK' });
          if (kind === 'image' && body.base64) msg._src = body.base64;
          const orig = body.replyTo && (msgs.get(id) || []).find(x => x.id === body.replyTo);
          if (orig) { msg.reply_id = orig.id; msg.reply_text = orig.body || (orig.kind === 'image' ? '📷 Foto' : orig.kind === 'audio' ? '🎤 Áudio' : '📎 Arquivo'); msg.reply_from_me = !!orig.from_me; }
          if (kind !== 'note') {
            touch(c, msg); if (!c.first_reply_at) c.first_reply_at = Date.now();
            if (c.assigned_to == null) { c.assigned_to = me.id; addMsg(id, { chat_id: id, from_me: true, kind: 'system', body: `${me.name} assumiu o atendimento`, ts: Date.now() }); }
            if (c.stage === 'novo') c.stage = 'tratativa';
            setTimeout(() => { msg.status = 'DELIVERY_ACK'; emitMsg(id, msg); }, 900);
            setTimeout(() => { msg.status = 'READ'; emitMsg(id, msg); }, 2200);
            const replies = ['Entendi! E qual seria o valor da parcela?', 'Pode ser sábado de manhã?', 'Tenho FGTS sim, uns 18 mil.', 'Ótimo, me manda mais detalhes por favor 😊'];
            clientReply(id, replies[seq % replies.length], 4200);
          }
          emitChat(c); emitMsg(id, msg);
          return { message: clone(msg) };
        }
      }
      const dm = path.match(/^\/api\/users\/(\d+)\/delete$/);
      if (dm) {
        const uid = Number(dm[1]); const usr = users.find(x => x.id === uid); if (!usr) return err('Usuário não encontrado');
        const to = body.transferTo ? Number(body.transferTo) : null; const tgt = users.find(x => x.id === to);
        let moved = 0;
        for (const c of chats.values()) if (c.assigned_to === uid) { c.assigned_to = to; moved++; addMsg(c.id, { chat_id: c.id, from_me: true, kind: 'system', body: tgt ? `${usr.name} foi excluído. Lead transferido para ${tgt.name}.` : `${usr.name} foi excluído. Lead voltou para a fila.`, ts: Date.now() }); }
        usr.deleted = true; usr.active = false; queue.order = queue.order.filter(x => x !== uid);
        return { moved };
      }
      if (path.startsWith('/api/users')) { if (method === 'POST') { const nu = { id: users.length + 1, name: body.name, email: body.username || body.email, role: body.role, active: true, avisos: true, whats: (body.whats || '').replace(/\D/g, '') ? '55' + body.whats.replace(/\D/g, '').replace(/^55/, '') : '' }; users.push(nu); if (nu.role === 'corretor') queue.order.push(nu.id); return { user: nu }; } const uid = Number(path.split('/').pop()); const usr = users.find(x => x.id === uid); if (usr && body.active !== undefined) usr.active = body.active; if (usr && body.name) usr.name = body.name; if (usr && body.username) { if (users.some(x => x.id !== uid && x.email === body.username)) return err('Esse usuário já existe. Escolha outro.'); usr.email = body.username; } if (usr && body.role) usr.role = body.role; if (usr && body.whats !== undefined) usr.whats = body.whats ? '55' + String(body.whats).replace(/\D/g, '').replace(/^55/, '') : ''; if (usr && body.avisos !== undefined) usr.avisos = !!body.avisos; return { ok: true }; }
      if (path.startsWith('/api/tags')) { if (method === 'POST') tags.push({ id: tags.length + 10, name: body.name, color: body.color }); if (method === 'DELETE') { const i = tags.findIndex(t => t.id === Number(path.split('/').pop())); if (i >= 0) tags.splice(i, 1); } return { ok: true }; }
      if (path.startsWith('/api/avisos')) {
        if (path === '/api/avisos/test') return { ok: true };
        if (path === '/api/avisos/logout') { avisosDemo.state = 'close'; return clone(avisosDemo); }
        if (path === '/api/avisos/connect') { avisosDemo.state = 'open'; return clone(avisosDemo); }
        if (method === 'PATCH') { if (body.on !== undefined) avisosDemo.on = !!body.on; if (body.msg !== undefined) avisosDemo.msg = !!body.msg; }
        return clone(avisosDemo);
      }
      if (path.startsWith('/api/quick-replies')) {
        const qm = path.match(/^\/api\/quick-replies\/(\d+)\/media(?:\/(\d+))?$/);
        if (qm) { const r = qrs.find(t => t.id === Number(qm[1])); if (!r) return err('Não encontrada'); r.media = r.media || [];
          if (method === 'POST') r.media.push({ name: body.name, mime: body.mime, size: body.size }); else r.media.splice(Number(qm[2]), 1);
          return { item: clone(r) }; }
        if (method === 'PATCH') { const r = qrs.find(t => t.id === Number(path.split('/').pop())); if (r) Object.assign(r, { shortcut: body.shortcut, text: body.text }); return { ok: true }; }
        if (method === 'POST') { const it = { id: qrs.length + 10, shortcut: body.shortcut, text: body.text, media: [] }; qrs.push(it); return { item: clone(it) }; } if (method === 'DELETE') { const i = qrs.findIndex(t => t.id === Number(path.split('/').pop())); if (i >= 0) qrs.splice(i, 1); } return { ok: true }; }
      if (path === '/api/logout' || path === '/api/login') return { ok: true };
      return err('Indisponível na demonstração');
    }
    return { get: (u) => handle('GET', u), post: (u, b) => handle('POST', u, b), patch: (u, b) => handle('PATCH', u, b), del: (u) => handle('DELETE', u), setMe: (id) => { me = users.find(u => u.id === id) || users[0]; } };
  }

  // ================= arranque =================
  if (DEMO) boot();
  else fetch('/api/bootstrap', { credentials: 'same-origin' }).then(r => (r.status === 401 ? showLogin() : boot())).catch(() => showLogin());
})();

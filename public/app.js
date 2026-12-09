/* ================= ALI PRO · LIVE ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const ICONS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  news:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  msg:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
  users:'<path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M17 4.5a3.5 3.5 0 0 1 0 7M21 20v-1a4 4 0 0 0-3-3.9"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',
  photo:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 15l4.5-4.5 4 4L16 11l4 4"/><circle cx="9" cy="9" r="1.2"/>',
  music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3"/>',
  game:'<rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 12h3M9.5 10.5v3M15.5 12h.01M17.5 14h.01"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  heart:'<path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.7C19 15.6 12 20 12 20z"/>',
  repost:'<path d="M4 9V7a2 2 0 0 1 2-2h9l-3-3M20 15v2a2 2 0 0 1-2 2H9l3 3"/>',
  eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>',
  dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  send:'<path d="M4 12l16-8-6 16-3-6-7-2z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  camera:'<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  play:'<path d="M8 5l11 7-11 7z"/>',
  pause:'<path d="M9 5v14M15 5v14"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h9"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  phone:'<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a1 1 0 0 1-1 1A17 17 0 0 1 4 4a1 1 0 0 1 1-1z"/>',
  camvg:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  reply:'<path d="M9 14L4 9l5-5"/><path d="M4 9h9a7 7 0 0 1 7 7v3"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  edit:'<path d="M4 20h4l11-11-4-4L4 16z"/><path d="M13 5l4 4"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 10.8l7-3.6M8.5 13.2l7 3.6"/>',
  volume:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a6 6 0 0 1 0 8"/>',
  mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M22 9l-6 6M16 9l6 6"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',
  right:'<path d="M9 5l7 7-7 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
const ic = (n) => `<span class="ic-svg" data-icon="${n}"></span>`;
function injectIcons(root = document) {
  $$('[data-icon]', root).forEach(el => {
    if (el.dataset.done) return;
    const name = el.dataset.icon;
    el.outerHTML = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  });
}
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const uid = () => 'u' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const initialsOf = (n) => {
  const words = String(n || '?').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(words[0] || '?').slice(0, 2).toUpperCase();
};
const nowTime = () => new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
const fmtTime = (ts) => new Date(ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
const fmtDay = (ts) => {
  const d = new Date(ts), t = new Date();
  const same = (a, b) => a.toDateString() === b.toDateString();
  if (same(d, t)) return 'Сегодня';
  const y = new Date(t); y.setDate(t.getDate() - 1);
  if (same(d, y)) return 'Вчера';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
};
const money = (n) => new Intl.NumberFormat('ru-RU').format(n);

/* Some WebViews block localStorage on file:// — keep an in-memory mirror so the app still works. */
const MEM = {};
function store(key, def) {
  try { const v = localStorage.getItem(key); if (v != null) return JSON.parse(v); } catch (e) {}
  return Object.prototype.hasOwnProperty.call(MEM, key) ? MEM[key] : def;
}
function save(key, val) {
  MEM[key] = val;
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { console.warn('storage', e); }
}
function toast(text) {
  const t = $('#toast');
  t.querySelector('.glass').textContent = text;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2300);
}
/* Clipboard works only in secure contexts; on file:// and http we fall back to execCommand. */
function copyText(text) {
  const value = String(text == null ? '' : text);
  let settled = false;
  const done = () => { if (!settled) { settled = true; toast('Скопировано'); } };
  const fail = () => { if (!settled) { settled = true; toast('Не удалось скопировать'); } };
  const fallback = () => {
    if (settled) return;
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, value.length);
      const ok = document.execCommand('copy');
      ta.remove();
      ok ? done() : fail();
    } catch (e) { fail(); }
  };
  if (navigator.clipboard && window.isSecureContext) {
    try {
      navigator.clipboard.writeText(value).then(done).catch(fallback);
    } catch (e) { fallback(); }
    /* Some WebViews never resolve writeText without user activation. */
    setTimeout(() => { if (!settled) fallback(); }, 1200);
  } else {
    fallback();
  }
}

/* ---------- state ---------- */
const COLORS = ['#3d7dd6', '#2f6b63', '#8a5a68', '#7a6248', '#5d5478', '#4a5a78', '#3f6b57'];

const S = {
  me: store('ali.me', null),
  server: store('ali.server', '') || (location.protocol.startsWith('http') ? location.origin : (window.ALI_DEFAULT_SERVER || '')),
  theme: store('ali.theme', 'dark'),
  accent: store('ali.accent', '#3d7dd6'),
  settings: store('ali.settings', { notify: true, sound: true, autoplay: true, compact: false, motion: true }),
  profile: store('ali.profile', { status: 'Разработчик ALI PRO', city: 'Москва', site: 'alipro.dev', cover: '' }),
  posts: store('ali.posts', null),
  bookmarks: store('ali.bookmarks', []),
  hiddenPosts: store('ali.hidden', []),
  uploaded: store('ali.uploaded', { photos: [], stories: [] }),
  files: store('ali.files', null),
  communities: store('ali.communities', null),
  view: 'feed',
  query: '',
  users: [],
  messages: {},
  reads: {},
  cleared: store('ali.cleared', {}),
  iceBuffer: {},
  typing: {},
  unread: {},
  notifications: [],
  chatOpen: false,
  connecting: false,
  active: 'general',
  connectingTo: null,
  reply: {},
  pending: {},
  ws: null,
  connected: false,
  reconnectTimer: null,
  typingTimer: null,
  recording: null,
  recorder: null,
  audioCtx: null,
  musicTimer: null,
  playingTrack: -1,
  game: null,
  searchOpen: false
};

const seedPosts = () => ([
  { id: 'p1', author: 'ALI PRO', initials: 'AP', color: '#3d7dd6', verified: true, time: 'сегодня в 12:40',
    text: 'Обновление 2.4 — уже здесь.\n\n• Настоящий обмен сообщениями\n• Спокойное стекло во всём интерфейсе\n• Живые кнопки и вложения\n• Тёмная и светлая темы',
    media: ['#2c4f7c', '#3a5a86', 'ALI PRO 2.4'], likes: 1284, reposts: 41, views: '12.4K', liked: false, saved: false,
    comments: [{ n: 'Марина Ковалёва', i: 'МК', c: '#8a5a68', t: 'Наконец-то! Стекло выглядит спокойно и дорого' }] },
  { id: 'p2', author: 'Марина Ковалёва', initials: 'МК', color: '#8a5a68', time: 'сегодня в 11:02',
    text: 'Собрала подборку по новому дизайну — плитки реально читаются лучше, чем плоские карточки. Кто ещё тестил?',
    media: ['#6e4a56', '#8a6a4e', 'UI KIT'], likes: 342, reposts: 12, views: '3.1K', liked: true, saved: false, comments: [] },
  { id: 'p3', author: 'ALI PRO · Технологии', initials: 'AT', color: '#2f6b63', verified: true, time: 'вчера в 19:15',
    text: 'Разбираем, как работает backdrop-filter и почему стекло без размытия фона выглядит как грязь.',
    link: { host: 'alipro.dev', title: 'Glassmorphism: практический гайд по стеклянным интерфейсам', g1: '#2f6b63', g2: '#2c4f7c' },
    likes: 876, reposts: 64, views: '21.7K', liked: false, saved: false, comments: [] }
]);
if (!S.posts) S.posts = seedPosts();

const DEMO_FRIENDS = [
  { id: 'f1', n: 'Марина Ковалёва', i: 'МК', c: '#8a5a68', s: 'дизайнер', on: true },
  { id: 'f2', n: 'Дмитрий Соколов', i: 'ДС', c: '#4a5a78', s: 'backend', on: false },
  { id: 'f3', n: 'Аня Лебедева', i: 'АЛ', c: '#7a6248', s: 'продукт', on: true },
  { id: 'f4', n: 'Игорь Волков', i: 'ИВ', c: '#2f6b63', s: 'QA', on: true },
  { id: 'f5', n: 'Катя Морозова', i: 'КМ', c: '#3d7dd6', s: 'фронтенд', on: false },
  { id: 'f6', n: 'Павел Ким', i: 'ПК', c: '#7a4a4e', s: 'DevOps', on: true },
  { id: 'f7', n: 'Лена Гусева', i: 'ЛГ', c: '#5d5478', s: 'аналитик', on: false },
  { id: 'f8', n: 'Рома Титов', i: 'РТ', c: '#3f6b57', s: 'мобилка', on: true }
];
const DEMO_COMMUNITIES = [
  { id: 'c1', n: 'ALI PRO · Официальное', s: '128 400 подписчиков', g1: '#2c4f7c', g2: '#3a5a86', joined: true, about: 'Новости, обновления и тесты ALI PRO.' },
  { id: 'c2', n: 'Дизайн интерфейсов', s: '64 200 подписчиков', g1: '#6e4a56', g2: '#8a6a4e', joined: false, about: 'Практика интерфейсов, стекло и типографика.' },
  { id: 'c3', n: 'Фронтенд-кухня', s: '41 900 подписчиков', g1: '#2f6b63', g2: '#2c4f7c', joined: true, about: 'Код, производительность, живые примеры.' },
  { id: 'c4', n: 'Стекло и градиенты', s: '12 700 подписчиков', g1: '#5d5478', g2: '#4a3f52', joined: false, about: 'Материалы, блики и преломление.' },
  { id: 'c5', n: 'Мобильная разработка', s: '88 100 подписчиков', g1: '#3f6b57', g2: '#2f6b63', joined: false, about: 'iOS, Android и веб на телефоне.' },
  { id: 'c6', n: 'Продукт и метрики', s: '23 500 подписчиков', g1: '#8a6a4e', g2: '#7a4a4e', joined: true, about: 'Как принимать решения по данным.' }
];
if (!S.communities) S.communities = DEMO_COMMUNITIES;
const PHOTOS = ['#2c4f7c', '#5d5478', '#8a5a68', '#2f6b63', '#8a6a4e', '#3f6b57', '#7a4a4e', '#4a5a78', '#3a5a86'];
const TRACKS = [
  { n: 'Night Drive', a: 'ALI PRO', d: '3:42', g1: '#2c4f7c', g2: '#3a5a86', notes: [220, 277, 330, 277, 247, 330, 370, 330] },
  { n: 'Glass', a: 'Neon Waves', d: '4:05', g1: '#6e4a56', g2: '#8a6a4e', notes: [262, 330, 392, 330, 294, 392, 440, 392] },
  { n: 'Deep Focus', a: 'Ambient Lab', d: '5:18', g1: '#2f6b63', g2: '#2c4f7c', notes: [196, 247, 294, 247, 220, 262, 330, 262] },
  { n: 'Pulse', a: 'Kira Moon', d: '2:57', g1: '#5d5478', g2: '#4a3f52', notes: [330, 392, 440, 523, 440, 392, 330, 294] },
  { n: 'Midnight', a: 'ALI PRO', d: '3:21', g1: '#3f6b57', g2: '#2f6b63', notes: [175, 220, 262, 220, 196, 247, 294, 247] },
  { n: 'Afterglow', a: 'Solar Field', d: '4:44', g1: '#8a6a4e', g2: '#7a4a4e', notes: [247, 294, 370, 294, 262, 330, 392, 330] }
];
const VIDEOS = [
  { n: 'Как собрать стекло без грязи', s: 'ALI PRO · 12 мин', g1: '#2c4f7c', g2: '#3a5a86', hue: 210 },
  { n: 'Прототип мессенджера за вечер', s: 'Марина К. · 8 мин', g1: '#6e4a56', g2: '#8a6a4e', hue: 330 },
  { n: 'Тёмные темы: ошибки', s: 'ALI PRO · 15 мин', g1: '#2f6b63', g2: '#2f6b63', hue: 160 }
];
if (!S.files) S.files = [
  { id: 'fl1', n: 'hero-mock.png', s: '2,4 МБ · изображение' },
  { id: 'fl2', n: 'ali-pro-kit.fig', s: '18,7 МБ · макет' },
  { id: 'fl3', n: 'release-notes.pdf', s: '640 КБ · документ' }
];
const STORIES = () => {
  const mine = { id: 's0', n: 'Ваша', i: S.me?.initials || 'АП', c: S.me?.color || '#3d7dd6', g1: '#2c4f7c', g2: '#3a5a86', caption: 'Добавьте свою историю', mine: true };
  const uploaded = (S.uploaded.stories || []).map(s => ({ id: s.id, n: 'Вы', i: S.me?.initials || 'АП', c: S.me?.color || '#3d7dd6', g1: '#2f6b63', g2: '#2c4f7c', caption: s.caption || 'Моя история', src: s.src }));
  const demo = DEMO_FRIENDS.slice(0, 4).map((f, i) => ({ id: 's' + (i + 1), n: f.n.split(' ')[0], i: f.i, c: f.c, g1: f.c, g2: '#2c4f7c', caption: 'Тестируем новый интерфейс' }));
  return [mine, ...uploaded, ...demo];
};

/* ---------- server ---------- */
function serverUrl() { return String(S.server || '').replace(/\/+$/, ''); }
function wsUrl() { return serverUrl().replace(/^http/, 'ws') + '/ws'; }
function inviteLink() {
  const origin = location.origin;
  if (origin && origin !== 'null' && /^https?:/.test(origin)) return origin;
  return serverUrl();
}
function fileDataUrl(data, kind) {
  const re = kind === 'audio' ? /^data:audio\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*;base64,[a-z0-9+/=\s]+$/i
                              : /^data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*;base64,[a-z0-9+/=\s]+$/i;
  return typeof data === 'string' && re.test(data) ? data : '';
}

function setConn(on) {
  S.connected = on;
  const el = $('#conn');
  if (!el) return;
  el.classList.toggle('on', on);
  el.querySelector('span').textContent = on ? 'онлайн' : 'офлайн';
  el.title = on ? 'Соединение установлено' : 'Нет соединения с сервером';
}

function connect() {
  clearTimeout(S.reconnectTimer);
  if (!serverUrl()) return;
  try { if (S.ws) S.ws.close(); } catch {}
  let ws;
  try { ws = new WebSocket(wsUrl()); } catch { setConn(false); scheduleReconnect(); return; }
  S.ws = ws;
  ws.onopen = () => {
    setConn(true);
    if (S.me) ws.send(JSON.stringify({ type: 'hello', id: S.me.id, name: S.me.name, initials: S.me.initials, color: S.me.color }));
  };
  ws.onmessage = (ev) => {
    let m; try { m = JSON.parse(ev.data); } catch { return; }
    handleServer(m);
  };
  ws.onclose = () => { setConn(false); scheduleReconnect(); };
  ws.onerror = () => { setConn(false); };
}
function scheduleReconnect() {
  clearTimeout(S.reconnectTimer);
  S.reconnectTimer = setTimeout(connect, 4000);
}
function wsSend(obj) {
  if (S.ws && S.ws.readyState === 1) { try { S.ws.send(JSON.stringify(obj)); return true; } catch {} }
  return false;
}

function dialogKey(a, b) { return 'dm:' + [a, b].sort().join(':'); }
function keyFor(id) { return id === 'general' ? 'general' : dialogKey(S.me.id, id); }
function msgsFor(id) {
  const key = keyFor(id);
  const cut = (S.cleared && S.cleared[key]) || 0;
  return (S.messages[key] || []).filter(m => (m.ts || 0) > cut);
}

function handleServer(m) {
  switch (m.type) {
    case 'init':
      S.me = m.you; save('ali.me', S.me);
      S.users = m.users || [];
      S.messages = m.messages || {};
      renderAll();
      break;
    case 'you':
      S.me = m.you; save('ali.me', S.me); renderAll();
      break;
    case 'presence':
      S.users = m.users || [];
      if (S.view === 'friends' || S.view === 'messages') render();
      if (S.view !== 'messages') renderRight();
      break;
    case 'msg': {
      if (!S.messages[m.key]) S.messages[m.key] = [];
      if (!S.messages[m.key].some(x => x.id === m.message.id)) S.messages[m.key].push(m.message);
      maybeNotify(m.message, m.key);
      if (S.view === 'messages') {
        if (m.key === keyFor(S.active)) {
          renderMessagesOnly();
          if (!document.hidden) wsSend({ type: 'read', to: S.active, upTo: Date.now() });
        } else if (isDialogKeyForMe(m.key)) render();
      }
      break;
    }
    case 'ack': {
      const arr = S.messages[m.key] || [];
      const i = arr.findIndex(x => x.tempId === m.tempId);
      if (i >= 0) arr.splice(i, 1);
      if (!arr.some(x => x.id === m.message.id)) arr.push(m.message);
      S.messages[m.key] = arr;
      if (S.view === 'messages') renderMessagesOnly();
      break;
    }
    case 'update': {
      const arr = S.messages[m.key] || [];
      const i = arr.findIndex(x => x.id === m.message.id);
      if (i >= 0) arr[i] = m.message;
      if (S.view === 'messages') renderMessagesOnly();
      break;
    }
    case 'deleted': {
      const arr = S.messages[m.key] || [];
      S.messages[m.key] = arr.filter(x => x.id !== m.id);
      if (S.view === 'messages') renderMessagesOnly();
      break;
    }
    case 'typing': {
      if (m.from === S.me.id) return;
      S.typing[m.from] = { on: m.isTyping, name: m.name, to: m.to, at: Date.now() };
      const inActive = S.active === 'general' ? m.to === 'general' : m.from === S.active;
      if (S.view === 'messages' && inActive) renderMessagesOnly();
      break;
    }
    case 'read': {
      S.reads[m.key] = Math.max(S.reads[m.key] || 0, m.upTo || 0);
      if (S.view === 'messages') renderMessagesOnly();
      break;
    }
    case 'system':
      break;
    case 'call-offer':
      if (S.call && S.call.active) {
        wsSend({ type: 'call-busy', to: m.from });
      } else {
        /* candidates can arrive before the offer: keep the buffered ones */
        m.ice = (S.iceBuffer[m.from] || []).concat(m.ice || []);
        delete S.iceBuffer[m.from];
        S.incomingCall = m;
        showIncomingCall(m);
      }
      break;
    case 'call-answer':
      if (S.call && S.call.pc && S.call.isCaller) {
        S.call.pc.setRemoteDescription(new RTCSessionDescription(m.sdp)).then(() => {
          flushCandidates();
          setCallStatus('Соединение…');
        }).catch(() => endCall(true));
      }
      break;
    case 'call-ice': {
      const cand = new RTCIceCandidate(m.candidate);
      if (S.call && S.call.pc) {
        if (S.call.pc.remoteDescription && S.call.pc.remoteDescription.type) {
          S.call.pc.addIceCandidate(cand).catch(() => {});
        } else {
          S.call.pending.push(cand);
        }
      } else if (S.incomingCall && S.incomingCall.from === m.from) {
        S.incomingCall.ice = S.incomingCall.ice || [];
        S.incomingCall.ice.push(cand);
      } else {
        const buf = S.iceBuffer[m.from] = S.iceBuffer[m.from] || [];
        buf.push(cand);
        if (buf.length > 60) buf.shift();
      }
      break;
    }
    case 'call-reject':
      toast('Звонок отклонён');
      endCall(true);
      break;
    case 'call-busy':
      toast('Собеседник сейчас занят');
      endCall(true);
      break;
    case 'call-end':
      if (S.call && S.call.active) { toast('Звонок завершён'); endCall(true); }
      break;
    case 'call-unavailable':
      toast('Собеседник не в сети');
      endCall(true);
      break;
  }
}

function isDialogKeyForMe(key) {
  return key === 'general' || key.includes(S.me.id);
}

function maybeNotify(msg, key) {
  if (msg.from === S.me.id) return;
  const mineOpen = S.view === 'messages' && S.chatOpen && keyFor(S.active) === key;
  if (mineOpen) return;
  const dialogId = key === 'general' ? 'general' : msg.from;
  S.unread[dialogId] = (S.unread[dialogId] || 0) + 1;
  S.notifications.unshift({ id: uid(), text: `${msg.fromName}: ${msg.text || 'вложение'}`, at: Date.now(), dialog: dialogId, read: false });
  S.notifications = S.notifications.slice(0, 30);
  updateBadges();
  if (S.view === 'messages') render();
  if (S.settings.sound) beep(660, 0.05, 0.03);
}

function beep(freq = 700, dur = 0.06, gain = 0.04) {
  try {
    if (!S.audioCtx) S.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = S.audioCtx;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq; o.type = 'sine';
    g.gain.value = gain;
    o.connect(g); g.connect(ctx.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.stop(ctx.currentTime + dur);
  } catch {}
}

/* ---------- render helpers ---------- */
const ava = (i, c, cls = '') => `<div class="ava ${cls}" style="--a:${c}">${esc(i)}</div>`;
const meAva = () => ava(S.me?.initials || '?', S.me?.color || '#3d7dd6');

const NAV = [
  { id: 'profile', t: 'Моя страница', s: 'Профиль', i: 'home' },
  { id: 'feed', t: 'Новости', s: 'Новости', i: 'news' },
  { id: 'messages', t: 'Мессенджер', s: 'Чаты', i: 'msg' },
  { id: 'friends', t: 'Друзья', s: 'Друзья', i: 'users' },
  { id: 'communities', t: 'Сообщества', s: 'Группы', i: 'globe' },
  { id: 'photos', t: 'Фотографии', s: 'Фото', i: 'photo' },
  { id: 'music', t: 'Музыка', s: 'Музыка', i: 'music' },
  { id: 'video', t: 'Видео', s: 'Видео', i: 'video' },
  { id: 'games', t: 'Игры', s: 'Игры', i: 'game' },
  { id: 'bookmarks', t: 'Закладки', s: 'Закладки', i: 'bookmark' },
  { id: 'files', t: 'Файлы', s: 'Файлы', i: 'file' },
  { id: 'settings', t: 'Настройки', s: 'Настройки', i: 'gear' }
];
/* нижняя панель на телефоне: 5 рабочих кнопок + «Ещё» */
const NAV_PRIMARY = ['feed', 'messages', 'friends', 'communities', 'photos'];
const NAV_MORE = ['profile', 'music', 'video', 'games', 'bookmarks', 'files', 'settings'];

function navButton(n) {
  const unread = n.id === 'messages' ? totalUnread() : 0;
  return `<button class="nav-item ${S.view === n.id ? 'active' : ''}" data-act="go" data-view="${n.id}">
      ${ic(n.i)}<span class="nav-label"><span class="nav-full">${n.t}</span><span class="nav-short">${n.s || n.t}</span></span>
      ${unread ? `<span class="nav-count">${unread}</span>` : ''}
    </button>`;
}
function renderNav() {
  const nav = $('#nav');
  const primary = NAV.filter(n => NAV_PRIMARY.includes(n.id));
  nav.innerHTML = primary.map(navButton).join('') +
    `<div class="nav-sep"></div>
     <button class="nav-item nav-side-logout" data-act="logout">${ic('logout')}<span>Выйти</span></button>
     <button class="nav-item nav-more-btn ${(S.view === 'more' || NAV_MORE.includes(S.view)) ? 'active' : ''}" data-act="go" data-view="more" aria-label="Ещё разделы">${ic('dots')}<span class="nav-label">Ещё</span></button>`;
  injectIcons(nav);
}
function viewMore() {
  const items = NAV.filter(n => NAV_MORE.includes(n.id));
  return `<div class="stack">
    <div class="card glass">
      <h3 class="card-title">${ic('dots')} Все разделы</h3>
      <div class="more-grid">
        ${items.map(n => `<button class="more-tile ${S.view === n.id ? 'active' : ''}" data-act="go" data-view="${n.id}">
            <span class="more-ic">${ic(n.i)}</span><span class="more-t">${n.t}</span></button>`).join('')}
      </div>
    </div>
    <div class="card glass">
      <button class="nav-item more-logout" data-act="logout">${ic('logout')}<span>Выйти из аккаунта</span></button>
    </div>
  </div>`;
}

function totalUnread() { return Object.values(S.unread).reduce((a, b) => a + b, 0); }
function updateBadges() {
  const b = $('#notif-badge');
  const unreadN = S.notifications.filter(n => !n.read).length;
  b.textContent = unreadN;
  b.classList.toggle('hidden', unreadN === 0);
  const navBtn = $('.nav-item[data-view="messages"] .nav-count');
  if (navBtn) navBtn.textContent = totalUnread();
}

/* ---------- auth ---------- */
function ensureMe() {
  if (S.me) return;
  openModal(`
    <div class="login-logo">A</div>
    <h3 style="text-align:center">Вход в ALI PRO</h3>
    <p class="sub" style="text-align:center">Имя увидит собеседник в чате.</p>
    <div class="field"><label>Ваше имя</label><input class="input" id="login-name" maxlength="24" placeholder="Например, Даня" autocomplete="nickname"></div>
    <div class="field"><label>Цвет аватара</label><div class="colors" id="login-colors"></div></div>
    <div class="actions"><button class="btn primary" data-act="login">Продолжить</button></div>
    <p class="sub" style="text-align:center;margin-top:14px">
      <a href="/ali-pro.apk" style="color:var(--accent)">Скачать приложение для Android</a><br>
      <span style="opacity:.7">iPhone: откройте сайт в Safari → «Поделиться» → «На экран Домой»</span>
    </p>
  `, (root) => {
    const colors = $('#login-colors', root);
    colors.innerHTML = COLORS.map((c, i) => `<div class="swatch ${i === 0 ? 'sel' : ''}" data-color="${c}" style="background:${c}"></div>`).join('');
    colors.addEventListener('click', e => {
      const c = e.target.closest('[data-color]'); if (!c) return;
      $$('.swatch', colors).forEach(x => x.classList.remove('sel'));
      c.classList.add('sel');
    });
    const name = $('#login-name', root); name.value = store('ali.lastName', ''); name.focus();
    name.addEventListener('keydown', e => { if (e.key === 'Enter') $('[data-act="login"]', root).click(); });
  }, { closable: false });
}
function doLogin() {
  const name = ($('#login-name')?.value || '').trim();
  if (name.length < 2) { toast('Введите имя (2+ символа)'); return; }
  const color = $('#login-colors .sel')?.dataset.color || COLORS[0];
  S.me = { id: store('ali.id', null) || uid(), name, initials: initialsOf(name), color };
  save('ali.id', S.me.id); save('ali.me', S.me); save('ali.lastName', name);
  closeModal();
  renderAll();
  connect();
}

/* ================= VIEWS ================= */
function render() {
  renderNav();
  const v = VIEWS[S.view] || viewFeed;
  const view = $('#view');
  const changed = view.dataset.view !== S.view;
  view.dataset.view = S.view;
  view.innerHTML = v();
  if (changed) {
    view.classList.remove('view-in');
    void view.offsetWidth;
    view.classList.add('view-in');
  }
  injectIcons(view);
  renderRight();
  updateBadges();
  if (S.view === 'messages') { renderMessagesOnly(); scrollChat(); }
  window.scrollTo({ top: 0 });
}
function renderAll() {
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.style.setProperty('--accent', S.accent);
  document.documentElement.style.setProperty('--accent-hi', S.accent);
  document.body.classList.toggle('compact', !!S.settings.compact);
  document.documentElement.style.setProperty('--blur', (S.settings.blur ?? 34) + 'px');
  const av = $('#me-ava');
  if (av && S.me) { av.textContent = S.me.initials; av.style.setProperty('--a', S.me.color); }
  render(); updateBadges(); setConn(S.connected);
}

/* feed */
function commentRow(c) {
  return `<div class="comment">${ava(c.i, c.c, 'sm')}<div class="comment-body"><div class="comment-name">${esc(c.n)}</div>${esc(c.t)}</div></div>`;
}
function postCard(p, inModal = false) {
  const media = p.img ? `<div class="post-media" data-act="photo-open" data-src="${p.img}"><img src="${p.img}" alt=""></div>`
    : p.media ? `<div class="post-media" data-act="photo-open" data-grad="${p.media[0]}|${p.media[1]}" data-label="${esc(p.media[2])}" style="--g1:${p.media[0]};--g2:${p.media[1]}"><span>${esc(p.media[2])}</span></div>` : '';
  return `<article class="card glass post" data-post="${p.id}">
    <header class="post-head">
      ${ava(p.initials, p.color)}
      <div><div class="post-author">${esc(p.author)}${p.verified ? '<span class="verif">✓</span>' : ''}</div><div class="post-time">${esc(p.time)}</div></div>
      <button class="icon-btn sm" style="margin-left:auto" data-act="post-menu" data-id="${p.id}" aria-label="Меню поста">${ic('dots')}</button>
    </header>
    <div class="post-text">${esc(p.text)}</div>
    ${media}
    ${p.link ? `<div class="link-card" data-act="link-open" data-url="${esc(p.link.host)}"><div class="link-thumb" style="--g1:${p.link.g1};--g2:${p.link.g2}"></div><div class="link-body"><div class="link-host">${esc(p.link.host)}</div><div class="link-title">${esc(p.link.title)}</div></div></div>` : ''}
    <div class="post-stats">
      <span class="stat" data-act="like" data-id="${p.id}">${ic('heart')} <span data-likes>${p.likes}</span></span>
      <span class="stat" data-act="comments-focus" data-id="${p.id}">${ic('msg')} ${p.comments.length}</span>
      <span class="stat">${ic('eye')} ${esc(p.views || '0')}</span>
      <span class="stat" style="margin-left:auto" data-act="bookmark-post" data-id="${p.id}">${ic('bookmark')} ${S.bookmarks.includes(p.id) ? 'В закладках' : 'Сохранить'}</span>
    </div>
    <div class="post-actions">
      <button class="act ${p.liked ? 'liked' : ''}" data-act="like" data-id="${p.id}">${ic('heart')}<span>Нравится</span></button>
      <button class="act" data-act="toggle-comments" data-id="${p.id}">${ic('msg')}<span>Комментировать</span></button>
      <button class="act" data-act="repost" data-id="${p.id}">${ic('repost')}<span>Поделиться</span></button>
    </div>
    <div class="comments" ${inModal ? '' : 'hidden'}>
      <div class="comment-list">${p.comments.map(commentRow).join('')}</div>
      <div class="comment-form">${meAva()}<input class="input" placeholder="Написать комментарий..." data-comment-input><button class="btn primary sm" data-act="send-comment" data-id="${p.id}">${ic('send')}</button></div>
    </div>
  </article>`;
}
function viewFeed() {
  const q = S.query.trim().toLowerCase();
  const list = S.posts.filter(p => !S.hiddenPosts.includes(p.id) && (!q || (p.author + p.text).toLowerCase().includes(q)));
  return `<div class="stack">
    <div class="card glass">
      <div class="composer">${meAva()}<textarea id="composer" placeholder="Что у вас нового, ${esc(S.me?.name || 'друг')}?"></textarea></div>
      <div id="attach-preview"></div>
      <div class="composer-bar">
        <button class="chip" data-act="composer-attach" data-accept="image/*">${ic('photo')} Фото</button>
        <button class="chip" data-act="composer-attach" data-accept="video/*">${ic('video')} Видео</button>
        <button class="chip" data-act="composer-attach" data-accept="audio/*">${ic('music')} Музыка</button>
        <button class="chip" data-act="composer-attach" data-accept="*/*">${ic('file')} Файл</button>
        <button class="btn primary sm" style="margin-left:auto" data-act="publish">Опубликовать</button>
      </div>
    </div>
    ${list.length ? list.map(p => postCard(p)).join('') : `<div class="card glass" style="text-align:center;color:var(--muted)">Ничего не найдено${q ? ' по запросу «' + esc(S.query) + '»' : ''}</div>`}
  </div>`;
}

/* profile */
function viewProfile() {
  const p = S.profile;
  const uploaded = S.uploaded.photos || [];
  return `<div class="stack">
    <div class="profile-card glass">
      <div class="profile-cover" data-act="cover-edit" title="Сменить обложку">${p.cover ? `<img src="${p.cover}" alt="">` : ''}</div>
      <div class="profile-main">
        ${ava(S.me?.initials || '?', S.me?.color || '#3d7dd6', 'xl')}
        <div class="profile-id">
          <div class="profile-name">${esc(S.me?.name || 'Гость')} <span class="verif">✓</span></div>
          <div class="profile-status"><i></i>${esc(p.status)}</div>
        </div>
        <div class="profile-actions">
          <button class="btn primary" data-act="profile-edit">Редактировать</button>
          <button class="icon-btn" data-act="profile-menu" aria-label="Ещё">${ic('dots')}</button>
        </div>
      </div>
      <div class="profile-body">
        <div class="counters">
          <div class="counter" data-act="counter" data-k="friends"><b>${DEMO_FRIENDS.length}</b><span>друзей</span></div>
          <div class="counter" data-act="counter" data-k="followers"><b>1 284</b><span>подписчиков</span></div>
          <div class="counter" data-act="counter" data-k="photos"><b>${96 + uploaded.length}</b><span>фото</span></div>
          <div class="counter" data-act="counter" data-k="posts"><b>${S.posts.length}</b><span>записей</span></div>
        </div>
        <div class="info-grid">
          <div class="info-item"><div class="k">Город</div><div class="v">${esc(p.city)}</div></div>
          <div class="info-item"><div class="k">Сфера</div><div class="v">Разработка</div></div>
          <div class="info-item"><div class="k">Сайт</div><div class="v">${esc(p.site)}</div></div>
          <div class="info-item"><div class="k">ID</div><div class="v">${esc((S.me?.id || '').slice(0, 8))}</div></div>
          <div class="info-item"><div class="k">Статус</div><div class="v">${S.connected ? 'В сети' : 'Офлайн'}</div></div>
        </div>
      </div>
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('photo')} Фотографии <span style="margin-left:auto;font-size:12px;color:var(--muted);font-weight:500">${96 + uploaded.length}</span></h3>
      <div class="grid photos">
        ${uploaded.slice(0, 6).map(src => `<div class="photo-tile" data-act="photo-open" data-src="${src}"><img src="${src}" alt=""></div>`).join('')}
        ${PHOTOS.slice(0, Math.max(0, 6 - uploaded.length)).map((g, i) => `<div class="photo-tile" data-act="photo-open" data-grad="${g}|${PHOTOS[(i + 3) % PHOTOS.length]}" style="--g1:${g};--g2:${PHOTOS[(i + 3) % PHOTOS.length]}"></div>`).join('')}
      </div>
    </div>
    ${S.posts.filter(p => !S.hiddenPosts.includes(p.id)).slice(0, 2).map(p => postCard(p)).join('')}
  </div>`;
}

/* messenger */
function realUsers() {
  return (S.users || []).filter(u => u.id !== S.me?.id);
}
function dialogList() {
  const users = realUsers().slice().sort((a, b) => (b.online - a.online) || a.name.localeCompare(b.name));
  const generalMsgs = S.messages['general'] || [];
  const lastGeneral = generalMsgs[generalMsgs.length - 1];
  const general = `<div class="dialog ${S.active === 'general' ? 'active' : ''}" data-act="dialog" data-id="general">
    <div class="ava" style="--a:#2f6b63">#</div>
    <div class="dialog-body"><div class="dialog-name">Общий чат <span class="pin">все</span></div>
      <div class="dialog-last">${lastGeneral ? esc(lastGeneral.fromName + ': ' + (lastGeneral.text || 'вложение')) : 'Начните разговор'}</div></div>
    <div class="dialog-meta"><span class="dialog-time">${lastGeneral ? fmtTime(lastGeneral.ts) : ''}</span>${S.unread.general ? `<span class="unread">${S.unread.general}</span>` : ''}</div>
  </div>`;
  if (!users.length) {
    return general + `<div style="padding:16px 10px;font-size:12px;color:var(--muted);line-height:1.5">Пока никого нет. Отправьте другу ссылку на приложение — он войдёт со своим именем, и появится здесь.</div>`;
  }
  return general + users.map(u => {
    const msgs = S.messages[dialogKey(S.me.id, u.id)] || [];
    const last = msgs[msgs.length - 1];
    return `<div class="dialog ${S.active === u.id ? 'active' : ''}" data-act="dialog" data-id="${u.id}">
      ${ava(u.initials, u.color)}
      <div class="dialog-body"><div class="dialog-name">${esc(u.name)}</div>
        <div class="dialog-last">${last ? esc(last.from === S.me.id ? 'Вы: ' + (last.text || 'вложение') : (last.text || 'вложение')) : (u.online ? 'в сети' : 'был(а) недавно')}</div></div>
      <div class="dialog-meta"><span class="dialog-time">${u.online ? 'онлайн' : ''}</span>${S.unread[u.id] ? `<span class="unread">${S.unread[u.id]}</span>` : ''}</div>
    </div>`;
  }).join('');
}
function recipient() {
  if (S.active === 'general') return { name: 'Общий чат', i: '#', c: '#2f6b63', online: true };
  const u = (S.users || []).find(x => x.id === S.active) || { name: 'Собеседник', initials: '?', color: '#3d7dd6', online: false };
  return { name: u.name, i: u.initials, c: u.color, online: u.online };
}
function renderChatHead() {
  const r = recipient();
  const typing = Object.values(S.typing).some(t => t.on && Date.now() - t.at < 5000 &&
    (S.active === 'general' ? t.to === 'general' : t.from === S.active));
  return `<div class="chat-head">
    <button class="chat-back" data-act="chat-back" aria-label="Назад">${ic('back')}</button>
    ${ava(r.i, r.c)}
    <div><div class="chat-name">${esc(r.name)}</div>
      <div class="chat-sub ${typing ? 'typing' : ''}">${typing ? 'печатает…' : (S.active === 'general' ? (realUsers().length + 1) + ' участников' : (r.online ? '<i></i>в сети' : 'был(а) недавно'))}</div></div>
    <div class="chat-tools">
      <button class="icon-btn" data-act="chat-call" aria-label="Позвонить">${ic('phone')}</button>
      <button class="icon-btn" data-act="chat-video" aria-label="Видеозвонок">${ic('camvg')}</button>
      <button class="icon-btn" data-act="chat-info" aria-label="Информация">${ic('dots')}</button>
    </div>
  </div>`;
}
function messageHTML(m) {
  const mine = m.from === S.me?.id;
  const time = fmtTime(m.ts);
  const read = S.reads[keyFor(S.active)] >= m.ts;
  const reply = m.replyTo ? `<div class="reply">${esc(m.replyTo.name)}: ${esc(m.replyTo.text || 'вложение')}</div>` : '';
  let body = '';
  if (m.file) {
    const isImg = (m.file.mime || '').startsWith('image/');
    const isAudio = (m.file.mime || '').startsWith('audio/');
    const imgData = isImg ? fileDataUrl(m.file.data, 'image') : '';
    const audioData = isAudio ? fileDataUrl(m.file.data, 'audio') : '';
    if (imgData) body += `<img class="attach" src="${imgData}" alt="" data-act="photo-open" data-src="${imgData}">`;
    if (audioData) body += `<audio controls src="${audioData}"></audio>`;
    if (!imgData && !audioData) body += `<div class="file-line">${ic('file')}<div>${esc(m.file.name)}<small>${esc(m.file.mime || 'файл')}</small></div></div>`;
  }
  if (m.text) body += esc(m.text);
  const reactions = Object.entries(m.reactions || {}).filter(([, v]) => v.length).map(([e, v]) => `<span class="reaction" data-act="react" data-id="${esc(m.id)}" data-emoji="${esc(e)}">${esc(e)} ${v.length}</span>`).join('');
  return `<div class="msgrow ${mine ? 'out' : 'in'} ${m.tempId ? 'pending' : ''}" data-mid="${esc(m.id)}">
    <div class="msg">${!mine && S.active === 'general' ? `<div class="who" style="color:${esc(m.fromColor || '#6aa6f5')}">${esc(m.fromName)}</div>` : ''}${reply}${body}
      <div class="msg-time">${time}${mine ? `<span class="tick">${read ? '✓✓' : '✓'}</span>` : ''}</div>
      ${reactions ? `<div class="reactions">${reactions}</div>` : ''}
    </div>
    <button class="msg-more" data-act="msg-more" data-id="${esc(m.id)}" aria-label="Действия">${ic('dots')}</button>
  </div>`;
}
function renderMessagesOnly() {
  const body = $('#chat-body');
  if (!body) return;
  const list = msgsFor(S.active);
  const rows = [];
  let lastDay = '';
  list.forEach(m => {
    const d = fmtDay(m.ts);
    if (d !== lastDay) { rows.push(`<div class="day">${d}</div>`); lastDay = d; }
    rows.push(messageHTML(m));
  });
  const typingOn = Object.values(S.typing).some(t => t.on && Date.now() - t.at < 5000 &&
    (S.active === 'general' ? t.to === 'general' : t.from === S.active));
  if (!list.length) rows.push(`<div class="system">Сообщений пока нет. Напишите первым.</div>`);
  if (typingOn) rows.push(`<div class="typing-row"><i></i><i></i><i></i></div>`);
  body.innerHTML = rows.join('');
  injectIcons(body);
  const head = $('.chat-sub');
  if (head) {
    if (typingOn) { head.textContent = 'печатает…'; head.classList.add('typing'); }
    else { head.classList.remove('typing'); }
  }
  updateReplyBar();
}
function updateReplyBar() {
  const bar = $('#reply-bar');
  if (!bar) return;
  const r = S.reply[S.active];
  bar.classList.toggle('hidden', !r);
  if (r) bar.innerHTML = `<div class="attach-preview" style="margin:0 0 8px"><div style="flex:1">Ответ: <b>${esc(r.name)}</b> — ${esc(r.text || 'вложение')}</div><button class="icon-btn sm" data-act="reply-clear">${ic('close')}</button></div>`;
}
function viewMessages() {
  return `<div class="msgr glass ${S.chatOpen ? 'chat-open' : ''}">
    <aside class="dialogs">
      <div class="dialogs-head"><span class="t">Сообщения</span>
        <button class="icon-btn" data-act="new-dialog" aria-label="Новый диалог">${ic('plus')}</button></div>
      ${dialogList()}
    </aside>
    <section class="chat" aria-live="polite">
      ${renderChatHead()}
      <div class="chat-body" id="chat-body">${msgsFor(S.active).map(messageHTML).join('') || '<div class="system">Сообщений пока нет</div>'}</div>
      <div class="chat-form" id="chat-form">
        <div id="reply-bar" class="hidden"></div>
        <button class="icon-btn" data-act="chat-attach" aria-label="Прикрепить">${ic('plus')}</button>
        <input class="input" id="chat-input" placeholder="Написать сообщение..." aria-label="Сообщение" autocomplete="off">
        <button class="icon-btn" data-act="chat-mic" id="mic-btn" aria-label="Голосовое">${ic('mic')}</button>
        <button class="btn primary" data-act="send-msg" aria-label="Отправить">${ic('send')}</button>
      </div>
      ${S.connecting && S.connectingTo ? connectOverlay(S.connectingTo) : ''}
    </section>
  </div>`;
}
function connectOverlay(id) {
  const r = id === 'general' ? { name: 'Общий чат', i: '#', c: '#2f6b63' } : ((S.users || []).find(x => x.id === id) || { name: 'Собеседник', initials: '?', color: '#3d7dd6' });
  const i = r.initials || r.i || '?';
  return `<div class="connect" id="connect">
    <div class="connect-panel">
      <div class="pair">
        <div class="av-slot"><span class="ring"></span><span class="ring r2"></span><div class="ava big" style="--a:${r.color}">${esc(i)}</div></div>
        <div class="link-dots"><i></i><i></i><i></i></div>
        <div class="av-slot me"><span class="ring"></span><span class="ring r2"></span><div class="ava big" style="--a:${S.me?.color || '#3d7dd6'}">${esc(S.me?.initials || '?')}</div></div>
      </div>
      <div class="connect-name">${esc(r.name)}</div>
      <div class="connect-sub">Соединение…</div>
      <div class="connect-bar"><span></span></div>
      <button class="connect-cancel" data-act="cancel-connect">Отмена</button>
    </div>
  </div>`;
}
function scrollChat() { const b = $('#chat-body'); if (b) b.scrollTop = b.scrollHeight; }

function openDialog(id) {
  if (S.connecting) return;
  const targetId = id === 'general' ? 'general' : id;
  S.connectingTo = targetId;
  S.connecting = true;
  S.chatOpen = true;
  S.active = targetId;
  render();
  clearTimeout(S.connectTimer);
  S.connectTimer = setTimeout(() => {
    const wasActive = S.active;
    S.connecting = false;
    S.connectingTo = null;
    if (S.active === wasActive) {
      S.unread[wasActive === 'general' ? 'general' : wasActive] = 0;
      wsSend({ type: 'read', to: S.active, upTo: Date.now() });
      render();
      scrollChat();
    }
  }, 3000);
}
function closeChat() {
  clearTimeout(S.connectTimer);
  S.connecting = false; S.connectingTo = null; S.chatOpen = false;
  render();
}
function sendMessage(text, file, kind) {
  const clean = String(text || '').slice(0, 4000);
  if (!clean && !file) return;
  const reply = S.reply[S.active] || null;
  const tempId = 't' + uid();
  const to = S.active;
  const key = keyFor(to);
  if (!S.messages[key]) S.messages[key] = [];
  S.messages[key].push({
    id: tempId, tempId, from: S.me.id, fromName: S.me.name, fromInitials: S.me.initials, fromColor: S.me.color,
    to, text: clean, kind: kind || 'text', file: file || null, replyTo: reply, reactions: {}, ts: Date.now()
  });
  S.reply[to] = null;
  if (!wsSend({ type: 'msg', to, text: clean, kind: kind || 'text', file: file || null, replyTo: reply, tempId })) {
    toast('Нет соединения — сообщение не отправлено');
    S.messages[key] = S.messages[key].filter(m => m.tempId !== tempId);
  }
  renderMessagesOnly();
  scrollChat();
  const inp = $('#chat-input'); if (inp) inp.value = '';
}
function sendTyping(on) {
  wsSend({ type: 'typing', to: S.active, isTyping: !!on });
  clearTimeout(S.typingTimer);
  if (on) S.typingTimer = setTimeout(() => wsSend({ type: 'typing', to: S.active, isTyping: false }), 2200);
}

/* friends */
function allFriends() {
  const real = realUsers().map(u => ({ id: u.id, n: u.name, i: u.initials, c: u.color, s: u.online ? 'в сети' : 'не в сети', on: u.online, real: true }));
  const demo = DEMO_FRIENDS.map(f => ({ ...f, real: false }));
  return [...real, ...demo];
}
function viewFriends() {
  const q = S.query.trim().toLowerCase();
  const list = allFriends().filter(f => !q || f.n.toLowerCase().includes(q));
  return `<div class="stack">
    <div class="card glass" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <h3 class="card-title" style="margin:0">${ic('users')} Друзья · ${list.length}</h3>
      <input class="input" style="max-width:260px;margin-left:auto" placeholder="Поиск друзей" data-act="friends-search">
    </div>
    <div class="grid friends">
      ${list.map(f => `<div class="card glass tile friend-card">
        ${ava(f.i, f.c)}<div class="n">${esc(f.n)}</div><div class="s">${esc(f.s)}</div>
        <div class="s" style="display:flex;align-items:center;gap:6px"><span class="dot ${f.on ? '' : 'off'}"></span>${f.on ? 'в сети' : 'не в сети'}</div>
        <button class="btn sm" style="width:100%" data-act="${f.real ? 'dialog' : 'friend-info'}" data-id="${f.id}">${f.real ? 'Написать' : 'Открыть'}</button>
      </div>`).join('')}
    </div>
  </div>`;
}
/* communities */
function viewCommunities() {
  return `<div class="stack">
    <div class="card glass"><h3 class="card-title" style="margin:0">${ic('globe')} Сообщества</h3></div>
    <div class="grid communities">
      ${S.communities.map(c => `<div class="card glass tile community-card" data-act="community-open" data-id="${c.id}">
        <div class="community-cover" style="--g1:${c.g1};--g2:${c.g2}"></div>
        <div class="community-body"><div class="community-name">${esc(c.n)}</div><div class="community-sub">${esc(c.s)}</div>
          <button class="btn sm ${c.joined ? '' : 'primary'}" style="width:100%" data-act="join" data-id="${c.id}">${c.joined ? ic('check') + ' Вы подписаны' : 'Подписаться'}</button>
        </div></div>`).join('')}
    </div>
  </div>`;
}
/* photos */
function viewPhotos() {
  const up = S.uploaded.photos || [];
  return `<div class="stack">
    <div class="card glass row-between"><h3 class="card-title" style="margin:0">${ic('photo')} Фотографии · ${96 + up.length}</h3>
      <button class="btn sm" data-act="photo-upload">${ic('plus')} Загрузить</button></div>
    <div class="grid photos">
      ${up.map(src => `<div class="photo-tile" data-act="photo-open" data-src="${src}"><img src="${src}" alt=""></div>`).join('')}
      ${PHOTOS.map((g, i) => `<div class="photo-tile" data-act="photo-open" data-grad="${g}|${PHOTOS[(i + 4) % PHOTOS.length]}" style="--g1:${g};--g2:${PHOTOS[(i + 4) % PHOTOS.length]}"></div>`).join('')}
    </div>
  </div>`;
}
/* music */
function viewMusic() {
  return `<div class="stack">
    <div class="card glass"><h3 class="card-title" style="margin:0">${ic('music')} Музыка · ${TRACKS.length} треков</h3></div>
    <div class="card glass" style="padding:7px">
      ${TRACKS.map((t, i) => `<div class="track ${S.playingTrack === i ? 'playing' : ''}" data-act="play" data-i="${i}">
        <div class="track-cover" style="--g1:${t.g1};--g2:${t.g2}">${ic(S.playingTrack === i ? 'pause' : 'play')}</div>
        <div><div class="track-name">${esc(t.n)}</div><div class="track-artist">${esc(t.a)}</div></div>
        <div class="track-dur">${t.d}</div></div>`).join('')}
    </div>
  </div>`;
}
/* video */
function viewVideo() {
  return `<div class="stack">
    <div class="card glass row-between"><h3 class="card-title" style="margin:0">${ic('video')} Видео</h3>
      <button class="btn sm" data-act="video-open" data-i="0">${ic('play')} Смотреть</button></div>
    <div class="grid communities">
      ${VIDEOS.map((v, i) => `<div class="card glass tile video-card" data-act="video-open" data-i="${i}">
        <div class="video-thumb" style="--g1:${v.g1};--g2:${v.g2}"><span class="video-play">${ic('play')}</span></div>
        <div class="video-body"><div class="video-name">${esc(v.n)}</div><div class="video-sub">${esc(v.s)}</div></div></div>`).join('')}
    </div>
  </div>`;
}
/* games */
function viewGames() {
  return `<div class="stack">
    <div class="card glass"><h3 class="card-title">${ic('game')} Игры</h3>
      <div class="simple-row" data-act="game-open"><div class="simple-ic">${ic('game')}</div><div><div class="simple-t">21</div><div class="simple-s">Блэкджек · виртуальные очки</div></div><span class="simple-val">Играть</span></div>
      <div class="simple-row" data-act="game-open"><div class="simple-ic">${ic('clock')}</div><div><div class="simple-t">Реакция</div><div class="simple-s">Проверьте внимание</div></div><span class="simple-val">Играть</span></div>
    </div>
  </div>`;
}
/* bookmarks */
function viewBookmarks() {
  const list = S.bookmarks.map(id => S.posts.find(p => p.id === id)).filter(Boolean);
  return `<div class="stack">
    <div class="card glass"><h3 class="card-title" style="margin:0">${ic('bookmark')} Закладки · ${list.length}</h3>
      ${list.length ? list.map(p => `<div class="simple-row" data-act="bookmark-open" data-id="${p.id}">
        <div class="simple-ic">${ic('bookmark')}</div>
        <div style="min-width:0"><div class="simple-t">${esc(p.text.slice(0, 64))}${p.text.length > 64 ? '…' : ''}</div><div class="simple-s">${esc(p.author)}</div></div>
        <span class="simple-val" data-act="bookmark-remove" data-id="${p.id}">Убрать</span>
      </div>`).join('') : `<div class="simple-s">Пока пусто. Нажмите «Сохранить» под любым постом.</div>`}
    </div>
  </div>`;
}
/* files */
function viewFiles() {
  return `<div class="stack">
    <div class="card glass row-between"><h3 class="card-title" style="margin:0">${ic('file')} Файлы</h3>
      <button class="btn sm" data-act="file-upload">${ic('plus')} Добавить</button></div>
    <div class="card glass">
      ${S.files.map(f => `<div class="simple-row" data-act="file-open" data-id="${f.id}">
        <div class="simple-ic">${ic('file')}</div>
        <div><div class="simple-t">${esc(f.n)}</div><div class="simple-s">${esc(f.s)}</div></div>
        <span class="simple-val">${ic('download')}</span></div>`).join('')}
    </div>
  </div>`;
}
/* settings */
function viewSettings() {
  const sw = (k, t, s) => `<div class="row"><div class="row-body"><div class="row-title">${t}</div><div class="row-sub">${s}</div></div>
    <div class="switch ${S.settings[k] ? 'on' : ''}" data-act="setting-toggle" data-k="${k}" role="switch" aria-checked="${S.settings[k]}"></div></div>`;
  return `<div class="stack">
    <div class="card glass">
      <h3 class="card-title">${ic('gear')} Оформление</h3>
      <div class="row"><div class="row-body"><div class="row-title">Тема</div><div class="row-sub">Тёмная или светлая</div></div>
        <button class="btn sm" data-act="theme">${S.theme === 'dark' ? 'Тёмная' : 'Светлая'}</button></div>
      <div class="row"><div class="row-body"><div class="row-title">Акцентный цвет</div><div class="row-sub">Кнопки и активные элементы</div></div>
        <div class="swatches">${COLORS.map(c => `<div class="swatch ${c === S.accent ? 'sel' : ''}" style="background:${c}" data-act="accent" data-c="${c}"></div>`).join('')}</div></div>
      <div class="row"><div class="row-body"><div class="row-title">Плотность</div><div class="row-sub">Компактные отступы</div></div>
        <div class="switch ${S.settings.compact ? 'on' : ''}" data-act="setting-toggle" data-k="compact"></div></div>
      <div class="row"><div class="row-body"><div class="row-title">Размытие стекла</div><div class="row-sub">${S.settings.blur ?? 34} px</div></div>
        <input class="range" type="range" min="0" max="50" value="${S.settings.blur ?? 34}" data-act="blur"></div>
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('msg')} Уведомления</h3>
      ${sw('notify', 'Уведомления', 'Новые сообщения и реакции')}
      ${sw('sound', 'Звук', 'Короткий сигнал при сообщении')}
      ${sw('autoplay', 'Автовоспроизведение', 'Видео и музыка')}
      ${sw('motion', 'Анимации', 'Плавные переходы')}
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('globe')} Сервер</h3>
      <div class="field"><label>Адрес сервера</label><input class="input" id="server-input" value="${esc(S.server)}"></div>
      <div class="row-between"><div class="row-sub">Статус: <b style="color:${S.connected ? '#7fbf95' : '#c08a8a'}">${S.connected ? 'подключено' : 'нет связи'}</b></div>
        <div style="display:flex;gap:7px"><button class="btn sm" data-act="apply-server">Сохранить</button><button class="btn sm primary" data-act="reconnect">Переподключить</button></div></div>
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('file')} Аккаунт</h3>
      <div class="row"><div class="row-body"><div class="row-title">${esc(S.me?.name || 'Гость')}</div><div class="row-sub">${esc((S.me?.id || '').slice(0, 12))}</div></div>
        <button class="btn sm" data-act="profile-edit">Изменить</button></div>
      <div class="row"><div class="row-body"><div class="row-title">Локальные данные</div><div class="row-sub">Посты, закладки, настройки</div></div>
        <button class="btn sm danger" data-act="clear-data">Очистить</button></div>
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('globe')} Приложение</h3>
      <div class="row"><div class="row-body"><div class="row-title">Android</div><div class="row-sub">Установочный файл APK</div></div>
        <a class="btn sm" href="/ali-pro.apk" download>Скачать</a></div>
      <div class="row"><div class="row-body"><div class="row-title">iPhone</div><div class="row-sub">Safari → «Поделиться» → «На экран Домой»</div></div></div>
    </div>
  </div>`;
}
const VIEWS = {
  feed: viewFeed, profile: viewProfile, messages: viewMessages, friends: viewFriends,
  communities: viewCommunities, photos: viewPhotos, music: viewMusic, video: viewVideo,
  games: viewGames, bookmarks: viewBookmarks, files: viewFiles, settings: viewSettings,
  more: viewMore
};

/* right column */
function renderRight() {
  if (!$('#right')) return;
  const online = realUsers().filter(u => u.online);
  $('#right').innerHTML = `
    <div class="card glass">
      <h3 class="card-title">${ic('camera')} Истории</h3>
      <div class="stories">${STORIES().map((s, i) => `<div class="story" style="--g1:${s.g1};--g2:${s.g2}" data-act="story-open" data-i="${i}">${ava(s.i, s.c)}<span>${esc(s.n)}</span></div>`).join('')}</div>
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('users')} В сети · ${online.length}</h3>
      ${online.length ? online.map(u => `<div class="friend-row" data-act="dialog" data-id="${u.id}">${ava(u.initials, u.color, 'sm')}<div><div class="friend-name">${esc(u.name)}</div><div class="friend-sub">онлайн</div></div><span class="dot"></span></div>`).join('') : `<div class="friend-sub">Позовите друга по ссылке — он появится здесь.</div>`}
    </div>
    <div class="card glass">
      <h3 class="card-title">${ic('globe')} Рекомендации</h3>
      ${S.communities.slice(0, 3).map(c => `<div class="friend-row" data-act="community-open" data-id="${c.id}"><div class="ava sm" style="--a:${c.g1}">${esc(c.n[0])}</div><div style="min-width:0"><div class="friend-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.n)}</div><div class="friend-sub">${esc(c.s)}</div></div><span class="btn sm" style="margin-left:auto">→</span></div>`).join('')}
    </div>`;
  injectIcons($('#right'));
}

/* ================= MODALS / FEATURES ================= */
let modalStack = [];
function openModal(html, onMount, opts = {}) {
  closeModal(true);
  const root = $('#modal-root');
  root.innerHTML = `<div class="overlay" data-overlay><div class="sheet glass" role="dialog" aria-modal="true">${html}</div></div>`;
  modalStack.push(opts);
  const overlay = $('[data-overlay]', root);
  overlay.addEventListener('click', e => { if (e.target === overlay && opts.closable !== false) closeModal(); });
  injectIcons(root);
  if (onMount) onMount($('.sheet', root));
  return root;
}
function closeModal(silent) {
  clearTimeout(S.storyTimer);
  clearInterval(S.incomingRing);
  $('#modal-root').innerHTML = '';
  if (!silent) modalStack.pop();
}
window.addEventListener('error', (e) => {
  console.error('app error', e.message);
  toast('Ошибка: ' + e.message);
});
function openViewer(src, gradient, label, list, index) {
  const root = $('#modal-root');
  const items = list && list.length ? list : [{ src, gradient, label }];
  let i = Math.max(0, index || 0);
  const renderViewer = () => {
    const it = items[i];
    const content = it.src ? `<img src="${it.src}" alt="">` : `<div style="width:min(80vw,520px);aspect-ratio:1;border-radius:18px;background:linear-gradient(135deg,${(it.gradient || '#2c4f7c|#3a5a86').split('|')[0]},${(it.gradient || '#2c4f7c|#3a5a86').split('|')[1]});display:grid;place-items:center;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,.85)">${esc(it.label || '')}</div>`;
    root.innerHTML = `<div class="viewer">${content}
      <button class="icon-btn close" data-act="viewer-close">${ic('close')}</button>
      ${items.length > 1 ? `<button class="icon-btn navbtn prev" data-act="viewer-prev">${ic('left')}</button><button class="icon-btn navbtn next" data-act="viewer-next">${ic('right')}</button>` : ''}
      <div style="position:absolute;bottom:calc(16px + env(safe-area-inset-bottom));font-size:12px;color:rgba(255,255,255,.65)">${i + 1} / ${items.length}</div>
    </div>`;
    injectIcons(root);
    root.dataset.viewer = JSON.stringify({ i, items });
  };
  renderViewer();
  S.viewerNav = (d) => { i = (i + d + items.length) % items.length; renderViewer(); };
}
function openPhoto(act, el) {
  const all = $$('[data-act="photo-open"]').map(x => ({ src: x.dataset.src || '', gradient: x.dataset.grad || '', label: x.dataset.label || '' }));
  const src = el.dataset.src, grad = el.dataset.grad, label = el.dataset.label;
  const idx = all.findIndex(x => (src && x.src === src) || (grad && x.gradient === grad));
  openViewer(src, grad, label, all, idx >= 0 ? idx : 0);
}

function openProfileEdit() {
  const p = S.profile;
  openModal(`<h3>Редактировать профиль</h3><p class="sub">Имя и цвет видны в чате.</p>
    <div class="field"><label>Имя</label><input class="input" id="pe-name" maxlength="24" value="${esc(S.me?.name || '')}"></div>
    <div class="field"><label>Статус</label><input class="input" id="pe-status" maxlength="60" value="${esc(p.status)}"></div>
    <div class="field"><label>Город</label><input class="input" id="pe-city" maxlength="40" value="${esc(p.city)}"></div>
    <div class="field"><label>Сайт</label><input class="input" id="pe-site" maxlength="60" value="${esc(p.site)}"></div>
    <div class="field"><label>Цвет</label><div class="colors" id="pe-colors">${COLORS.map(c => `<div class="swatch ${c === (S.me?.color) ? 'sel' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div></div>
    <div class="actions"><button class="btn" data-act="close-modal">Отмена</button><button class="btn primary" data-act="save-profile">Сохранить</button></div>`,
    (root) => {
      $('#pe-colors', root).addEventListener('click', e => { const c = e.target.closest('[data-color]'); if (!c) return; $$('.swatch', root).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); });
    });
}
function saveProfile() {
  const name = ($('#pe-name')?.value || '').trim();
  if (name.length < 2) { toast('Слишком короткое имя'); return; }
  S.profile = { ...S.profile, status: $('#pe-status').value.trim(), city: $('#pe-city').value.trim(), site: $('#pe-site').value.trim() };
  const color = $('#pe-colors .sel')?.dataset.color || S.me.color;
  S.me = { ...S.me, name, initials: initialsOf(name), color };
  save('ali.me', S.me); save('ali.profile', S.profile);
  wsSend({ type: 'profile', name, initials: S.me.initials, color });
  closeModal(); renderAll(); toast('Профиль обновлён');
}
function profileMenu() {
  openModal(`<h3>Аккаунт</h3><p class="sub">${esc(S.me?.name || '')}</p>
    <div class="simple-row" data-act="go" data-view="profile">${ic('user')}<div><div class="simple-t">Моя страница</div><div class="simple-s">Профиль и записи</div></div></div>
    <div class="simple-row" data-act="go" data-view="settings">${ic('gear')}<div><div class="simple-t">Настройки</div><div class="simple-s">Тема, сервер, звук</div></div></div>
    <div class="simple-row" data-act="logout">${ic('logout')}<div><div class="simple-t">Выйти</div><div class="simple-s">Сменить имя и цвет</div></div></div>
    <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button></div>`);
}
function openNotifications() {
  const list = S.notifications;
  openModal(`<h3>Уведомления</h3><p class="sub">${list.length ? 'Последние события' : 'Пока ничего нового'}</p>
    ${list.map(n => `<div class="notif ${n.read ? '' : 'unread'}" data-act="notif-open" data-dialog="${esc(n.dialog || '')}" data-id="${n.id}">
      <div class="ava sm" style="--a:#3d7dd6">${ic('bell')}</div>
      <div class="nf-body"><div class="nf-t">${esc(n.text)}</div><div class="nf-s">${fmtTime(n.at)}</div></div>
    </div>`).join('')}
    <div class="actions"><button class="btn" data-act="notif-clear">Очистить</button><button class="btn primary" data-act="close-modal">Готово</button></div>`);
}
function openMsgActions(id) {
  const m = msgsFor(S.active).find(x => x.id === id);
  if (!m) return;
  const mine = m.from === S.me?.id;
  openModal(`<h3>Сообщение</h3>
    <div class="msg-actions">
      <div class="msg-action" data-act="msg-reply" data-id="${esc(id)}">${ic('reply')}Ответить</div>
      <div class="msg-action" data-act="msg-react" data-id="${esc(id)}" data-emoji="👍">👍 Реакция</div>
      <div class="msg-action" data-act="msg-copy" data-id="${esc(id)}">${ic('copy')}Копировать</div>
      <div class="msg-action" data-act="msg-save" data-id="${esc(id)}">${ic('bookmark')}В закладки</div>
      ${mine ? `<div class="msg-action" data-act="msg-delete" data-id="${esc(id)}">${ic('trash')}Удалить</div>` : ''}
    </div>
    <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button></div>`);
}
function msgTextById(id) {
  const m = msgsFor(S.active).find(x => x.id === id);
  if (!m) return '';
  return m.text || (m.file ? m.file.name : '');
}
function openChatInfo() {
  const r = recipient();
  openModal(`<div style="text-align:center;margin-bottom:14px">${ava(r.i, r.c, 'lg')}
    <h3 style="margin-top:10px">${esc(r.name)}</h3><p class="sub">${S.active === 'general' ? 'Общий чат со всеми участниками' : (r.online ? 'в сети' : 'был(а) недавно')}</p></div>
    <div class="simple-row" data-act="chat-call">${ic('phone')}<div><div class="simple-t">Позвонить</div><div class="simple-s">Аудиозвонок через WebRTC</div></div></div>
    <div class="row"><div class="row-body"><div class="row-title">Уведомления</div><div class="row-sub">Показывать сообщения</div></div><div class="switch ${S.settings.notify ? 'on' : ''}" data-act="setting-toggle" data-k="notify"></div></div>
    <div class="row"><div class="row-body"><div class="row-title">Очистить переписку</div><div class="row-sub">Только на этом устройстве</div></div><button class="btn sm danger" data-act="clear-chat">Очистить</button></div>
    <div class="actions"><button class="btn primary" data-act="close-modal">Готово</button></div>`);
}
function openCall(video) {
  const r = recipient();
  let muted = false, speaker = true, seconds = 0, connected = false;
  openModal(`<div class="call">
    ${ava(r.i, r.c, 'big')}
    <div class="name">${esc(r.name)}</div>
    <div class="status" id="call-status">${video ? 'Видеозвонок…' : 'Вызов…'}</div>
    <div class="timer" id="call-timer">00:00</div>
    <div class="ctrls">
      <div class="cbtn" data-act="call-mute">${ic('mic')}</div>
      <div class="cbtn on" data-act="call-speaker">${ic('volume')}</div>
      <div class="cbtn end" data-act="call-end">${ic('phone')}</div>
    </div>
    <div class="sub" style="margin-top:12px">Демо: звук и видео не передаются</div>
  </div>`, (root) => {
    const status = $('#call-status', root), timer = $('#call-timer', root);
    setTimeout(() => { connected = true; if (status) status.textContent = 'Соединено'; }, 1600);
    clearInterval(S.callTimer);
    S.callTimer = setInterval(() => {
      if (!document.body.contains(timer)) { clearInterval(S.callTimer); return; }
      if (connected) { seconds++; timer.textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0'); }
    }, 1000);
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'call-mute') { muted = !muted; b.classList.toggle('on', muted); }
      if (b.dataset.act === 'call-speaker') { speaker = !speaker; b.classList.toggle('on', speaker); }
      if (b.dataset.act === 'call-end') { clearInterval(S.callTimer); closeModal(); toast('Звонок завершён'); }
    });
  });
}
function openVideo(i = 0) {
  const v = VIDEOS[i] || VIDEOS[0];
  openModal(`<div class="player">
    <div class="screen"><canvas id="vcanvas"></canvas></div>
    <div class="controls"><button class="icon-btn" data-act="video-toggle" id="vplay">${ic('pause')}</button>
      <div class="bar" data-act="video-seek" id="vbar"><b id="vfill"></b></div><span class="muted" style="font-size:11px" id="vtime">0:00 / 0:45</span></div>
  </div>`, (root) => {
    const cv = $('#vcanvas', root), ctx = cv.getContext('2d');
    let t = 0, playing = true, raf = 0;
    const draw = () => {
      const w = cv.width = cv.clientWidth * 2, h = cv.height = cv.clientHeight * 2;
      const hue = v.hue || 210;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, `hsl(${hue},35%,18%)`); g.addColorStop(1, `hsl(${hue + 40},30%,8%)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let k = 0; k < 26; k++) {
        const x = (Math.sin(t * 0.5 + k) * 0.5 + 0.5) * w;
        const y = (Math.cos(t * 0.35 + k * 1.7) * 0.5 + 0.5) * h;
        const r = 20 + 60 * (0.5 + 0.5 * Math.sin(t + k));
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue + k * 4},55%,60%,0.05)`; ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.font = `600 ${Math.round(w / 26)}px -apple-system,Segoe UI,sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(v.n, w / 2, h / 2);
      ctx.font = `400 ${Math.round(w / 46)}px -apple-system,Segoe UI,sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.fillText(v.s, w / 2, h / 2 + w / 26);
    };
    const loop = () => {
      if (!document.body.contains(cv)) return;
      if (playing) t += 0.016;
      draw();
      const pct = Math.min(1, t / 45);
      const fill = $('#vfill'); if (fill) fill.style.width = (pct * 100) + '%';
      const vt = $('#vtime'); if (vt) vt.textContent = '0:' + String(Math.floor(t)).padStart(2, '0') + ' / 0:45';
      raf = requestAnimationFrame(loop);
    };
    loop();
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'video-toggle') { playing = !playing; $('#vplay', root).outerHTML = `<button class="icon-btn" data-act="video-toggle" id="vplay">${playing ? ic('pause') : ic('play')}</button>`; injectIcons(root); }
      if (b.dataset.act === 'video-seek') { const r = b.getBoundingClientRect(); t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 45; }
    });
    root._stop = () => cancelAnimationFrame(raf);
  });
}
function openGame() {
  const deck = () => { const suits = ['♠','♥','♦','♣'], ranks = [2,3,4,5,6,7,8,9,10,10,10,10,11]; const d = []; ranks.forEach(r => suits.forEach(s => d.push({ r, s }))); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  const total = (h) => h.reduce((a, c) => a + c.r, 0);
  const renderGame = () => {
    const g = S.game;
    const pT = total(g.player), dT = total(g.dealer);
    const cardHTML = (c, hidden) => hidden ? `<div class="cardc back">?</div>` : `<div class="cardc ${c.s === '♥' || c.s === '♦' ? 'red' : ''}">${c.r}${c.s}</div>`;
    return `<div class="game">
      <div class="row-between"><h3 style="margin:0">21</h3><span class="muted" style="font-size:12px">Очки: ${g.points}</span></div>
      <div class="board"><div><div class="score">Дилер: ${g.over ? dT : total(g.dealer.filter((_, i) => i === 0))}</div><div class="hand">${g.dealer.map((c, i) => cardHTML(c, !g.over && i > 0)).join('')}</div></div>
        <div><div class="score">Вы: ${pT}</div><div class="hand">${g.player.map(c => cardHTML(c)).join('')}</div></div></div>
      <div class="muted" style="font-size:12px;min-height:18px;margin-bottom:10px">${g.msg || 'Возьмите карту или остановитесь'}</div>
      <div class="controls">
        <button class="btn primary" data-act="game-hit" ${g.over ? 'disabled' : ''}>Взять</button>
        <button class="btn" data-act="game-stand" ${g.over ? 'disabled' : ''}>Хватит</button>
        <button class="btn" data-act="game-new">Новая партия</button>
        <button class="btn ghost" data-act="close-modal">Закрыть</button>
      </div>
    </div>`;
  };
  if (!S.game) S.game = { deck: deck(), player: [], dealer: [], over: false, points: 0, msg: '' };
  const refresh = () => { $('#modal-root .sheet').innerHTML = renderGame(); injectIcons($('#modal-root')); };
  const g = S.game;
  if (!g.player.length) { g.player.push(g.deck.pop(), g.deck.pop()); g.dealer.push(g.deck.pop(), g.deck.pop()); }
  openModal(renderGame(), null, { closable: true });
  S.gameRefresh = refresh;
}
function gameAction(kind) {
  const g = S.game; if (!g) return;
  if (kind === 'hit' && !g.over) { g.player.push(g.deck.pop()); if (total(g.player) > 21) { g.over = true; g.msg = 'Перебор. Дилер выиграл.'; g.points = Math.max(0, g.points - 10); } }
  if (kind === 'stand' && !g.over) {
    g.over = true;
    while (total(g.dealer) < 17) g.dealer.push(g.deck.pop());
    const p = total(g.player), d = total(g.dealer);
    if (d > 21 || p > d) { g.msg = 'Вы выиграли!'; g.points += 20; }
    else if (p === d) { g.msg = 'Ничья.'; }
    else { g.msg = 'Дилер выиграл.'; g.points = Math.max(0, g.points - 10); }
  }
  if (kind === 'new') { S.game = { deck: deck(), player: [], dealer: [], over: false, points: g.points, msg: '' }; S.game.player.push(S.game.deck.pop(), S.game.deck.pop()); S.game.dealer.push(S.game.deck.pop(), S.game.deck.pop()); }
  S.gameRefresh && S.gameRefresh();
}
function total(h) { return h.reduce((a, c) => a + c.r, 0); }
function openStory(i) {
  const list = STORIES();
  let idx = i;
  const show = () => {
    const s = list[idx];
    $('#modal-root').innerHTML = `<div class="viewer" style="background:rgba(2,3,6,.96)">
      <div class="storybars">${list.map((_, k) => `<i class="${k < idx ? 'done' : k === idx ? 'active' : ''}"><b></b></i>`).join('')}</div>
      <div class="story-view">${s.mine ? `<div style="text-align:center;padding:24px"><div style="margin-bottom:12px">${ava(s.i, s.c, 'lg')}</div><div style="font-size:14px;margin-bottom:14px">Добавьте историю</div><button class="btn primary" data-act="story-add">Загрузить фото</button></div>` : (s.src ? `<img src="${s.src}" alt="">` : `<div style="text-align:center"><div style="margin-bottom:10px">${ava(s.i, s.c, 'lg')}</div><div style="font-size:13px;color:rgba(255,255,255,.7)">${esc(s.n)}</div></div>`)}<div class="cap">${esc(s.caption)}</div></div>
      <button class="icon-btn close" data-act="viewer-close">${ic('close')}</button>
      <button class="icon-btn navbtn prev" data-act="story-prev">${ic('left')}</button>
      <button class="icon-btn navbtn next" data-act="story-next">${ic('right')}</button>
    </div>`;
    injectIcons($('#modal-root'));
    clearTimeout(S.storyTimer);
    S.storyTimer = setTimeout(() => { if (idx < list.length - 1) { idx++; show(); } }, 5000);
  };
  show();
  S.storyNav = (d) => { idx = (idx + d + list.length) % list.length; show(); };
}
function openCommunity(id) {
  const c = S.communities.find(x => x.id === id); if (!c) return;
  openModal(`<div style="height:90px;border-radius:12px;margin-bottom:12px;background:linear-gradient(135deg,${c.g1},${c.g2})"></div>
    <h3>${esc(c.n)}</h3><p class="sub">${esc(c.s)}</p><p class="muted" style="font-size:13px">${esc(c.about)}</p>
    <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button>
      <button class="btn ${c.joined ? '' : 'primary'}" data-act="join" data-id="${c.id}">${c.joined ? 'Отписаться' : 'Подписаться'}</button></div>`);
}
function openPost(id) {
  const p = S.posts.find(x => x.id === id); if (!p) return;
  openModal(postCard(p, true), (root) => {
    const comments = $('.comments', root); if (comments) comments.hidden = false;
  });
}
function openFile(id) {
  const f = S.files.find(x => x.id === id); if (!f) return;
  const blob = new Blob([`ALI PRO demo file: ${f.n}\n${f.s}\nGenerated ${new Date().toLocaleString('ru-RU')}`], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.n.replace(/\.[^.]+$/, '') + '.txt';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Файл скачан');
}
function openAttachPicker() {
  const input = $('#file-input');
  input.accept = '';
  input.onchange = () => {
    const f = input.files && input.files[0]; if (!f) return;
    if (f.size > 1600000) { toast('Файл больше 1,6 МБ'); input.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { sendMessage('', { name: f.name, mime: f.type, data: reader.result }, 'file'); input.value = ''; };
    reader.readAsDataURL(f);
  };
  input.click();
}
function openPhotoUpload() {
  const input = $('#photo-input');
  input.onchange = () => {
    const f = input.files && input.files[0]; if (!f) return;
    if (f.size > 1500000) { toast('Фото больше 1,5 МБ'); input.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { S.uploaded.photos.unshift(reader.result); save('ali.uploaded', S.uploaded); render(); toast('Фото добавлено'); input.value = ''; };
    reader.readAsDataURL(f);
  };
  input.click();
}
/* music */
function playTrack(i) {
  if (S.playingTrack === i) { stopMusic(); return; }
  stopMusic();
  S.playingTrack = i;
  const notes = TRACKS[i].notes;
  let k = 0;
  const ctx = S.audioCtx || (S.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
  const tick = () => {
    const f = notes[k % notes.length];
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = k % 2 ? 'triangle' : 'sine'; o.frequency.value = f;
    g.gain.value = 0.03;
    o.connect(g); g.connect(ctx.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55); o.stop(ctx.currentTime + 0.6);
    k++;
  };
  tick();
  S.musicTimer = setInterval(tick, 520);
  render();
}
function stopMusic() { clearInterval(S.musicTimer); S.musicTimer = null; S.playingTrack = -1; }
/* recording */
async function toggleRecord() {
  if (S.recorder && S.recorder.state === 'recording') {
    S.recorder.stop();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      if (blob.size > 1500000) {
        const b = $('#mic-btn'); if (b) b.classList.remove('on');
        S.recorder = null;
        toast('Запись слишком длинная');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => sendMessage('', { name: 'voice.webm', mime: 'audio/webm', data: reader.result }, 'file');
      reader.readAsDataURL(blob);
      const btn = $('#mic-btn'); if (btn) btn.classList.remove('on');
      toast('Голосовое отправлено');
    };
    rec.start();
    S.recorder = rec;
    toast('Идёт запись… нажмите микрофон ещё раз');
  } catch (e) {
    toast('Микрофон недоступен');
  }
}

/* ---------- feed actions ---------- */
function findPost(id) { return S.posts.find(p => p.id === id); }
function persistPosts() { save('ali.posts', S.posts); save('ali.bookmarks', S.bookmarks); save('ali.hidden', S.hiddenPosts); }
function toggleLike(id) {
  const p = findPost(id); if (!p) return;
  p.liked = !p.liked; p.likes += p.liked ? 1 : -1;
  persistPosts(); render();
  if (p.liked) toast('Вам нравится');
}
function toggleComments(id) {
  const card = $(`.post[data-post="${id}"]`);
  if (!card) return;
  const box = $('.comments', card);
  if (box) { box.hidden = !box.hidden; if (!box.hidden) $('[data-comment-input]', box)?.focus(); }
}
function sendComment(id) {
  const p = findPost(id); if (!p) return;
  const input = $(`.post[data-post="${id}"] [data-comment-input]`);
  const t = (input?.value || '').trim(); if (!t) return;
  p.comments.push({ n: S.me.name, i: S.me.initials, c: S.me.color, t });
  persistPosts(); render();
  toast('Комментарий добавлен');
}
function repost(id) {
  const p = findPost(id); if (!p) return;
  S.posts.unshift({ ...p, id: 'r' + uid(), author: S.me.name, initials: S.me.initials, color: S.me.color, time: 'только что', likes: 0, reposts: 0, views: '1', liked: false, comments: [], verified: false });
  persistPosts(); render(); toast('Вы поделились записью');
}
function postMenu(id) {
  const p = findPost(id); if (!p) return;
  const saved = S.bookmarks.includes(id);
  openModal(`<h3>Действия с записью</h3>
    <div class="simple-row" data-act="bookmark-post" data-id="${id}">${ic('bookmark')}<div><div class="simple-t">${saved ? 'Убрать из закладок' : 'Сохранить в закладки'}</div><div class="simple-s">Доступно в разделе «Закладки»</div></div></div>
    <div class="simple-row" data-act="copy-post" data-id="${id}">${ic('copy')}<div><div class="simple-t">Скопировать текст</div><div class="simple-s">В буфер обмена</div></div></div>
    <div class="simple-row" data-act="hide-post" data-id="${id}">${ic('eye')}<div><div class="simple-t">Скрыть запись</div><div class="simple-s">Только на этом устройстве</div></div></div>
    <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button></div>`);
}
function toggleBookmark(id) {
  const i = S.bookmarks.indexOf(id);
  if (i >= 0) S.bookmarks.splice(i, 1); else S.bookmarks.push(id);
  persistPosts(); render();
  toast(i >= 0 ? 'Удалено из закладок' : 'Сохранено в закладки');
}
function copyPost(id) {
  const p = findPost(id); if (!p) return;
  copyText(p.author + ': ' + p.text);
}
function publishPost() {
  const ta = $('#composer'); const text = (ta?.value || '').trim();
  if (!text && !S.composerFile) { toast('Напишите что-нибудь'); return; }
  const post = { id: 'p' + uid(), author: S.me.name, initials: S.me.initials, color: S.me.color, time: 'только что', text, likes: 0, reposts: 0, views: '0', liked: false, saved: false, comments: [] };
  if (S.composerFile?.img) post.img = S.composerFile.img;
  else if (text) post.media = ['#2c4f7c', '#3a5a86', 'ALI PRO'];
  S.posts.unshift(post); S.composerFile = null;
  persistPosts(); render(); toast('Опубликовано');
}
function composerAttach(accept) {
  const input = $('#file-input'); input.accept = accept || '*/*';
  input.onchange = () => {
    const f = input.files && input.files[0]; if (!f) return;
    if (f.size > 1500000) { toast('Файл больше 1,5 МБ'); input.value = ''; return; }
    if ((f.type || '').startsWith('image/')) {
      const rd = new FileReader();
      rd.onload = () => { S.composerFile = { name: f.name, img: rd.result }; const box = $('#attach-preview'); if (box) box.innerHTML = `<div class="attach-preview"><img src="${rd.result}" alt=""><div style="flex:1">${esc(f.name)}</div><button class="icon-btn sm" data-act="clear-attach">${ic('close')}</button></div>`; injectIcons($('#attach-preview')); };
      rd.readAsDataURL(f);
    } else {
      S.composerFile = { name: f.name };
      const box = $('#attach-preview'); if (box) box.innerHTML = `<div class="attach-preview">${ic('file')}<div style="flex:1">${esc(f.name)}</div><button class="icon-btn sm" data-act="clear-attach">${ic('close')}</button></div>`;
      injectIcons($('#attach-preview'));
    }
    input.value = '';
  };
  input.click();
}
function counterModal(k) {
  const map = {
    friends: ['Друзья', 'Люди, с которыми вы общаетесь'],
    followers: ['Подписчики', 'Те, кто следит за вашими записями'],
    photos: ['Фотографии', 'Ваши изображения'],
    posts: ['Записи', 'Ваши публикации']
  };
  const [t, s] = map[k] || ['Статистика', ''];
  openModal(`<h3>${t}</h3><p class="sub">${s}</p><p class="muted" style="font-size:13px">В прототипе это демонстрационные значения. Реальные данные подключаются вместе с сервером профилей.</p><div class="actions"><button class="btn primary" data-act="close-modal">Понятно</button></div>`);
}

/* ---------- new dialog ---------- */
function newDialogModal() {
  const u = realUsers();
  openModal(`<h3>Новый диалог</h3><p class="sub">Онлайн-участники</p>
    ${u.length ? u.map(x => `<div class="simple-row" data-act="dialog" data-id="${x.id}">${ava(x.initials, x.color, 'sm')}<div><div class="simple-t">${esc(x.name)}</div><div class="simple-s">${x.online ? 'в сети' : 'офлайн'}</div></div><span class="simple-val">${x.online ? '→' : ''}</span></div>`).join('') : `<div class="muted" style="font-size:13px">Никого нет. Скопируйте ссылку и отправьте другу.</div>`}
    <div class="row" style="border:0;padding-top:14px"><div class="row-body"><div class="row-title">Ссылка для друга</div><div class="row-sub">${esc(inviteLink())}</div></div><button class="btn sm" data-act="copy-invite">Копировать</button></div>
    <div class="actions"><button class="btn primary" data-act="close-modal">Готово</button></div>`);
}

/* ---------- search ---------- */
function doSearch(q) {
  const box = $('#search-results');
  if (!q.trim()) { box.classList.remove('open'); return; }
  const s = q.trim().toLowerCase();
  const items = [];
  S.posts.forEach(p => { if ((p.author + ' ' + p.text).toLowerCase().includes(s)) items.push({ k: 'Пост', t: p.author + ' — ' + p.text.slice(0, 46), act: 'bookmark-open', id: p.id }); });
  allFriends().forEach(f => { if (f.n.toLowerCase().includes(s)) items.push({ k: 'Друг', t: f.n, act: f.real ? 'dialog' : 'friend-info', id: f.id }); });
  S.communities.forEach(c => { if (c.n.toLowerCase().includes(s)) items.push({ k: 'Сообщество', t: c.n, act: 'community-open', id: c.id }); });
  NAV.forEach(n => { if (n.t.toLowerCase().includes(s)) items.push({ k: 'Раздел', t: n.t, act: 'go', view: n.id }); });
  box.innerHTML = items.length ? items.slice(0, 12).map(i => `<div class="sr-item" data-act="${i.act}" data-id="${i.id || ''}" data-view="${i.view || ''}">${esc(i.t)}<span class="k">${i.k}</span></div>`).join('') : `<div class="sr-item">Ничего не найдено</div>`;
  box.classList.add('open');
}

/* ================= EVENTS ================= */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) {
    if (!e.target.closest('.search')) $('#search-results')?.classList.remove('open');
    return;
  }
  const act = el.dataset.act;
  const id = el.dataset.id;

  switch (act) {
    case 'login': doLogin(); break;
    case 'go':
      S.view = el.dataset.view; S.query = ''; const si = $('#search'); if (si) si.value = '';
      $('#search-results')?.classList.remove('open');
      if (S.view !== 'messages') { S.chatOpen = false; S.connecting = false; }
      render(); break;
    case 'theme':
      S.theme = S.theme === 'dark' ? 'light' : 'dark'; save('ali.theme', S.theme); renderAll(); break;
    case 'accent':
      S.accent = el.dataset.c; save('ali.accent', S.accent); renderAll(); break;
    case 'logout':
      try { endCall(true); } catch {}
      closeModal(true);
      try { S.ws && S.ws.close(); } catch {}
      S.me = null; save('ali.me', null);
      S.messages = {}; S.users = []; S.reads = {}; S.typing = {}; S.unread = {};
      S.notifications = []; S.reply = {}; S.pending = {}; S.iceBuffer = {};
      S.chatOpen = false; S.connecting = false; S.active = 'general'; S.connected = false;
      renderAll(); ensureMe(); break;
    case 'profile-menu': profileMenu(); break;
    case 'notifications': openNotifications(); break;
    case 'notif-clear':
      S.notifications = []; updateBadges(); closeModal(); break;
    case 'notif-open': {
      const n = S.notifications.find(x => x.id === id);
      if (n) n.read = true;
      const target = el.dataset.dialog;
      closeModal();
      if (target) { S.view = 'messages'; S.chatOpen = true; S.active = target; render(); setTimeout(() => openDialog(target), 30); }
      updateBadges(); break;
    }
    case 'search-pick':
      $('#search-results')?.classList.remove('open');
      break;
    case 'like': toggleLike(id); break;
    case 'toggle-comments': case 'comments-focus': toggleComments(id); break;
    case 'send-comment': sendComment(id); break;
    case 'repost': repost(id); break;
    case 'post-menu': postMenu(id); break;
    case 'bookmark-post': toggleBookmark(id); closeModal(true); break;
    case 'copy-post': copyPost(id); closeModal(true); break;
    case 'hide-post':
      S.hiddenPosts.push(id); persistPosts(); closeModal(true); render(); toast('Запись скрыта'); break;
    case 'link-open': {
      const url = el.dataset.url || '';
      openModal(`<h3>Ссылка</h3><p class="sub">${esc(url)}</p><p class="muted" style="font-size:13px">Внешние ссылки в прототипе открываются в новой вкладке.</p>
        <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button><button class="btn primary" data-act="link-go" data-url="${esc(url)}">Открыть</button></div>`);
      break;
    }
    case 'link-go': {
      const url = 'https://' + String(el.dataset.url || '').replace('https://', '').replace('http://', '');
      closeModal(true);
      window.open(url, '_blank', 'noopener');
      break;
    }
    case 'publish': publishPost(); break;
    case 'composer-attach': composerAttach(el.dataset.accept); break;
    case 'clear-attach': S.composerFile = null; $('#attach-preview').innerHTML = ''; break;
    case 'profile-edit': openProfileEdit(); break;
    case 'save-profile': saveProfile(); break;
    case 'counter': counterModal(el.dataset.k); break;
    case 'cover-edit': {
      const input = $('#photo-input');
      input.onchange = () => {
        const f = input.files && input.files[0]; if (!f) return;
        const rd = new FileReader();
        rd.onload = () => { S.profile.cover = rd.result; save('ali.profile', S.profile); render(); toast('Обложка обновлена'); input.value = ''; };
        rd.readAsDataURL(f);
      };
      input.click(); break;
    }

    case 'dialog':
      if (id === 'general' || realUsers().some(u => u.id === id)) {
        closeModal(true);
        S.view = 'messages';
        openDialog(id);
      } else {
        toast('Это демо-профиль. Пригласите друга по ссылке.');
      }
      break;
    case 'chat-back': closeChat(); break;
    case 'cancel-connect':
      clearTimeout(S.connectTimer); S.connecting = false; S.connectingTo = null; S.chatOpen = false; render(); break;
    case 'send-msg': sendMessage($('#chat-input')?.value || ''); break;
    case 'chat-attach': openAttachPicker(); break;
    case 'chat-mic': toggleRecord(); break;
    case 'chat-call': openCall(false); break;
    case 'chat-video': openCall(true); break;
    case 'chat-info': openChatInfo(); break;
    case 'new-dialog': newDialogModal(); break;
    case 'copy-invite':
      copyText(inviteLink());
      break;
    case 'msg-more': openMsgActions(id); break;
    case 'react': {
      const emoji = el.dataset.emoji || '👍';
      wsSend({ type: 'react', key: keyFor(S.active), id, emoji });
      break;
    }
    case 'msg-reply': {
      const m = msgsFor(S.active).find(x => x.id === id);
      if (m) S.reply[S.active] = { name: m.fromName, text: m.text || (m.file ? m.file.name : '') };
      closeModal(true); renderMessagesOnly(); $('#chat-input')?.focus(); break;
    }
    case 'reply-clear': S.reply[S.active] = null; renderMessagesOnly(); break;
    case 'msg-react': wsSend({ type: 'react', key: keyFor(S.active), id, emoji: el.dataset.emoji || '👍' }); closeModal(); break;
    case 'msg-copy': copyText(msgTextById(id)); closeModal(); break;
    case 'msg-save': toast('Сообщение сохранено в закладки'); closeModal(); break;
    case 'msg-delete': wsSend({ type: 'delete', key: keyFor(S.active), id }); closeModal(); break;
    case 'clear-chat': {
      const ck = keyFor(S.active);
      S.cleared[ck] = Date.now();
      save('ali.cleared', S.cleared);
      S.messages[ck] = [];
      closeModal(true); renderMessagesOnly(); toast('Переписка очищена'); break;
    }

    case 'friend-info': {
      const f = DEMO_FRIENDS.find(x => x.id === id) || realUsers().find(x => x.id === id);
      if (!f) break;
      openModal(`<div style="text-align:center">${ava(f.i || f.initials, f.c || f.color, 'lg')}
        <h3 style="margin-top:10px">${esc(f.n || f.name)}</h3><p class="sub">${esc(f.s || (f.online ? 'в сети' : 'офлайн'))}</p></div>
        <div class="actions"><button class="btn" data-act="close-modal">Закрыть</button>
          ${(f.real) ? `<button class="btn primary" data-act="dialog" data-id="${f.id}">Написать</button>` : `<button class="btn primary" data-act="close-modal">Понятно</button>`}</div>`);
      break;
    }
    case 'community-open': openCommunity(id); break;
    case 'join': {
      const c = S.communities.find(x => x.id === id);
      if (c) { c.joined = !c.joined; save('ali.communities', S.communities); toast(c.joined ? 'Вы подписались' : 'Вы отписались'); }
      if ($('#modal-root').innerHTML) closeModal(true);
      render(); break;
    }
    case 'photo-open': openPhoto(act, el); break;
    case 'photo-upload': openPhotoUpload(); break;
    case 'viewer-close': closeModal(true); break;
    case 'viewer-next': S.viewerNav && S.viewerNav(1); break;
    case 'viewer-prev': S.viewerNav && S.viewerNav(-1); break;
    case 'story-open': openStory(Number(el.dataset.i) || 0); break;
    case 'story-add': {
      const input = $('#photo-input');
      input.onchange = () => {
        const f = input.files && input.files[0]; if (!f) return;
        const rd = new FileReader();
        rd.onload = () => { S.uploaded.stories.push({ id: 'us' + uid(), src: rd.result, caption: 'Моя история', at: Date.now() }); save('ali.uploaded', S.uploaded); closeModal(true); toast('История добавлена'); input.value = ''; };
        rd.readAsDataURL(f);
      };
      input.click(); break;
    }
    case 'story-next': S.storyNav && S.storyNav(1); break;
    case 'story-prev': S.storyNav && S.storyNav(-1); break;

    case 'play': playTrack(Number(el.dataset.i)); break;
    case 'video-open': openVideo(Number(el.dataset.i) || 0); break;
    case 'game-open': S.game = null; openGame(); break;
    case 'game-hit': gameAction('hit'); break;
    case 'game-stand': gameAction('stand'); break;
    case 'game-new': gameAction('new'); break;
    case 'bookmark-open': openPost(id); break;
    case 'bookmark-remove': toggleBookmark(id); break;
    case 'file-open': openFile(id); break;
    case 'file-upload': {
      const input = $('#file-input'); input.accept = '*/*';
      input.onchange = () => {
        const f = input.files && input.files[0]; if (!f) return;
        S.files.unshift({ id: 'fl' + uid(), n: f.name, s: Math.round(f.size / 1024) + ' КБ · ' + (f.type || 'файл') });
        save('ali.files', S.files); render(); toast('Файл добавлен'); input.value = '';
      };
      input.click(); break;
    }

    case 'setting-toggle': {
      const k = el.dataset.k;
      S.settings[k] = !S.settings[k];
      save('ali.settings', S.settings);
      renderAll();
      if (k === 'sound' && S.settings.sound) beep(700, 0.08, 0.05);
      break;
    }
    case 'apply-server': {
      const v = ($('#server-input')?.value || '').trim();
      S.server = v; save('ali.server', v); connect(); toast('Сервер сохранён'); render(); break;
    }
    case 'reconnect': connect(); toast('Переподключение…'); break;
    case 'clear-data':
      ['ali.posts', 'ali.bookmarks', 'ali.hidden', 'ali.uploaded', 'ali.settings', 'ali.profile', 'ali.theme', 'ali.accent', 'ali.files', 'ali.communities', 'ali.cleared'].forEach(k => {
        delete MEM[k];
        try { localStorage.removeItem(k); } catch (e) {}
      });
      toast('Локальные данные очищены'); setTimeout(() => location.reload(), 700); break;

    case 'close-modal': closeModal(true); break;
  }
});

/* ranges & inputs */
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'search') { doSearch(t.value); }
  if (t.dataset && t.dataset.act === 'friends-search') { S.query = t.value; const v = $('#view'); if (v) { v.innerHTML = viewFriends(); injectIcons(v); } }
  if (t.dataset && t.dataset.act === 'blur') {
    S.settings.blur = Number(t.value); save('ali.settings', S.settings);
    document.documentElement.style.setProperty('--blur', S.settings.blur + 'px');
    const sub = t.closest('.row')?.querySelector('.row-sub'); if (sub) sub.textContent = S.settings.blur + ' px';
  }
  if (t.id === 'chat-input') sendTyping(!!t.value.trim());
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target.id === 'composer') { e.preventDefault(); publishPost(); }
  if (e.key === 'Enter' && e.target.id === 'chat-input') { e.preventDefault(); sendMessage(e.target.value); }
  if (e.key === 'Enter' && e.target.matches('[data-comment-input]')) { e.preventDefault(); const card = e.target.closest('[data-post]'); if (card) sendComment(card.dataset.post); }
  if (e.key === 'Escape') {
    if ($('#modal-root').innerHTML) closeModal(true);
    else $('#search-results')?.classList.remove('open');
  }
  if (e.key === 'ArrowRight' && $('.viewer') && S.viewerNav) S.viewerNav(1);
  if (e.key === 'ArrowLeft' && $('.viewer') && S.viewerNav) S.viewerNav(-1);
});

/* typing decay */
setInterval(() => {
  let changed = false;
  for (const k of Object.keys(S.typing)) if (Date.now() - S.typing[k].at > 5000) { delete S.typing[k]; changed = true; }
  if (changed && S.view === 'messages') renderMessagesOnly();
}, 2000);

/* init */
function init() {
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.style.setProperty('--accent', S.accent);
  document.documentElement.style.setProperty('--accent-hi', S.accent);
  document.body.classList.toggle('compact', !!S.settings.compact);
  document.documentElement.style.setProperty('--blur', (S.settings.blur ?? 34) + 'px');
  renderAll();
  injectIcons(document);
  if (!S.me) ensureMe(); else connect();
  /* Service worker is unavailable in file:// (APK local mode) — never let it break startup. */
  try {
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  } catch (e) { console.warn('sw', e); }
}
try {
  init();
} catch (err) {
  console.error('init failed', err);
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:28px;background:#06070a;color:#e8eefc;font:14px/1.5 system-ui,sans-serif;white-space:pre-wrap;text-align:center';
  box.textContent = 'ALI PRO не смог запуститься.\n\n' + (err && err.message ? err.message : String(err)) +
    '\n\nОбновите «Android System WebView» и откройте приложение снова.';
  document.body.appendChild(box);
}

/* ================= REAL WEBRTC CALLS ================= */
const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
  { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' }
];
S.call = null;
S.incomingCall = null;

function setCallStatus(text) {
  const el = $('#call-status');
  if (el) el.textContent = text;
}
function callClockStart() {
  if (S.call) S.call.startedAt = Date.now();
  clearInterval(S.callTimer);
  S.callTimer = setInterval(() => {
    const el = $('#call-timer');
    if (!el) { clearInterval(S.callTimer); return; }
    if (!S.call || !S.call.startedAt) return;
    const s = Math.floor((Date.now() - S.call.startedAt) / 1000);
    el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }, 1000);
}
function callMedia(video) {
  const tryGet = (constraints) => navigator.mediaDevices.getUserMedia(constraints);
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(new Error('no media'));
  return tryGet(video ? { audio: true, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } } : { audio: true })
    .catch(() => tryGet({ audio: true }));
}
function callMarkup(video, name, i, c, status) {
  return `<div class="call ${video ? 'call-video' : ''}">
    <div class="call-stage">
      ${video ? `<video id="call-remote" class="call-remote" autoplay playsinline></video>` : `<audio id="call-remote" autoplay></audio>`}
      ${video ? `<video id="call-local" class="call-local" autoplay playsinline muted></video>` : `${ava(i, c, 'big')}`}
    </div>
    <div class="call-info"><div class="name">${esc(name)}</div><div class="status" id="call-status">${esc(status)}</div>
      <div class="timer" id="call-timer">00:00</div></div>
    <div class="ctrls">
      <div class="cbtn" data-act="call-mute" title="Микрофон">${ic('mic')}</div>
      ${video ? `<div class="cbtn on" data-act="call-cam" title="Камера">${ic('camvg')}</div>` : ''}
      <div class="cbtn" data-act="call-speaker" title="Динамик">${ic('volume')}</div>
      <div class="cbtn end" data-act="call-end" title="Завершить">${ic('phone')}</div>
    </div>
  </div>`;
}
function showCallModal(video, name, i, c, status) {
  closeModal(true);
  $('#modal-root').innerHTML = `<div class="overlay"><div class="sheet glass" style="width:min(520px,96vw);padding:10px">${callMarkup(video, name, i, c, status)}</div></div>`;
  injectIcons($('#modal-root'));
}
function showIncomingCall(m) {
  const video = !!m.video;
  const ring = setInterval(() => beep(880, 0.12, 0.05), 1400);
  beep(880, 0.12, 0.05);
  closeModal(true);
  $('#modal-root').innerHTML = `<div class="overlay"><div class="sheet glass" style="width:min(380px,94vw);text-align:center">
    ${ava(m.fromInitials || '?', m.fromColor || '#3d7dd6', 'lg')}
    <h3 style="margin-top:10px">${esc(m.fromName || 'Собеседник')}</h3>
    <p class="sub">${video ? 'Видеозвонок' : 'Аудиозвонок'}…</p>
    <div class="actions" style="justify-content:center">
      <button class="btn danger" data-act="call-decline">Отклонить</button>
      <button class="btn primary" data-act="call-accept">${video ? 'Видео' : 'Ответить'}</button>
    </div></div></div>`;
  injectIcons($('#modal-root'));
  S.incomingRing = ring;
  S.incomingCall = m;
  clearTimeout(S.incomingTimeout);
  S.incomingTimeout = setTimeout(() => {
    if (S.incomingCall === m && !S.call) {
      wsSend({ type: 'call-reject', to: m.from });
      S.incomingCall = null;
      closeModal(true);
      toast('Пропущенный звонок');
    }
  }, 60000);
}
function makePC() {
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  pc.onicecandidate = (e) => {
    if (e.candidate && S.call) wsSend({ type: 'call-ice', to: S.call.peerId, candidate: e.candidate });
  };
  pc.ontrack = (e) => {
    const el = $('#call-remote');
    if (el && e.streams && e.streams[0]) el.srcObject = e.streams[0];
    if (S.call) S.call.remoteStream = e.streams[0];
  };
  pc.onconnectionstatechange = () => {
    if (!S.call || S.call.pc !== pc) return;
    if (pc.connectionState === 'connected') {
      setCallStatus('Соединено');
      if (!S.call.startedAt) callClockStart();
    }
    if (pc.connectionState === 'failed') { toast('Не удалось соединиться'); endCall(true); }
  };
  return pc;
}
function flushCandidates() {
  if (!S.call || !S.call.pc) return;
  const extra = S.iceBuffer[S.call.peerId] || [];
  delete S.iceBuffer[S.call.peerId];
  const list = (S.call.pending || []).concat(extra);
  S.call.pending = [];
  list.forEach(c => S.call.pc.addIceCandidate(c).catch(() => {}));
}
function startCall(video) {
  if (S.active === 'general') { toast('В общем чате звонки недоступны — откройте личный диалог'); return; }
  if (!S.connected) { toast('Нет соединения с сервером'); return; }
  if (S.call && S.call.active) { toast('Вы уже в звонке'); return; }
  const r = recipient();
  S.call = { active: true, isCaller: true, peerId: S.active, video: !!video, pending: [], muted: false, camOn: !!video, startedAt: 0 };
  showCallModal(video, r.name, r.i, r.c, 'Вызов…');
  S.call.ringTimer = setInterval(() => beep(740, 0.15, 0.04), 1800);
  beep(740, 0.15, 0.04);

  callMedia(video).then(stream => {
    if (!S.call || !S.call.active) { stream.getTracks().forEach(t => t.stop()); return; }
    S.call.localStream = stream;
    const localEl = $('#call-local');
    if (localEl) { localEl.srcObject = stream; localEl.play().catch(() => {}); }
    const pc = makePC();
    S.call.pc = pc;
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    pc.createOffer().then(offer => pc.setLocalDescription(offer)).then(() => {
      wsSend({ type: 'call-offer', to: S.call.peerId, sdp: S.call.pc.localDescription, video: !!video });
    }).catch(() => { toast('Не удалось начать звонок'); endCall(true); });
  }).catch(() => {
    toast('Нет доступа к микрофону');
    endCall(true);
  });

  clearTimeout(S.callTimeout);
  S.callTimeout = setTimeout(() => {
    if (S.call && S.call.active && !S.call.startedAt) { toast('Собеседник не ответил'); endCall(true); }
  }, 60000);
}
function acceptCall() {
  const m = S.incomingCall;
  if (!m) return;
  clearInterval(S.incomingRing);
  clearTimeout(S.incomingTimeout);
  S.incomingCall = null;
  const video = !!m.video;
  S.call = { active: true, isCaller: false, peerId: m.from, video, pending: [], muted: false, camOn: video, startedAt: 0 };
  showCallModal(video, m.fromName || 'Собеседник', m.fromInitials || '?', m.fromColor || '#3d7dd6', 'Соединение…');
  callMedia(video).then(stream => {
    if (!S.call || !S.call.active) { stream.getTracks().forEach(t => t.stop()); return; }
    S.call.localStream = stream;
    const localEl = $('#call-local');
    if (localEl) { localEl.srcObject = stream; localEl.play().catch(() => {}); }
    const pc = makePC();
    S.call.pc = pc;
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    return pc.setRemoteDescription(new RTCSessionDescription(m.sdp))
      .then(() => {
        (m.ice || []).forEach(c => pc.addIceCandidate(c).catch(() => {}));
        return pc.createAnswer();
      })
      .then(answer => pc.setLocalDescription(answer))
      .then(() => {
        flushCandidates();
        wsSend({ type: 'call-answer', to: S.call.peerId, sdp: pc.localDescription });
      });
  }).catch(() => {
    toast('Нет доступа к микрофону');
    if (S.call) {
      if (S.call.localStream) S.call.localStream.getTracks().forEach(t => t.stop());
      if (S.call.pc) { try { S.call.pc.close(); } catch {} }
      wsSend({ type: 'call-reject', to: S.call.peerId });
    }
    S.call = null;
    clearInterval(S.callTimer);
    closeModal(true);
  });
}
function declineCall() {
  clearInterval(S.incomingRing);
  clearTimeout(S.incomingTimeout);
  if (S.incomingCall) wsSend({ type: 'call-reject', to: S.incomingCall.from });
  S.incomingCall = null;
  closeModal(true);
}
function endCall(silent) {
  clearInterval(S.callTimer);
  clearInterval(S.call?.ringTimer);
  clearTimeout(S.callTimeout);
  if (S.call) {
    if (!silent) wsSend({ type: 'call-end', to: S.call.peerId });
    if (S.call.localStream) S.call.localStream.getTracks().forEach(t => t.stop());
    if (S.call.pc) { try { S.call.pc.close(); } catch {} }
    delete S.iceBuffer[S.call.peerId];
  }
  S.call = null;
  S.incomingCall = null;
  clearTimeout(S.incomingTimeout);
  closeModal(true);
}
function toggleMute() {
  if (!S.call || !S.call.localStream) return;
  S.call.muted = !S.call.muted;
  S.call.localStream.getAudioTracks().forEach(t => { t.enabled = !S.call.muted; });
  const b = $('[data-act="call-mute"]');
  if (b) { b.classList.toggle('on', S.call.muted); }
  toast(S.call.muted ? 'Микрофон выключен' : 'Микрофон включён');
}
function toggleCam() {
  if (!S.call || !S.call.localStream) return;
  const tracks = S.call.localStream.getVideoTracks();
  if (!tracks.length) { toast('Камера недоступна'); return; }
  S.call.camOn = !S.call.camOn;
  tracks.forEach(t => { t.enabled = S.call.camOn; });
  const b = $('[data-act="call-cam"]');
  if (b) b.classList.toggle('on', S.call.camOn);
}

/* call buttons are handled before the generic switch */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'call-accept') { e.stopPropagation(); acceptCall(); }
  if (act === 'call-decline') { e.stopPropagation(); declineCall(); }
  if (act === 'call-end') { e.stopPropagation(); endCall(); }
  if (act === 'call-mute') { e.stopPropagation(); toggleMute(); }
  if (act === 'call-cam') { e.stopPropagation(); toggleCam(); }
  if (act === 'call-speaker') { e.stopPropagation(); b.classList.toggle('on'); toast('Динамик: ' + (b.classList.contains('on') ? 'вкл' : 'выкл')); }
}, true);

/* override the earlier demo implementation with the real one */
function openCall(video) { startCall(video); }


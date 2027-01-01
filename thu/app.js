{
/* ===== Dữ liệu lưu ===== */
const THU = /\/thu\//.test(location.pathname), PB = document.currentScript?.src.split('v=')[1] || '', KEY = THU ? 'tau-lop-2-thu2' : 'tau-lop-2', $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const uid = () => Math.random().toString(36).slice(2, 8), now = () => Date.now();
const day = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
let S = { dev: uid(), prof: { name: '', nameT: 0, own: {}, learned: {}, reset: 0 }, log: [], wrong: [], run: null, dirty: {}, draft: {}, mute: false, slow: false };
const MAU = structuredClone(S), doc = k => { try { return localStorage.getItem(k); } catch { return null; } }, ghi = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
let hong = null, khoa = false, cuoi = doc(KEY); // hong: dữ liệu không đọc được; khoa: tab khác đang dùng; cuoi: bản đã thấy trong máy
const nap = o => { S = { ...structuredClone(MAU), ...o, prof: { ...MAU.prof, ...o.prof } }; const r = S.run; if (r && !(Array.isArray(r.qs) && r.qs[r.i] && r.qs.every(q => LESSON[q.l]) && (r.k !== 'e' || Array.isArray(r.a)))) S.run = null; };

/* Bản lưu tự động trên máy: 5 ngày học gần nhất, bản trước khi nâng cấp, bản trước khi xoá */
const DP = KEY + '-du-phong';
const dsDP = () => { const a = LuuTru.doc(doc(DP)); return Array.isArray(a) ? a.filter(x => x && typeof x.raw === 'string') : []; };
function chep(ep) { // mỗi ngày một bản, cập nhật sau từng bài; không thay bản có nhiều kết quả hơn
  const a = dsDP(), d = a.at(-1), raw = JSON.stringify({ ...S, run: null }), n = S.log.length; if (!n || d?.raw === raw) return true;
  if (d && !d.ep && !ep && day(d.t) === day(now()) && n >= (d.n || 0)) a.pop(); a.push({ t: now(), n, raw, ...(ep ? { ep: 1 } : {}) });
  while (a.length > 5) a.shift(); while (a.length && !ghi(DP, JSON.stringify(a))) a.shift(); return a.length > 0;
}
const banLuu = () => [...dsDP().map(x => ({ ...x, n: 'Bản lưu tự động' })), ...[['-ban-dau', 'Bản trước khi nâng cấp'], ['-truoc-xoa', 'Bản trước khi xoá kết quả']].map(([k, n]) => ({ ...LuuTru.doc(doc(KEY + k)), n }))].filter(x => x.raw).map(x => ({ ...x, o: LuuTru.doc(x.raw) })).filter(x => LuuTru.hopLe(x.o) && x.o.log.length).sort((a, b) => b.t - a.t);

if (THU && cuoi == null) { const that = doc('tau-lop-2'); if (that != null) { ghi(KEY, that); cuoi = doc(KEY); } } // chỉ đọc dữ liệu thật, không ghi vào đó
{
  const o = cuoi == null ? null : LuuTru.doc(cuoi);
  if (LuuTru.hopLe(o)) { nap(o); if (o.log.length) { if (!doc(KEY + '-ban-dau')) ghi(KEY + '-ban-dau', JSON.stringify({ t: now(), raw: cuoi })); chep(); } }
  else if (cuoi != null) { const k = KEY + '-hong', cu = LuuTru.doc(doc(k)) || []; hong = { raw: cuoi, vot: LuuTru.vot(o), giu: cu.some(x => x.raw === cuoi) || ghi(k, JSON.stringify([...cu, { t: now(), raw: cuoi }])) }; }
  else if (banLuu().length) hong = { raw: null, vot: null, giu: true };
}

/* Mỗi lúc chỉ một tab được ghi. Tab mở sau giữ quyền, tab trước tạm khoá */
const TAB = KEY + '-tab', MA = uid() + uid(), kenh = 'BroadcastChannel' in window ? new BroadcastChannel(KEY) : null;
function nhuong() {
  if (khoa) return; khoa = true;
  const o = LuuTru.doc(doc(KEY)); // kết quả nào chỉ tab này có thì gửi lại trước khi khoá
  if (!hong && LuuTru.hopLe(o)) { const g = LuuTru.gop(o, S), moi = JSON.stringify(g); if (moi !== JSON.stringify(o)) ghi(KEY, moi); }
  stop(); run = game = null; $('#dlg').close();
  const k = $('#khoa'); k.innerHTML = '<div><h2>Chuyến tàu đang mở ở tab khác</h2><p>Tab này tạm khoá để hai bên không ghi đè kết quả của nhau. Các kết quả đã có vẫn được giữ.</p><p>Bé học tiếp ở tab kia, hoặc bấm nút dưới đây để chuyển về tab này.</p><button class="go" id="moKhoa">Học ở tab này</button></div>'; k.hidden = false;
  $('#app').inert = $('#top').inert = $('#bao').inert = true; $('#moKhoa').onclick = () => location.reload(); $('#moKhoa').focus();
}
const store = () => {
  if (khoa || hong) return false;
  const chu = doc(TAB); if (chu && chu !== MA) { nhuong(); return false; } if (!chu) ghi(TAB, MA);
  const may = doc(KEY);
  if (may != null && may !== cuoi) { const o = LuuTru.doc(may); if (LuuTru.hopLe(o)) { const g = LuuTru.gop(S, o); S.prof = g.prof; S.log = g.log; } }
  const moi = JSON.stringify(S), ok = ghi(KEY, moi); if (ok) cuoi = moi;
  bao('day', ok ? '' : '<b>Máy không lưu được kết quả mới.</b> Bộ nhớ đầy hoặc trình duyệt đang ở chế độ riêng tư. Nhờ bố mẹ tải bản sao lưu ngay, trước khi đóng trang.', ['xuat', 'Tải bản sao lưu']);
  return ok;
};
function bao(id, html, nut) {
  const cu = $('#bao-' + id); if (!html) return cu?.remove(); if (cu) return;
  const d = document.createElement('div'); d.id = 'bao-' + id; d.setAttribute('role', 'alert'); d.innerHTML = `<p>${html}</p><button data-a="${nut[0]}" data-v="${id}">${nut[1]}</button>`; $('#bao').append(d);
}
function save(mark) { if (mark) S.dirty[mark] = 1; store(); head(); push(); }
function addLog(e) { e = { id: uid() + uid(), t: now(), d: S.dev, ...e }; S.log.push(e); save(day(e.t)); chep(); return e; }

/* Sao và vé tính lại từ nhật kí nên nhiều máy gộp với nhau không bị sai */
const studied = () => S.log.filter(e => e.k !== 'g');
const laSo = x => typeof x === 'number' && Number.isFinite(x);
const starOf = e => laSo(e.sao) ? e.sao : e.k === 'g' ? Math.min(5, e.c || 0) : e.k === 'w' ? 10 : e.k === 'e' ? e.c * 2 : e.c + (e.c === e.n && e.n >= 10 ? 5 : 0);
const stars = () => Math.max(0, S.log.reduce((a, e) => a + starOf(e), 0) - Object.keys(S.prof.own).reduce((a, k) => a + (PET[k]?.cost || 0), 0));
const VE_SAN = 52; // 2 vé đầu + 50 vé mẹ tặng sẵn (01/01/2027)
const tickets = () => Math.max(0, VE_SAN + S.log.reduce((a, e) => a + (laSo(e.ve) ? e.ve : e.k === 'g' ? -1 : e.k === 'e' ? 2 : 1), 0));
/* Mức thưởng từ Đợt 2. Ghi thẳng vào từng kết quả nên đổi mức sau này không làm đổi sao, vé bé đã có */
const thuong = (k, c, n) => k === 'e' ? { sao: c * 4 + (c / n >= .9 ? 20 : 0), ve: 4 } : { sao: c * 3 + (n >= 8 ? (c === n ? 20 : c / n >= .8 ? 10 : 0) : 0), ve: n < 5 ? 1 : c === n ? 3 : 2 };
const best = id => Math.max(-1, ...S.log.filter(e => e.k === 'p' && e.l === id && e.n >= 5).map(e => e.c / e.n), S.log.some(e => e.k === 'w' && e.l === id) ? 1 : -1);
const lvl = id => { const b = best(id); return b >= 1 ? 3 : b >= .8 ? 2 : b >= .5 ? 1 : 0; };
function mastery(id) { const a = S.log.filter(e => e.by?.[id]).slice(-4); let c = 0, n = 0; a.forEach(e => { c += e.by[id][0]; n += e.by[id][1]; }); return n ? { p: c / n, n } : null; }
const nextLesson = () => {
  const weak = Object.values(LESSON).map(l => [l, mastery(l.id)]).filter(x => x[1] && x[1].n >= 3 && x[1].p < .7).sort((a, b) => a[1].p - b[1].p)[0];
  if (weak) return [weak[0], 'Mình ôn lại bài này cho chắc nhé'];
  const c = Object.keys(SUBJ).map(s => [SUBJ[s].L.find(l => lvl(l.id) < 2), SUBJ[s].L.filter(l => lvl(l.id) >= 2).length / SUBJ[s].L.length]).filter(x => x[0]).sort((a, b) => a[1] - b[1])[0];
  return c ? [c[0], 'Ga tiếp theo của hôm nay'] : [LESSON.t13, 'Bé đã qua hết các ga, ôn lại nhé'];
};

/* ===== Đồng bộ giữa các máy (khi mở từ đường link) ===== */
let col = null, ready = false, pushing = false, again = false, pt;
function mergeProf(r) {
  const p = S.prof; p.reset = Math.max(p.reset || 0, r.reset || 0);
  if ((r.nameT || 0) > (p.nameT || 0)) { p.name = String(r.name || ''); p.nameT = r.nameT; }
  for (const k of ['own', 'learned']) { p[k] = { ...(r[k] || {}), ...p[k] }; for (const i in p[k]) if (p[k][i] < p.reset) delete p[k][i]; }
  S.log = S.log.filter(e => e.t >= p.reset);
}
async function connect() {
  const C = window.claude; if (!C?.use) return;
  try {
    const [db, user] = await Promise.all([C.use('db'), C.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    col = db.collection('data/users/' + id);
    col.onSnapshot(s => {
      let changed = false; const have = new Set(S.log.map(e => e.id));
      s.docs.forEach(d => { const v = d.data(); if (d.id === 'profile') { const b = JSON.stringify(S.prof); mergeProf(v); changed ||= b !== JSON.stringify(S.prof); } });
      s.docs.forEach(d => (d.data().log || []).forEach(e => { if (e?.id && !have.has(e.id) && e.t >= S.prof.reset) { S.log.push(structuredClone(e)); changed = true; } }));
      if (changed) { S.log.sort((a, b) => a.t - b.t); store(); head(); if (!run && !game && VIEWS[view] && !$('#dlg').open && !document.activeElement?.matches('input,textarea')) show(false); }
      if (!s.metadata?.fromCache) { ready = true; push(); }
    }, () => {});
  } catch {}
}
function push() { clearTimeout(pt); pt = setTimeout(doPush, 900); }
async function doPush() {
  if (!ready) return; if (pushing) { again = true; return; }
  pushing = true;
  for (const k of Object.keys(S.dirty)) {
    delete S.dirty[k];
    try {
      if (k === 'profile') await col.doc('profile').set(JSON.parse(JSON.stringify(S.prof)));
      else await col.doc(`d${k}-${S.dev}`).set({ log: JSON.parse(JSON.stringify(S.log.filter(e => e.d === S.dev && day(e.t) === k))) });
    } catch { S.dirty[k] = 1; }
  }
  store(); pushing = false; if (again) { again = false; push(); }
}

/* ===== Âm thanh và giọng đọc ===== */
let ac, tts = null, voices = [];
const loadV = () => { voices = window.speechSynthesis?.getVoices() || []; HAS_VOICE = !!tts || voices.some(v => /^en/i.test(v.lang)); };
loadV(); window.speechSynthesis?.addEventListener?.('voiceschanged', loadV);
window.claude?.use?.('tts').then(t => { tts = t; loadV(); }).catch(() => {});
function speak(text, lang) {
  text = String(text).replace(/<[^>]+>/g, ' ').replace(/…/g, ' chấm chấm ').replace(/□/g, ' ô trống ');
  if (lang === 'vi') text = text.replace(/×/g, ' nhân ').replace(/ : /g, ' chia ').replace(/−/g, ' trừ ').replace(/\+/g, ' cộng ').replace(/=/g, ' bằng ').replace(/>/g, ' lớn hơn ').replace(/</g, ' bé hơn ').replace(/\?/g, ' ?');
  const v = voices.find(v => v.lang.toLowerCase().startsWith(lang) && /US|GB|VN/i.test(v.lang)) || voices.find(v => v.lang.toLowerCase().startsWith(lang));
  if (v) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .85; speechSynthesis.speak(u); }
  else if (tts) tts.speak(text, { rate: .85, language: lang }).catch(() => toast('Máy chưa đọc được lúc này, bé thử lại nhé.'));
  else toast('Máy này chưa có giọng đọc.');
}
const canVi = () => !!tts || voices.some(v => /^vi/i.test(v.lang));
function beep(ns) {
  if (S.mute) return;
  try { ac ||= new AudioContext(); ac.resume(); ns.forEach(([f, t, d]) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); }); } catch {}
}
const sfx = { gap: () => beep([[190, 0, .07]]), hop: () => beep([[420, 0, .08], [620, .06, .12]]), tom: () => beep([[300, 0, .07], [210, .05, .12]]), pop: () => beep([[900, 0, .05], [1200, .05, .1]]), nitro: () => beep([[523, 0, .1], [659, .08, .1], [784, .16, .1], [1047, .24, .3]]), ok: () => beep([[660, 0, .15], [880, .1, .25]]), no: () => beep([[260, 0, .25]]), win: () => beep([[523, 0, .2], [659, .15, .2], [784, .3, .2], [1047, .45, .5]]), toot: () => beep([[392, 0, .5], [494, 0, .5]]) };
let tt; const toast = m => { $('#toast').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('#toast').textContent = '', 3200); };

/* ===== Các con vật trên tàu ===== */
const PET = {
  nghe: { t: 'Nghé lái tàu', c: '#6b7686', e: 'horn', m: '#b9c1cc', cost: 0 }, meo: { t: 'Mèo', c: '#f2a541', e: 'point', m: '#fff', cost: 20 }, tho: { t: 'Thỏ', c: '#f1e9ee', e: 'long', m: '#fff', cost: 30 },
  ech: { t: 'Ếch', c: '#6abf4b', e: 'frog', m: '#c9ecb0', cost: 40 }, gau: { t: 'Gấu', c: '#9a6238', e: 'round', m: '#e6c49d', cost: 55 }, heo: { t: 'Heo', c: '#f7a8b8', e: 'flop', m: '#f0839a', cost: 70 },
  truc: { t: 'Gấu trúc', c: '#fff', e: 'round', ec: '#222b38', m: '#fff', patch: 1, cost: 90 }, khi: { t: 'Khỉ', c: '#8a5a3a', e: 'side', m: '#f0cda6', cost: 110 }, ho: { t: 'Hổ', c: '#f58a1f', e: 'round', m: '#fff', stripe: 1, cost: 140 },
  voi: { t: 'Voi', c: '#8fa6bf', e: 'big', m: '#8fa6bf', trunk: 1, cost: 170 }, cut: { t: 'Cánh cụt', c: '#26364f', e: 'none', m: '#fff', beak: 1, cost: 200 }, sutu: { t: 'Sư tử', c: '#f4bd4f', e: 'mane', m: '#fff0cf', cost: 250 }
};
const pet = (k, x = 0, y = 0, s = 1) => {
  const p = PET[k], c = p.c, ec = p.ec || c, L = '#10243f';
  const ear = { horn: `<path d="M-30-22Q-62-26-54-56Q-40-38-18-36zM30-22Q62-26 54-56Q40-38 18-36z" fill="#e9dcc0"/><ellipse cx="-42" cy="-6" rx="17" ry="9" fill="${c}"/><ellipse cx="42" cy="-6" rx="17" ry="9" fill="${c}"/>`, point: `<path d="M-36-10L-34-50L-8-32zM36-10L34-50L8-32z" fill="${c}"/><path d="M-30-22L-29-40L-16-31zM30-22L29-40L16-31z" fill="#f7c9c0"/>`, long: `<ellipse cx="-15" cy="-48" rx="10" ry="27" fill="${c}"/><ellipse cx="15" cy="-48" rx="10" ry="27" fill="${c}"/><ellipse cx="-15" cy="-46" rx="5" ry="19" fill="#f7b5c2"/><ellipse cx="15" cy="-46" rx="5" ry="19" fill="#f7b5c2"/>`, frog: `<circle cx="-20" cy="-32" r="15" fill="${c}"/><circle cx="20" cy="-32" r="15" fill="${c}"/>`, round: `<circle cx="-29" cy="-30" r="14" fill="${ec}"/><circle cx="29" cy="-30" r="14" fill="${ec}"/>`, flop: `<path d="M-36-16L-40-46L-10-34zM36-16L40-46L10-34z" fill="#f0839a"/>`, side: `<circle cx="-42" cy="-2" r="13" fill="${c}"/><circle cx="42" cy="-2" r="13" fill="${c}"/><circle cx="-42" cy="-2" r="7" fill="${p.m}"/><circle cx="42" cy="-2" r="7" fill="${p.m}"/>`, big: `<ellipse cx="-43" cy="-4" rx="20" ry="28" fill="#7c94ae"/><ellipse cx="43" cy="-4" rx="20" ry="28" fill="#7c94ae"/>`, mane: `<circle r="52" fill="#b5651d"/>`, none: '' }[p.e];
  const ey = p.e === 'frog' ? -32 : -7;
  return `<g transform="translate(${x} ${y}) scale(${s})">${ear}<ellipse rx="40" ry="37" fill="${c}"/>${p.beak ? '<path d="M0-16C-10-36-36-20-30 8S30 40 30 8 10-36 0-16z" fill="#fff"/>' : ''}${p.patch ? '<ellipse cx="-16" cy="-6" rx="11" ry="13" fill="#222b38"/><ellipse cx="16" cy="-6" rx="11" ry="13" fill="#222b38"/>' : ''}${p.stripe ? `<path d="M0-36v14M-12-34l3 11M12-34l-3 11M-39 2h12M39 2h-12" stroke="${L}" stroke-width="4" stroke-linecap="round"/>` : ''}${p.beak ? '' : `<ellipse cy="15" rx="21" ry="15" fill="${p.m}"/>`}<circle cx="-16" cy="${ey}" r="6.500" fill="${p.patch ? '#fff' : L}"/><circle cx="16" cy="${ey}" r="6.500" fill="${p.patch ? '#fff' : L}"/><circle cx="-14" cy="${ey - 2}" r="2.200" fill="${p.patch ? L : '#fff'}"/><circle cx="18" cy="${ey - 2}" r="2.200" fill="${p.patch ? L : '#fff'}"/>${p.trunk ? '<path d="M0 6Q-3 34 14 38" fill="none" stroke="#7c94ae" stroke-width="13" stroke-linecap="round"/>' : p.beak ? '<path d="M-9 4h18L0 16z" fill="#f5a623"/>' : `<ellipse cy="8" rx="6" ry="4" fill="${L}"/><path d="M-9 17Q0 26 9 17" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`}</g>`;
};
const cap = (x, y) => `<path d="M${x - 24} ${y}q24-26 48 0z" fill="#10243f"/><path d="M${x - 27} ${y}h54v6h-54z" fill="#ffd23f"/>`;
const wheel = (x, r) => `<circle cx="${x}" cy="${370 - r}" r="${r}" fill="#10243f"/><circle cx="${x}" cy="${370 - r}" r="${r * .55}" fill="#ffd23f"/><path class="banh" d="M${x - r * .5} ${370 - r}h${r}M${x} ${370 - r * 1.5}v${r}" stroke="#10243f" stroke-width="3"/><circle cx="${x}" cy="${370 - r}" r="${r * .18}" fill="#10243f"/>`;
function scene() {
  const own = Object.keys(S.prof.own).sort((a, b) => S.prof.own[b] - S.prof.own[a]).slice(0, 4);
  const car = (x, c, d, i) => `<path d="M${x} 250h236v88h-236z" fill="${c}"/><path d="M${x} 318h236v20h-236z" fill="${d}"/><path d="M${x - 8} 238h252v14h-252z" fill="#fff"/>${[0, 1].map(j => `<path d="M${x + 22 + j * 104} 262h88v46h-88z" fill="#fff6d6"/>${own[i * 2 + j] ? `<svg x="${x + 22 + j * 104}" y="210" width="88" height="98" viewBox="0 0 88 98">${pet(own[i * 2 + j], 44, 62, .8)}</svg>` : ''}`).join('')}${wheel(x + 50, 22)}${wheel(x + 186, 22)}<path d="M${x + 236} 326h26v8h-26z" fill="#10243f"/>`;
  return `<svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Đoàn tàu do Nghé lái chạy qua cánh đồng">
  <circle cx="1020" cy="80" r="46" fill="light-dark(#ffd23f,#f5eecb)"/><path d="M-100 250Q120 110 330 225T720 190T1060 205T1400 190V420H-100z" fill="var(--hill)" opacity=".55"/><path d="M-100 290Q200 200 500 275T1000 250T1400 270V420H-100z" fill="var(--hill)"/>
  <path d="M-100 340H1400V460H-100z" fill="var(--field)"/><g class="cay-troi">${[0, 1].map(k => [60, 330, 560, 850, 1120].map((x, i) => `<g transform="translate(${x + k * 1400} ${[318, 330, 312, 326, 316][i]}) scale(${[1, .8, 1.15, .9, 1][i]})"><rect x="-6" y="-30" width="12" height="36" fill="#8a5a35"/><circle cy="-58" r="34" fill="var(--hill)"/><circle cx="-24" cy="-42" r="24" fill="var(--hill)"/><circle cx="24" cy="-42" r="24" fill="var(--hill)"/>${i % 2 ? '<circle cx="-12" cy="-58" r="5" fill="#ff6f6f"/><circle cx="14" cy="-48" r="5" fill="#ff6f6f"/><circle cx="4" cy="-74" r="5" fill="#ff6f6f"/>' : ''}</g>`).join('')).join('')}</g><g class="may-troi" fill="#fff" opacity=".9">${[0, 1].map(k => [80, 470, 800, 1130].map((x, i) => `<path transform="translate(${x + k * 1400} ${[70, 130, 50, 150][i]}) scale(${[1.2, .8, 1, .7][i]})" d="M0 24a18 18 0 0 1 8-34 26 26 0 0 1 48-4 20 20 0 0 1 20 38z"/>`).join('')).join('')}</g><g class="chim" fill="none" stroke="#10243f" stroke-width="4" stroke-linecap="round"><path d="M0 0q10-12 20 0q10-12 20 0M60 26q8-10 16 0q8-10 16 0"/></g><path class="ray" d="M-100 388H1400M-100 406H1400" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="26 16"/>
  <g fill="#fff" opacity=".85"><circle class="smoke" cx="806" cy="160" r="22"/><circle class="smoke b" cx="800" cy="150" r="18"/></g>
  <path d="M-100 370H1400" stroke="#6b4a2f" stroke-width="10"/><path class="ray" d="M-100 376H1400" stroke="#6b4a2f" stroke-width="12" stroke-dasharray="14 18"/>
  <g class="tau">${car(78, '#1f6fd6', '#134a94', 1)}${car(340, '#0a7d6b', '#075548', 0)}
  <path d="M602 196h120v142h-120z" fill="#d4401c"/><path d="M590 182h144v16h-144z" fill="#10243f"/><path d="M620 212h84v66h-84z" fill="#fff6d6"/><svg x="612" y="200" width="100" height="78" viewBox="0 0 100 78">${pet('nghe', 50, 48, .85)}${cap(50, 18)}</svg>
  <path d="M722 240h128a49 49 0 010 98h-128z" fill="#e8552f"/><path d="M722 306h172q-10 32-44 32h-128z" fill="#a82f12"/><path d="M786 190h38l-6 50h-26z" fill="#10243f"/><path d="M780 182h50v12h-50z" fill="#ffd23f"/><circle cx="886" cy="280" r="13" fill="#ffd23f"/><path d="M748 240v98M766 240v98" stroke="#ffd23f" stroke-width="5"/><path d="M880 338h32l20 30h-52z" fill="#10243f"/>${wheel(654, 32)}${wheel(764, 24)}${wheel(836, 24)}</g></svg>`;
}
const mini = (c, k) => `<svg viewBox="0 0 88 58" width="88" height="58" aria-hidden="true"><path d="M4 12h38v36H4z" fill="${c}"/><path d="M42 24h32a12 12 0 010 24H42z" fill="${c}"/><path d="M62 10h10v14H62z" fill="#10243f"/><path d="M10 16h26v20H10z" fill="#fff6d6"/>${pet(k, 23, 25, .27)}<circle cx="18" cy="49" r="8" fill="#10243f"/><circle cx="48" cy="50" r="7" fill="#10243f"/><circle cx="68" cy="50" r="7" fill="#10243f"/></svg>`;

/* ===== Màn hình ===== */
let view = 'nha', run = null, game = null, timer = null;
const app = $('#app');
function head() { const st = stars(), e = $('#stars'); if (+e.textContent < st && e.dataset.co) { e.parentNode.classList.remove('nay'); void e.offsetWidth; e.parentNode.classList.add('nay'); } e.dataset.co = 1; e.textContent = st; $('#tickets').textContent = tickets(); $('#snd').innerHTML = `<svg viewBox="0 0 24 24" width="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/>${S.mute ? '<path d="M17 9l5 6M22 9l-5 6"/>' : '<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'}</svg>`; $('#snd').setAttribute('aria-pressed', !S.mute); }
function put(h, top = true) { app.innerHTML = h; if (top) { scrollTo(0, 0); const t = app.querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } }
const pct = x => Math.round(x * 100) + '%';
const starRow = n => '★'.repeat(n) + `<s>${'★'.repeat(3 - n)}</s>`;
const VIEWS = {
  nha() {
    const sai = onLai().length + ChonCau.canOn(KhoCau.kho, lich()).length, [l, why] = nextLesson(), s = SUBJ[l.subj], d = new Set(studied().map(e => day(e.t))), t = new Date(), wk = [...Array(7)].map((_, i) => { const x = new Date(t.getFullYear(), t.getMonth(), t.getDate() - (t.getDay() + 6) % 7 + i); return [['Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'CN'][i], d.has(day(x)), day(x) === day(t)]; });
    put(`<section class="hero">${scene()}<div class="say"><h1>${S.prof.name ? 'Chào ' + esc(S.prof.name) + '!' : 'Chào bé!'}</h1><p>${why}: <b>${l.t}</b> (${s.t})</p><button class="go" data-a="lesson" data-v="${l.id}">Lên tàu học bài</button></div></section>
    <div class="wrap">${S.run ? `<div class="box"><h2>Bé đang làm dở ${S.run.k === 'e' ? 'bài thi' : 'bài luyện tập'}</h2><div class="row"><button class="go" data-a="resume">Làm tiếp</button><button data-a="drop">Bỏ bài này</button></div></div>` : ''}
    <nav class="subs" aria-label="Môn học">${Object.entries(SUBJ).map(([k, s]) => { const n = s.L.filter(l => lvl(l.id) >= 2).length; return `<a class="sub ${s.c}" href="#${k}"><i class="chu" aria-hidden="true">${{ toan: '1+2', 'tieng-viet': 'aăâ', 'tieng-anh': 'ABC' }[k]}</i><svg class="ban-thu" viewBox="-62 -78 124 100" aria-hidden="true">${pet({ toan: 'meo', 'tieng-viet': 'tho', 'tieng-anh': 'truc' }[k])}</svg><h2>${s.t}</h2><div><div class="bar"><i style="width:${n / s.L.length * 100}%"></i></div><span>Đã qua ${n} trên ${s.L.length} ga</span></div></a>`; }).join('')}</nav>
    <div class="duo"><section class="box m1"><svg class="ban-thu" viewBox="-62 -78 124 100" aria-hidden="true">${pet('cut')}</svg><h2>Phòng thi</h2><p>Thi thử có tính giờ, chấm điểm 10 và chỉ ra chỗ cần ôn.</p><a class="btn go" href="#thi">Vào phòng thi</a></section>
    <section class="box m2"><svg class="ban-thu" viewBox="-62 -78 124 100" aria-hidden="true">${pet('ho')}</svg><h2>Sân chơi</h2><p>Bé có <b>${tickets()} vé</b>. Xong một bài luyện tập được 2 vé, đúng hết được 3 vé. Một bài thi được 4 vé.</p><a class="btn go" href="#tro-choi">Vào chơi</a></section>
    <section class="box m3"><svg class="ban-thu" viewBox="-62 -78 124 100" aria-hidden="true">${pet('voi')}</svg><h2>Hành khách của bé</h2><p>Dùng sao để mời bạn mới lên tàu. Đã có ${Object.keys(S.prof.own).length} trên ${Object.keys(PET).length - 1} bạn.</p><a class="btn" href="#doan-tau">Mời bạn lên tàu</a></section>
    <section class="box m4"><h2>Tuần này bé học</h2><div class="week">${wk.map(w => `<div class="${w[1] ? 'on ' : ''}${w[2] ? 'now' : ''}"><i></i>${w[0]}<span class="sr">${w[1] ? ' đã học' : ' chưa học'}</span></div>`).join('')}</div>${sai ? `<button data-a="redo">Ôn ${Math.min(10, sai)} câu từng làm sai</button>` : ''}</section></div>
    ${studied().length && now() - (S.luu || S.log[0].t) > 7 * 864e5 ? '<section class="box"><h2>Nhờ bố mẹ sao lưu</h2><p>Đã hơn một tuần chưa có bản sao lưu kết quả của bé.</p><button data-a="xuat">Tải bản sao lưu</button></section>' : ''}
    <div class="row"><a class="btn" href="#bao-cao">Góc phụ huynh</a></div></div>`);
  },
  thi() {
    put(`<div class="wrap"><h1>Phòng thi</h1><p>Khi thi, bé làm hết rồi mới biết đúng sai. Bé có thể quay lại sửa câu trước khi nộp bài.</p>${Object.entries(SUBJ).map(([k, s]) => `<section class="sub ${s.c}" style="min-height:0"><h2>${s.t}</h2><div class="row">${EX.map((e, i) => `<button data-a="exam" data-v="${k}" data-n="${i}">${e.t}<br>${e.n} câu, ${Math.round(e.m * (S.slow ? 1.5 : 1))} phút</button>`).join('')}</div></section>`).join('')}<p class="soft">Đề giữa kì 2 lấy bài ở nửa đầu học kì, đề cuối kì 2 lấy bài cả học kì. Mỗi lần thi là một đề mới.</p></div>`);
  },
  'tro-choi'() {
    const t = tickets(), b = (g, v, n) => `<button ${t ? '' : 'disabled'} data-a="play" data-v="${g}" data-n="${v}">${n}${capHtml(g, v)}</button>`;
    put(`<div class="wrap"><h1>Sân chơi</h1><p>${t ? `Bé có ${t} vé. Mỗi lượt chơi dùng 1 vé. Thắng thì lên cấp, trò chơi khó dần.` : 'Bé hết vé rồi. Làm xong một bài luyện tập là có 2 vé mới.'}</p>
    <button class="the-sau" data-a="sauMo"><svg viewBox="0 0 1000 230" preserveAspectRatio="xMinYMax slice" aria-hidden="true"><path d="M-400 0h1400v230h-1400z" fill="#a5e3ff"/><path d="M-400 120Q-100 30 200 110T700 90T1000 120V230H-400z" fill="#93cf78"/><path d="M-400 130h1400v100h-1400z" fill="#45b4e6"/><path d="M-400 110H70Q120 118 124 160L110 230H-400z" fill="#6fbf52"/><path d="M1000 110H560Q520 120 518 160L530 230H1000z" fill="#6fbf52"/><g fill="#c3ccd7" stroke="#8c98a8" stroke-width="5"><ellipse cx="330" cy="158" rx="46" ry="14"/><ellipse cx="450" cy="150" rx="42" ry="13"/></g><g transform="translate(330 150)">${CaSau.nguoi(S.sau?.nv || 'nam')}</g><g class="nhun"><g transform="translate(165 188)">${CaSau.sau}</g></g><path d="M-400 206q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V230H-400z" fill="#2b9fd8"/></svg><span><small class="cap">Trò mới</small><b>Cá sấu lên bờ</b><em>Nhảy qua sông trước khi Cá Sấu bơi tới!</em></span></button><div class="games">
    <section class="game"><svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><path d="M-200 0h700v150h-700z" fill="var(--sky)"/><path d="M-200 84h700v66h-700z" fill="var(--hill)"/><path d="M-200 84h700M-200 140h700" stroke="#6b4a2f" stroke-width="5"/><g transform="translate(150 29)">${mini('#d4401c', 'nghe')}</g><g transform="translate(70 85)">${mini('#0a7d6b', 'ech')}</g></svg><div><h2>Đua tàu</h2><p>Trả lời đúng để tàu chạy về đích trước tàu Ếch.</p>${b('race', 'toan', 'Đua với Toán')}${b('race', 'tieng-anh', 'Đua với Tiếng Anh')}</div></section>
    <section class="game"><svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><path d="M-200 0h700v150h-700z" fill="var(--sky)"/>${[[70, 70, '#d4401c', 'tr'], [150, 54, '#1f6fd6', 'ch'], [230, 76, '#0a7d6b', 's']].map(([x, y, c, t]) => `<path d="M${x} ${y + 34}v60" stroke="${c}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="30" ry="36" fill="${c}"/><ellipse cx="${x - 11}" cy="${y - 14}" rx="6" ry="10" fill="#fff" opacity=".45"/><text x="${x}" y="${y + 9}" text-anchor="middle" fill="#fff" font-size="26" font-weight="700">${t}</text>`).join('')}</svg><div><h2>Bóng bay</h2><p>Chạm đúng quả bóng trước khi nó bay mất. Bé có 3 mạng.</p>${b('pop', 'toan', 'Bóng Toán')}${b('pop', 'tieng-viet', 'Bóng Tiếng Việt')}${b('pop', 'tieng-anh', 'Bóng Tiếng Anh')}</div></section>
    <section class="game"><svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><path d="M-200 0h700v150h-700z" fill="var(--sun)"/>${[0, 1, 2].map(i => `<g transform="rotate(${[-8, 3, 9][i]} ${70 + i * 80} 75)"><rect x="${38 + i * 80}" y="30" width="64" height="88" rx="10" fill="${['#1f6fd6', '#fff', '#fff'][i]}" stroke="#10243f" stroke-width="3"/>${i ? `<text x="${70 + i * 80}" y="84" text-anchor="middle" font-size="24" font-weight="700" fill="#10243f">${['', '5 × 2', '10'][i]}</text>` : ''}</g>`).join('')}</svg><div><h2>Lật thẻ</h2><p>Nhớ vị trí và lật hai thẻ đi với nhau.</p>${b('memo', 'toan', 'Thẻ nhân chia')}${b('memo', 'tieng-anh', 'Thẻ từ tiếng Anh')}</div></section></div></div>`);
  },
  'doan-tau'() {
    const s = stars();
    put(`<section class="hero">${scene()}<div class="say"><h1>Hành khách trên tàu</h1><p>Bé có <b>${s} sao</b>. Mỗi câu đúng khi luyện tập được 3 sao, khi thi được 4 sao.</p></div></section><div class="wrap"><div class="zoo">${Object.entries(PET).map(([k, p]) => { const o = k === 'nghe' || S.prof.own[k]; return `<div class="pet ${o ? '' : 'off'}"><svg viewBox="-62 -78 124 122" aria-hidden="true">${pet(k)}</svg><h3>${p.t}</h3>${o ? `<span>Đã lên tàu</span>` : `<button class="${s >= p.cost ? 'go' : ''}" data-a="buy" data-v="${k}" ${s >= p.cost ? '' : 'disabled'}>Mời: ${p.cost} sao</button>`}</div>`; }).join('')}</div></div>`);
  },
  'bao-cao'() { gateOk ? report() : gate(); }
};
function subject(k) {
  const s = SUBJ[k], toi = s.L.find(l => lvl(l.id) < 2)?.id;
  put(`<div class="wrap narrow" style="--c:var(--${s.c})"><div class="row"><h1>${s.t}</h1><a class="btn push" href="#thi">Thi môn này</a></div><p>Xếp theo sách Kết nối tri thức, học kì 2. Mỗi ga là một bài. Làm đúng từ 8 trên 10 câu là tàu qua ga.</p><ol class="line">${s.L.map((l, i) => `${l.g && l.g !== s.L[i - 1]?.g ? `<li class="grp"><h2>${l.g}</h2></li>` : ''}<li><span class="dot ${lvl(l.id) >= 2 ? 'done' : ''}">${i + 1}</span><button class="stop ${l.id === toi ? 'toi' : ''}" data-a="lesson" data-v="${l.id}">${l.id === toi ? mini('#d4401c', 'nghe') : ''}<span>${l.t}<br><small>${[l.ref, l.vi].filter(Boolean).join('. ')}</small></span><span class="st" role="img" aria-label="${lvl(l.id)} trên 3 sao">${starRow(lvl(l.id))}</span></button></li>`).join('')}</ol></div>`);
}
function cuu() {
  const b = banLuu(); document.body.classList.add('cuu');
  put(`<div class="wrap narrow"><h1>${hong.raw ? 'Dữ liệu học của bé đang bị lỗi' : 'Không thấy dữ liệu học của bé'}</h1><section class="box"><p>${hong.raw ? `App không đọc được kết quả lưu trên máy này nên đã dừng lại, <b>chưa xoá gì cả</b>. ${hong.giu ? 'Bản lỗi đã được chép sang một chỗ riêng.' : 'Máy không đủ chỗ để chép bản lỗi, nên hãy tải bản lỗi về trước.'}` : 'Kết quả chính không còn trong trình duyệt, nhưng máy vẫn giữ bản lưu tự động.'} Nhờ bố mẹ chọn một cách bên dưới.</p></section>
  ${hong.vot?.log.length ? `<section class="box"><h2>Giữ phần còn đọc được</h2><p>${hong.vot.log.length} kết quả vẫn đọc được.</p><button data-a="cuuVot">Dùng phần này</button></section>` : ''}
  ${b.length ? `<section class="box"><h2>Dùng bản lưu tự động</h2>${dsBan(b)}</section>` : ''}
  <section class="box"><h2>Dùng tệp sao lưu</h2>${chonTep}</section>
  <div class="row">${hong.raw ? '<button data-a="taiHong">Tải bản lỗi về máy</button>' : ''}<button data-a="cuuMoi">Bắt đầu lại từ đầu</button></div></div>`);
}
const ngay = t => { const d = new Date(t); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
const dsBan = b => b.map((x, i) => `<button class="${i ? '' : 'go'}" data-a="dungBan" data-v="${i}">${x.n}, ${ngay(x.t)} (${x.o.log.length} kết quả)</button>`).join('');
const chonTep = '<label class="btn tep">Chọn tệp sao lưu<input type="file" id="tep" accept=".json,application/json"></label>';
function khoiPhuc(o, t) {
  const roi = () => { if (!hong) chep(true); if (hong) { nap(structuredClone(MAU)); hong = null; document.body.classList.remove('cuu'); } S = LuuTru.phucHoi(S, o, Object.keys(PET)); S.run = null; const ok = store(); show(); toast(ok ? 'Đã khôi phục kết quả của bé.' : 'Chưa lưu được vào máy.'); };
  ask('Khôi phục bản này?', `${o.prof.name ? 'Bé ' + esc(o.prof.name) + ', ' : ''}${o.log.length} kết quả${t ? ', lưu lúc ' + ngay(t) : ''}. ${hong ? '' : 'Kết quả đang có trên máy vẫn được giữ và gộp chung.'}`, 'Khôi phục', roi);
}
async function taiTep(ten, txt) { // true: đã đưa tệp ra; false: người dùng huỷ
  const f = new File([txt], ten, { type: 'application/json' });
  if (navigator.maxTouchPoints > 1 && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = ten; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
function show(top = true) {
  if (khoa) return; if (hong) { stop(); return cuu(); }
  stop(); run = null; game = null;
  let h = location.hash.slice(1); if (!VIEWS[h] && !SUBJ[h]) h = 'nha'; view = h;
  const y = scrollY; SUBJ[h] ? subject(h) : VIEWS[h](); if (!top) scrollTo(0, y); head();
}
const hush = () => { window.speechSynthesis?.cancel(); tts?.stop?.(); };
const stop = () => { clearInterval(timer); timer = null; clearTimeout(game?.to); game?.cs?.huy(); hush(); };
/* Đồng hồ cộng thời gian thực đã trôi qua, nên vẽ lại màn hình hay bấm nhanh không làm nó chậm đi */
let moc = 0, mocLuu = 0;
function cong() { const t = performance.now(); if (run && timer && !document.hidden) { const d = Math.max(0, t - moc) / 1000; run.sec += d; if (run.k === 'e') run.left -= d; } moc = t; }
function nhip() {
  cong(); if (!run || document.hidden) return;
  if (moc - mocLuu > 5000) { mocLuu = moc; store(); if (!run) return; }
  if (run.k !== 'e') return; const c = $('#clk'); if (c) { c.textContent = mmss(run.left); c.classList.toggle('low', run.left < 60); }
  if (run.left <= 0) { $('#dlg').close(); toast('Hết giờ, bài được nộp tự động.'); grade(); }
}
function chay() { cong(); if (!timer) { moc = mocLuu = performance.now(); timer = setInterval(nhip, 250); } }
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (run && timer) { const t = performance.now(), d = Math.max(0, t - moc) / 1000; run.sec += d; if (run.k === 'e') run.left -= d; moc = t; store(); } } else { moc = performance.now(); const c = doc(TAB); if (!khoa && c && c !== MA) nhuong(); } });
const goto = h => location.hash === '#' + h ? show() : location.hash = h;

/* ===== Học bài ===== */
function lesson(id, i = 0) {
  const L = LESSON[id]; if (L.write) return writing(L); stop();
  const a = L.teach, s = a[i]; run = null; view = 'lesson';
  put(`<div class="wrap narrow"><div class="row"><h1>${L.t}</h1></div><section class="slide ${s.p?.length > 220 ? 'long' : ''}"><h2>${s.h}</h2><p>${s.p}</p>${s.pic ? `<div>${s.pic}</div>` : ''}${s.tab ? `<div class="tab">${[...Array(10)].map((_, j) => `<span>${s.tab[1] === '×' ? `${s.tab[0]} × ${j + 1} = <b>${s.tab[0] * (j + 1)}</b>` : `${s.tab[0] * (j + 1)} : ${s.tab[0]} = <b>${j + 1}</b>`}</span>`).join('')}</div>` : ''}${s.words ? `<div class="words ${s.h === 'Mẫu câu' ? 'sen' : ''}">${s.words.map(w => `<button data-a="en" data-v="${esc(w[0])}">${w[2] ? `<em>${w[2]}</em>` : ''}${w[0]}<small>${w[1]}</small></button>`).join('')}</div>` : ''}
  ${!s.words && canVi() ? `<button data-a="vi" data-v="${esc(s.h + '. ' + s.p)}">Đọc cho bé nghe</button>` : ''}</section>
  <div class="pips" aria-label="Trang ${i + 1} trên ${a.length}">${a.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
  <div class="row">${i ? `<button data-a="slide" data-v="${id}" data-n="${i - 1}">Trang trước</button>` : `<a class="btn" href="#${L.subj}" data-a="back" data-v="${L.subj}">Về các ga</a>`}<span class="push row">${i < a.length - 1 ? `<button data-a="practice" data-v="${id}">Làm bài luôn</button><button class="go" data-a="slide" data-v="${id}" data-n="${i + 1}">Trang sau</button>` : `<button class="go" data-a="practice" data-v="${id}">Làm 10 câu luyện tập</button>`}</span></div></div>`);
}
let wt0 = 0;
function writing(L) {
  stop(); if (view !== 'write') wt0 = now(); view = 'write'; const i = S.draft.i || 0, w = L.write[i], txt = S.draft[i] || '';
  put(`<div class="wrap narrow"><h1>${L.t}</h1><div class="row">${L.write.map((x, j) => `<button data-a="topic" data-v="${j}" aria-pressed="${i === j}" class="${i === j ? 'go' : ''}">Đề ${j + 1}</button>`).join('')}</div><section class="box"><h2>${w.t}</h2><p>Gợi ý, mỗi câu hỏi viết một câu:</p><ul class="hint">${w.hint.map(h => `<li>${h}</li>`).join('')}</ul></section>
  <label for="essay">Bài viết của bé</label><textarea id="essay" rows="8" spellcheck="false">${esc(txt)}</textarea><p id="cnt" class="soft"></p>
  <section class="box"><h2>Bé và bố mẹ cùng soát bài</h2>${['Đủ 4 đến 5 câu, đúng đề bài', 'Đầu câu viết hoa, cuối câu có dấu câu', 'Không có lỗi chính tả', 'Có ít nhất một từ chỉ đặc điểm hoặc cảm xúc', 'Đã đọc to lại cả bài'].map((c, j) => `<label class="check"><input type="checkbox" id="ck${j}">${c}</label>`).join('')}</section><div class="row"><a class="btn" href="#tieng-viet" data-a="back" data-v="tieng-viet">Về các ga</a><button class="go push" data-a="wdone">Hoàn thành bài viết</button></div></div>`);
  count();
}
const sents = t => (t.match(/[^.!?…]+[.!?…]+/g) || []).filter(x => x.trim().length > 5).length;
function count() { const t = $('#essay').value; $('#cnt').textContent = `${sents(t)} câu, ${t.trim() ? t.trim().split(/\s+/).length : 0} tiếng. Bài được lưu tự động trên máy này.`; }

/* ===== Câu hỏi dùng chung ===== */
function qHtml(q, st = {}, duoi = '') { // st: {v: trả lời, done}; duoi: phần nằm dưới câu trả lời
  const ok = st.done && right(q, st.v), cls = st.done ? (ok ? 'ok' : 'no') : '', dis = st.done ? 'disabled' : ''; let a = '';
  if (q.type === 'mcq') a = `<div class="opts ${q.big ? 'pics' : ''} ${q.opts.some(o => o.length > 22) ? 'long' : ''}">${q.opts.map((o, i) => `<button data-a="opt" data-v="${i}" ${dis} aria-pressed="${st.v === o}" class="${st.done ? (o === q.ans ? 'ok' : o === st.v ? 'no' : '') : o === st.v ? 'sel' : ''}">${esc(o)}</button>`).join('')}</div>`;
  if (q.type === 'num') a = `<div class="pad"><output class="${cls}" aria-label="Câu trả lời">${esc(st.v || '') || '?'}</output>${st.done ? '' : `<div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-a="key" data-v="${n}">${n}</button>`).join('')}<button class="w" data-a="key" data-v="del" style="grid-column:span 2">Xoá</button></div>`}</div>`;
  if (q.type === 'order') { const used = st.v || []; a = `<div class="build"><div class="slot ${cls}">${used.map((i, j) => `<button data-a="unchip" data-v="${j}" ${dis}>${esc(q.opts[i])}</button>`).join('') || '<span class="soft">Chạm vào từng từ bên dưới theo thứ tự</span>'}</div>${st.done ? '' : `<div class="chips">${q.opts.map((o, i) => used.includes(i) ? '' : `<button data-a="chip" data-v="${i}">${esc(o)}</button>`).join('')}</div>`}</div>`; }
  return `<div class="q ${q.doc ? 'co-doc' : ''}">${q.doc ? `<div class="doc"><h3>${q.doc.t}</h3><p>${q.doc.p}</p></div>` : ''}<div class="ask">${nhan(q)}<h2>${q.q}</h2>${q.pic ? `<div>${q.pic}</div>` : ''}${q.say ? `<button class="go" data-a="en" data-v="${esc(q.say.text)}">Bấm để nghe</button>` : q.read ? `<button data-a="en" data-v="${esc(q.read.text)}">Nghe tiếng Anh</button>` : canVi() && !/tiếng Anh/.test(q.q) && !q.subjEn ? `<button data-a="vi" data-v="${esc((q.doc ? q.doc.p + ' ' : '') + q.q)}">Đọc câu hỏi</button>` : ''}</div><div class="tra">${a}${duoi}</div></div>`;
}
const text = (q, v) => v == null || v.length === 0 ? '' : q.type === 'order' ? v.map(i => q.opts[i]).join(' ') : String(v);
const right = (q, v) => q.type === 'num' ? text(q, v) !== '' && +v === +q.ans : text(q, v) === q.ans;
const full = (q, v) => q.type === 'order' ? v?.length === q.opts.length : !!v;
function input(q, v, a, d) { // trả về câu trả lời mới
  if (a === 'opt') return q.opts[d];
  if (a === 'key') { v = v || ''; return d === 'del' ? v.slice(0, -1) : v.length < 4 ? (v === '0' ? '' : v) + d : v; }
  if (a === 'chip') return [...(v || []), +d];
  if (a === 'unchip') return v.filter((_, j) => j !== +d);
}
const strip = q => { const { ...x } = q; return x; };
function miss(q) { if (q.ma) return; if (!S.wrong.some(w => w.q === q.q && w.ans === q.ans && w.pic === q.pic)) S.wrong = [...S.wrong, strip(q)].slice(-30); }
const onLai = () => S.wrong.filter(w => LESSON[w.l] && !quaMuc(w));
const unmiss = q => S.wrong = S.wrong.filter(w => !(w.q === q.q && w.ans === q.ans && w.pic === q.pic));
const tally = (by, l, ok) => { by[l] ||= [0, 0]; by[l][1]++; if (ok) by[l][0]++; };

/* ===== Kho câu và lịch sử từng câu ===== */
const lich = () => ChonCau.lichSu(S.log), VAI = { m: 'Câu mới', l: 'Câu luyện lại', k: 'Câu kiểm tra' };
const nhan = q => q.ma && VAI[q.vai] ? `<span class="nhan ${q.vai}">${VAI[q.vai]}</span>` : '';
const ghiCau = (qs, dung) => qs.map((q, i) => q.ma ? `${q.ma}${q.vai || 'l'}${dung(q, i) ? 1 : 0}` : '').filter(Boolean).join(' ');
const canOn = () => ChonCau.canOn(KhoCau.kho, lich()).map(c => KhoCau.cauHoi(c, 'l'));
async function coKho(fn) { // chờ nạp xong kho Toán; hỏng mạng thì nói rõ, không tự bịa câu thay
  if (KhoCau.du()) return fn(); toast('Đang lấy câu hỏi…'); const o = view; if (await KhoCau.nap(PB)) { toast(''); if (view === o && !khoa) fn(); }
  else ask('Chưa lấy được câu hỏi Toán', 'Máy cần có mạng để lấy kho câu hỏi. Bố mẹ kiểm tra mạng rồi bấm Thử lại. Kết quả của bé vẫn còn nguyên.', 'Thử lại', () => coKho(fn), 'Để sau');
}

/* ===== Luyện tập ===== */
function practice(id) {
  const redo = id === 'redo', toan = KhoCau.laGa(id);
  if ((toan || redo) && !KhoCau.du() && (toan || !onLai().length || lich().st.size)) return coKho(() => practice(id));
  if (toan) {
    const l = lich(), m = mastery(id), r = ChonCau.chonLuyen({ cau: KhoCau.kho[id], lich: l, ga: id, kha: m?.p || 0 }), qs = r.cau.map(x => KhoCau.cauHoi(x.c, x.vai));
    if (qs.length >= 10) return vaoBai(id, qs, r.con);
    const khac = SUBJ.toan.L.find(g => g.id !== id && lvl(g.id) < 2) || SUBJ.toan.L.find(g => g.id !== id), sang = () => lesson(khac.id);
    return qs.length ? ask(`Hôm nay ga này còn ${qs.length} câu phù hợp`, 'Các câu khác bé vừa làm hoặc đã thuộc, để vài hôm nữa ôn lại sẽ nhớ lâu hơn. App không lặp câu để cho đủ 10.', `Làm ${qs.length} câu`, () => vaoBai(id, qs, r.con), 'Quay lại')
      : ask('Hôm nay bé làm hết câu của ga này rồi', `Mai quay lại sẽ có câu cần ôn. Giờ mình sang ga “${khac.t}” nhé?`, 'Sang ga khác', sang);
  }
  const qs = redo ? shuffle([...canOn(), ...onLai()]).slice(0, 10) : make(id, 10);
  if (!qs.length) return toast('Không còn câu nào cần ôn hôm nay.'); vaoBai(id, qs);
}
function vaoBai(id, qs) {
  stop(); const redo = id === 'redo';
  S.run = run = { k: redo ? 'r' : 'p', l: id, qs, i: 0, n: qs.length, c: 0, by: {}, t0: 0, chuoi: 0, v: null, done: false, sec: 0 }; store(); drawP();
}
function drawP(top = true) {
  if (top) hush(); view = 'run'; run = S.run; chay(); const q = run.qs[run.i], again = run.i >= run.n, ok = run.done && right(q, run.v);
  put(`<div class="wrap narrow lam"><div class="row"><h1 style="font-size:26px">${again ? 'Làm lại câu sai' : `Câu ${run.i + 1} trên ${run.n}`}</h1><button class="push" data-a="quit">Nghỉ, làm sau</button></div><div class="duong-tau" style="--p:${(run.i + (run.done ? 1 : 0)) / run.qs.length}"><i></i>${mini('#d4401c', 'nghe')}</div>${qHtml(q, run, `${run.done ? `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><svg class="co-vu" viewBox="-62 -78 124 122" aria-hidden="true">${pet(banCua(run))}</svg><b>${ok && run.chuoi >= 3 ? `${run.chuoi} câu đúng liền! ` : ''}${ok ? pick(['Đúng rồi!', 'Giỏi lắm!', 'Chính xác!']) : 'Chưa đúng, mình xem lại nhé'}</b>${ok ? '' : `<span>Đáp án: <b style="font-size:inherit">${esc(q.ans)}</b></span>`}<span>${q.why}</span></div><button class="go" data-a="nextp">${run.i + 1 < run.qs.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button>` : q.type === 'mcq' ? '' : `<button class="go" data-a="check" ${full(q, run.v) ? '' : 'disabled'}>Kiểm tra</button>`}`)}</div>`, top);
  if (run.done) app.querySelector('[data-a=nextp]').focus({ preventScroll: false });
}
const banCua = r => { const a = ['nghe', ...Object.keys(S.prof.own)]; return a[r.i % a.length]; };
function check() {
  const q = run.qs[run.i], ok = right(q, run.v); run.done = true;
  if (run.i < run.n) { tally(run.by, q.l, ok); (run.kq ||= [])[run.i] = ok ? 1 : 0; if (ok) { run.c++; run.chuoi = (run.chuoi || 0) + 1; } else { run.chuoi = 0; run.qs.push(strip(q)); } }
  if (ok) { if (run.k === 'r' || run.i >= run.n) unmiss(q); (run.chuoi >= 3 ? sfx.nitro : sfx.ok)(); if (run.chuoi && run.chuoi % 5 === 0) phao(40); } else { miss(q); sfx.no(); }
  store(); drawP(false);
}
function nextP() {
  if (run.i + 1 < run.qs.length) { run.i++; run.v = null; run.done = false; store(); return drawP(); }
  cong(); stop(); const r = run, old = tickets(); S.run = null; run = null; view = 'result';
  const lam = r.qs.slice(0, r.n), cau = ghiCau(lam, (q, i) => r.kq?.[i]), e = addLog({ k: r.k, l: r.l, c: r.c, n: r.n, sec: Math.round(r.sec), by: r.by, ...thuong(r.k, r.c, r.n), ...(cau ? { goi: 'l2.toan', cau } : {}) }), moi = lam.filter(q => q.vai === 'm').length, p = r.c / r.n, L = LESSON[r.l]; sfx.win(); if (p >= .8) phao(p === 1 ? 110 : 60);
  const nx = L && SUBJ[L.subj].L[L.i + 1];
  put(`<div class="wrap narrow"><h1>${p === 1 ? 'Tuyệt vời, đúng hết!' : p >= .8 ? 'Tàu đã qua ga!' : p >= .5 ? 'Sắp qua ga rồi!' : 'Mình học lại bài rồi thử tiếp nhé!'}</h1><div class="score ${p >= .8 ? 'thang' : ''}"><div class="big">${r.c}<small>/${r.n}</small></div><div><p>${L ? L.t : 'Ôn câu từng làm sai'}</p><p class="nhan-sao">+${starOf(e)} sao, +${tickets() - old} vé chơi</p>${cau ? `<p class="soft">${moi} câu mới, ${lam.length - moi} câu luyện lại.</p>` : ''}${p < .8 && L ? '<p>Cần đúng 8 trên 10 câu để qua ga.</p>' : ''}</div></div>
  <div class="row">${L ? `<button class="${p < .8 ? 'go' : ''}" data-a="${p < .8 ? 'lesson' : 'practice'}" data-v="${L.id}">${p < .8 ? 'Học lại bài' : 'Làm 10 câu mới'}</button>` : ''}${p >= .8 && nx ? `<button class="go" data-a="lesson" data-v="${nx.id}">Ga tiếp: ${nx.t}</button>` : ''}<a class="btn" href="#tro-choi">Đi chơi</a><a class="btn" href="#nha">Về nhà ga</a></div></div>`);
}

/* ===== Thi ===== */
const EX = [{ t: 'Thi nhanh', n: 10, m: 12 }, { t: 'Giữa kì 2', n: 15, m: 25, half: 1 }, { t: 'Cuối kì 2', n: 20, m: 35 }];
function exam(s, x) {
  const e = EX[x]; if (s !== 'toan') return vaoThi(s, x, makeExam(s, e.n, e.half)); if (!KhoCau.du()) return coKho(() => exam(s, x));
  const r = ChonCau.raDe({ kho: KhoCau.kho, lich: lich(), de: x }), qs = r.cau.map(c => KhoCau.cauHoi(c, 'k')), k = qs.length;
  if (k >= r.n) return vaoThi(s, x, qs);
  k >= 8 ? ask(`Kho đề thi chỉ còn ${k} câu`, `Đề này cần ${r.n} câu. Những câu khác bé đã thi trong 30 ngày qua nên app không lấy lại. Bé có thể thi với ${k} câu, hoặc để vài tuần nữa.`, `Thi ${k} câu`, () => vaoThi(s, x, qs), 'Để sau')
    : ask('Kho đề thi tạm hết câu mới', 'Bé đã thi gần hết câu kiểm tra trong 30 ngày qua. Giờ mình luyện tập ở các ga, vài tuần nữa thi tiếp nhé.', 'Về các ga Toán', () => goto('toan'), 'Để sau');
}
function vaoThi(s, x, qs) { stop(); const e = EX[x]; S.run = { k: 'e', s, x, qs, i: 0, a: qs.map(() => null), left: Math.round(e.m * 60 * (S.slow ? 1.5 : 1)), sec: 0 }; store(); drawE(); }
const mmss = x => { const s = Math.max(0, Math.ceil(x)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function drawE(top = true) {
  if (top) hush(); view = 'run'; run = S.run; chay(); const q = run.qs[run.i], v = run.a[run.i], did = run.qs.filter((q, i) => full(q, run.a[i])).length;
  put(`<div class="wrap narrow lam"><div class="clockbar"><span>${SUBJ[run.s].t}: ${EX[run.x].t}</span><b id="clk" role="timer">${mmss(run.left)}</b></div><div class="row"><h1 style="font-size:26px">Câu ${run.i + 1}</h1><span class="soft push">Đã làm ${did} trên ${run.qs.length} câu</span></div>${qHtml(q, { v }, `<div class="row"><button data-a="eprev" ${run.i ? '' : 'disabled'}>Câu trước</button>${run.i < run.qs.length - 1 ? '<button class="go push" data-a="enext">Câu sau</button>' : '<button class="go push" data-a="submit">Nộp bài</button>'}</div>`)}<nav class="nav" aria-label="Các câu trong đề">${run.qs.map((q, i) => `<button data-a="ego" data-v="${i}" class="${full(q, run.a[i]) ? 'did' : ''} ${i === run.i ? 'cur' : ''}" aria-label="Câu ${i + 1}${full(q, run.a[i]) ? ', đã làm' : ', chưa làm'}">${i + 1}</button>`).join('')}</nav><div class="row"><button data-a="quit">Tạm nghỉ</button>${run.i < run.qs.length - 1 ? '<button data-a="submit">Nộp bài</button>' : ''}</div></div>`, top);
  nhip();
}
const level = s => s >= 9 ? 'Hoàn thành tốt' : s >= 5 ? 'Hoàn thành' : 'Chưa hoàn thành';
function grade() {
  cong(); stop(); const r = run, by = {}, n = r.qs.length; let c = 0;
  r.qs.forEach((q, i) => { const ok = right(q, r.a[i]); tally(by, q.l, ok); if (ok) c++; else miss(q); });
  S.run = null; run = null; view = 'result'; const sc = mark(c, n); const cau = ghiCau(r.qs, (q, i) => right(q, r.a[i])), tk = tickets(), el = addLog({ k: 'e', s: r.s, x: r.x, c, n, sec: Math.round(r.sec), by, ...thuong('e', c, n), ...(cau ? { goi: 'l2.toan', cau } : {}) }); sfx.win(); if (sc >= 8) phao(110);
  const good = Object.keys(by).filter(l => by[l][0] === by[l][1]), weak = Object.keys(by).filter(l => by[l][0] / by[l][1] < .7).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1]), wr = r.qs.map((q, i) => [q, i]).filter(([q, i]) => !right(q, r.a[i]));
  put(`<div class="wrap narrow"><h1>Kết quả thi ${SUBJ[r.s].t}</h1><div class="score ${sc >= 8 ? 'thang' : ''}"><div class="big">${sc}<small>/10</small></div><div><h2>${level(sc)}</h2><p>Đúng ${c} trên ${n} câu, làm trong ${Math.max(1, Math.round(r.sec / 60))} phút.</p><p class="nhan-sao">+${starOf(el)} sao, +${tickets() - tk} vé chơi</p></div></div>
  <section class="box"><h2>Nhận xét</h2>${good.length ? `<p>Bé làm tốt: ${good.slice(0, 4).map(l => LESSON[l].t).join('; ')}.</p>` : ''}${weak.length ? `<p>Cần ôn thêm:</p>${weak.slice(0, 3).map((l, i) => `<button class="${i ? '' : 'go'}" data-a="lesson" data-v="${l}">Ôn bài: ${LESSON[l].t}</button>`).join('')}` : '<p>Không có phần nào yếu. Bé có thể thử đề khó hơn hoặc đổi môn.</p>'}</section>
  <section><h2>Kết quả từng phần</h2>${bars(Object.keys(by).map(l => [LESSON[l].t, by[l][0] / by[l][1], `${by[l][0]}/${by[l][1]}`]))}</section>
  <section><h2>${wr.length ? `Xem lại ${wr.length} câu chưa đúng` : 'Bé làm đúng tất cả các câu'}</h2>${wr.map(([q, i]) => rev(q, i + 1, text(q, r.a[i]))).join('')}</section>
  <div class="row"><button data-a="exam" data-v="${r.s}" data-n="${r.x}">Thi đề khác</button><a class="btn" href="#tro-choi">Đi chơi</a><a class="btn" href="#nha">Về nhà ga</a></div></div>`);
}
const mark = (c, n) => c === n ? 10 : Math.min(9, Math.round(c / n * 10)); // chỉ đúng hết mới được 10
const rev = (q, i, v) => `<div class="rev">${q.doc ? `<span class="soft">Bài đọc: ${q.doc.t}</span>` : ''}<b>${i ? `Câu ${i}. ` : ''}${q.q}</b>${q.say ? `<span>(nghe từ “${q.say.text}”)</span>` : ''}${q.pic ? `<div>${q.pic}</div>` : ''}${v === undefined ? '' : `<span style="color:var(--bad)">Bé trả lời: ${esc(v) || 'bỏ trống'}</span>`}<span style="color:var(--good)">Đáp án: <b>${esc(q.ans)}</b></span><span>${q.why}</span></div>`;
const bars = a => `<div class="rows" style="margin-top:12px">${a.map(([t, p, n]) => `<div><span>${t}</span><b>${n}</b><div class="track"><i class="${p < .7 ? 'weak' : ''}" style="width:${p * 100}%"></i></div></div>`).join('')}</div>`;

/* ===== Góc phụ huynh ===== */
let gateOk = false, gk;
function gate() { const a = between(12, 19), b = between(6, 9); gk = a * b; put(`<div class="wrap narrow"><h1>Góc phụ huynh</h1><form class="box" id="gate"><label for="gv">Dành cho bố mẹ. Nhập kết quả ${a} × ${b}</label><input type="number" id="gv" inputmode="numeric" autocomplete="off"><button class="go">Mở báo cáo</button></form></div>`); }
function report() {
  const L = S.log, wk = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = day(d), e = L.filter(x => day(x.t) === k); return [`${d.getDate()}/${d.getMonth() + 1}`, Math.round(e.filter(x => x.k !== 'g').reduce((a, x) => a + (x.sec || 0), 0) / 60), Math.round(e.filter(x => x.k === 'g').reduce((a, x) => a + (x.sec || 0), 0) / 60)]; });
  const mx = Math.max(10, ...wk.map(w => w[1] + w[2])), ex = L.filter(e => e.k === 'e').slice(-8).reverse(), sum = i => wk.reduce((a, w) => a + w[i], 0);
  const lc = lich(), saiKho = ChonCau.canOn(KhoCau.kho, lc, Infinity).map(c => KhoCau.cauHoi(c, 'l')), cacSai = [...saiKho, ...S.wrong];
  const ms = Object.values(LESSON).map(l => [l, mastery(l.id)]).filter(x => x[1]), weak = ms.filter(x => x[1].p < .7).sort((a, b) => a[1].p - b[1].p).slice(0, 3);
  put(`<div class="wrap narrow"><h1>Góc phụ huynh</h1>${L.length ? `<section class="box"><h2>${weak.length ? 'Nên ôn cùng bé' : 'Bé đang học đều'}</h2>${weak.length ? weak.map(([l, m]) => `<button data-a="lesson" data-v="${l.id}">${SUBJ[l.subj].t}: ${l.t} (đúng ${pct(m.p)})</button>`).join('') : '<p>Chưa có bài nào dưới 70% câu đúng ở các lần làm gần đây.</p>'}</section>
  <section><h2>7 ngày qua: học ${sum(1)} phút, chơi ${sum(2)} phút</h2><div class="rows" style="margin-top:12px">${wk.map(w => `<div style="grid-template-columns:56px minmax(0,1fr) 130px"><span>${w[0]}</span><div class="track" style="grid-column:auto;display:flex"><i style="width:${w[1] / mx * 100}%;border-radius:0"></i><i style="width:${w[2] / mx * 100}%;background:var(--anh)"></i></div><span style="font-size:15px;text-align:right">${w[1]} học, ${w[2]} chơi</span></div>`).join('')}</div></section>
  <section><h2>Các lần thi gần đây</h2>${ex.length ? bars(ex.map(e => [`${SUBJ[e.s]?.t}, ${EX[e.x]?.t}, ${new Date(e.t).getDate()}/${new Date(e.t).getMonth() + 1}: ${level(mark(e.c, e.n))}`, e.c / e.n, mark(e.c, e.n) + '/10'])) : '<p>Bé chưa thi lần nào.</p>'}</section>
  <section><h2>Mức nắm bài</h2><p class="soft">Tỉ lệ câu đúng trong 4 lần làm gần nhất của mỗi bài, gồm cả luyện tập và thi.</p>${Object.entries(SUBJ).map(([k, s]) => { const a = s.L.map(l => [l, mastery(l.id)]).filter(x => x[1]); return `<details ${a.length ? 'open' : ''}><summary>${s.t}: đã làm ${a.length} trên ${s.L.length} bài</summary>${bars(a.map(([l, m]) => [l.t, m.p, pct(m.p)]))}</details>`; }).join('')}</section>
  <section><details><summary>Kho câu hỏi Toán: bé đã thuộc đến đâu</summary>${KhoCau.du() ? `<p class="soft">Mỗi ga có 64 câu luyện và 16 câu để dành cho bài thi. Câu làm đúng nhiều ngày thì thưa dần, câu sai sẽ quay lại sớm.</p><div class="bang-kho"><b>Ga</b><b>Chưa làm</b><b>Đang ôn</b><b>Đã thuộc</b>${SUBJ.toan.L.map(l => { const t = ChonCau.tinhHinh(KhoCau.kho[l.id], lc); return `<span>${l.t}</span><span>${t.moi}</span><span>${t.dang}</span><span>${t.thuoc}</span>`; }).join('')}</div>` : '<p>Chưa lấy được kho câu, kiểm tra mạng rồi mở lại.</p>'}<p class="soft">Kho Toán đã soát bằng máy, chưa có giáo viên duyệt. Tiếng Việt và Tiếng Anh hiện dùng kho cũ nên câu sẽ lặp lại nhiều hơn.</p></details></section>
  ${cacSai.length ? `<section><details><summary>${cacSai.length} câu bé từng làm sai, cần ôn</summary>${cacSai.map(q => rev(q)).join('')}</details></section>` : ''}` : '<section class="box"><h2>Chưa có kết quả nào</h2><p>Sau khi bé làm bài đầu tiên, báo cáo thời gian học, điểm thi và phần cần ôn sẽ hiện ở đây.</p></section>'}
  <section class="box"><h2>Sao lưu kết quả của bé</h2><p>${S.luu ? `Lần sao lưu gần nhất: ${ngay(S.luu)}.` : 'Chưa sao lưu lần nào.'} Kết quả chỉ nằm trên máy này, nên mỗi tuần hãy lưu một tệp vào iCloud hoặc ứng dụng Tệp.</p><div class="row"><button class="go" data-a="xuat">Tải bản sao lưu</button>${chonTep}</div>${banLuu().length ? `<details><summary>Bản lưu tự động trên máy này</summary><div class="ban">${dsBan(banLuu())}</div></details>` : ''}</section>
  <section class="box"><h2>Thử giọng đọc</h2><p>${canVi() ? 'Máy có giọng tiếng Việt.' : 'Máy chưa có giọng tiếng Việt.'} ${HAS_VOICE ? 'Máy có giọng tiếng Anh.' : 'Máy chưa có giọng tiếng Anh.'}</p><div class="row"><button data-a="vi" data-v="Chào bé, mình cùng lên tàu học bài nhé.">Nghe tiếng Việt</button><button data-a="en" data-v="Hello! Let us learn together.">Nghe tiếng Anh</button></div></section>
  <section class="box"><h2>Cài đặt</h2><label for="nm">Tên gọi của bé</label><input type="text" id="nm" maxlength="20" value="${esc(S.prof.name)}" autocomplete="off"><label class="check"><input type="checkbox" id="slow" ${S.slow ? 'checked' : ''}>Cho thêm một nửa thời gian khi thi</label><button data-a="reset">Xoá kết quả, học lại từ đầu</button></section>
  <p class="soft">Điểm 9 đến 10 xếp Hoàn thành tốt, 5 đến 8 Hoàn thành, dưới 5 Chưa hoàn thành. Điểm trong app để tham khảo khi luyện ở nhà, không thay đánh giá của cô giáo.</p></div>`);
}

/* ===== Trò chơi ===== */
/* Cấp của từng trò lấy từ nhật kí: thắng lên một cấp, thua xuống một cấp, dừng giữa chừng thì giữ nguyên */
const CAP = 10, capDo = (g, m) => S.log.reduce((c, e) => e.k === 'g' && e.g === g && e.m === m && laSo(e.thang) ? Math.max(1, Math.min(CAP, c + (e.thang ? 1 : -1))) : c, 1);
const capHtml = (g, m) => `<small class="cap">Cấp ${capDo(g, m)}</small>`;
function play(g, s, free) {
  if (!free && !tickets()) return toast('Bé hết vé rồi, làm một bài luyện tập để có vé nhé.');
  const [m, k] = s.split(':'); if (m === 'toan' && g === 'sau' && !KhoCau.du()) return coKho(() => play(g, s, free));
  stop(); const lv = g === 'sau' ? +k : capDo(g, m);
  game = { g, s, m, lv, c: 0, n: 0, sao: 0, chuoi: 0, t0: now(), e: addLog({ k: 'g', g, m, cap: lv, c: 0, n: 0, sec: 0, sao: 0, ve: free ? 0 : -1 }), free, live: 1 }; view = 'game'; sfx.toot(); ({ race, pop, memo, sau })[g]();
}
/* Câu tính nhẩm: cấp càng cao số càng lớn, vẫn trong chương trình lớp 2 (đến 1000, nhớ không quá một lượt) */
function nhamToan(lv) {
  const a = pick([2, 5]), b = between(1, 10), p = between(11, 60), q = between(5, 35), h = between(2, 9) * 100;
  const A = [() => [`${a} × ${b}`, a * b], () => [`${a * b} : ${a}`, b], () => [`${p} + ${q}`, p + q], () => [`${p + 30} − ${q}`, p + 30 - q]];
  const B = [() => [`${a} × ? = ${a * b}`, b], () => [`? : ${a} = ${b}`, a * b], () => { const x = between(1, 5), y = between(1, 5); return [`${x}00 + ${y}00`, (x + y) * 100]; }, () => { const t = between(1, 9) * 10, o = between(1, 9); return [`${h} + ${t} + ${o}`, h + t + o]; }];
  const C = [() => { const n = between(110, 989); return Math.random() < .5 ? [`Số liền sau của ${n}`, n + 1] : [`Số liền trước của ${n}`, n - 1]; }, () => { const x = between(11, 44), y = between(11, 44) ; return soNho(x, '+', y) ? [`${h + 20} + 50`, h + 70] : [`${h + x} + ${y}`, h + x + y]; }, () => { const x = between(55, 99), y = between(11, 54); return soNho(x, '−', y) ? [`${h + 80} − 30`, h + 50] : [`${h + x} − ${y}`, h + x - y]; }];
  const D = [() => { let x, y; do { x = between(115, 560); y = between(15, 380); } while (soNho(x, '+', y) !== 1); return [`${x} + ${y}`, x + y]; }, () => { let x, y; do { x = between(250, 980); y = between(15, 240); } while (soNho(x, '−', y) !== 1); return [`${x} − ${y}`, x - y]; }, () => { const x = between(3, 7), y = between(1, 2), z = between(1, 3); return [`${x}00 + ${y}00 − ${z}00`, (x + y - z) * 100]; }];
  const ds = lv >= 8 ? [A, B, C, D, D] : lv >= 5 ? [A, B, C, C] : lv >= 3 ? [A, B, B] : [A], [t, k] = pick(pick(ds))();
  return mcq(/[?ố]/.test(t) ? t + (t.includes('?') ? '' : ' là số nào?') : t + ' = ?', k, saiSo(k), '');
}
const saiSo = k => shuffle((k >= 100 ? (k % 100 ? [1, 10, 100] : [100, 200, 10]) : k >= 20 ? [1, 2, 10] : [1, 2, 3]).flatMap(d => [k - d, k + d]).filter(x => x >= (k >= 10 ? 1 : 0) && x <= 1000)).slice(0, 3);
function quick(s, lv = 1) {
  if (s === 'toan') return nhamToan(lv);
  if (s === 'tieng-viet') return make(pick(['v1', 'v2', 'v3', 'v4', 'v12']), 1)[0];
  const V = pick(ANH).v, w = pick(V); return w[2] && Math.random() < .5 ? mcq(w[2], w[0], V.filter(y => y !== w).map(y => y[0]), '', { emo: 1 }) : mcq(`“${w[1]}” là từ nào?`, w[0], V.filter(y => y !== w).map(y => y[0]), '');
}
/* x: {thang: true/false nếu chơi hết ván, sao, cau, sai} */
function endGame(title, msg, x = {}) {
  const G = game; if (!G?.live) return; G.live = 0; stop(); const truoc = G.lv, t = x.thang;
  Object.assign(G.e, { c: G.c, n: G.n, sec: Math.min(900, Math.round((now() - G.t0) / 1000)), sao: x.sao ?? (Math.min(12, G.c) + G.sao + (t ? 5 + Math.floor(G.lv / 2) : t === false ? 2 : 0)), ...(t === undefined ? {} : { thang: t ? 1 : 0 }), ...(x.cau ? { goi: 'l2.toan', cau: x.cau } : {}) }); save(day(G.e.t)); chep();
  const st = starOf(G.e), v = tickets(), moi = G.g === 'sau' ? 0 : capDo(G.g, G.m), lai = t === false && !G.free; t ? (sfx.win(), phao()) : sfx.ok();
  const ts = G.toc ? tocSau(G.m, G.lv) : 0, len = G.g === 'sau' ? ts > G.toc ? `<p class="len">Cá Sấu lên tốc độ ${ts}! Ván sau nó bơi nhanh hơn.</p>` : ts < G.toc ? `<p>Ván sau Cá Sấu bơi chậm lại một chút, tốc độ ${ts}.</p>` : '' : moi > truoc ? `<p class="len">Lên cấp ${moi}! Ván sau khó hơn một chút.</p>` : moi < truoc ? `<p>Ván sau về cấp ${moi} cho dễ hơn nhé.</p>` : '';
  put(`<div class="wrap narrow"><h1>${title}</h1><div class="score ${t ? 'thang' : ''}"><svg class="nhun" viewBox="-62 -78 124 122" width="130" aria-hidden="true">${pet(t ? banDong() : 'nghe')}</svg><div><p>${msg}</p>${len}<p class="nhan-sao">+${st} sao</p><p>Còn <b>${v} vé</b>.</p></div></div>
  <div class="row">${lai ? `<button class="go" data-a="playFree" data-v="${G.g}" data-n="${G.s}">Chơi lại, không tốn vé</button>` : v ? `<button class="go" data-a="play" data-v="${G.g}" data-n="${G.s}">Chơi lại</button>` : `<button class="go" data-a="lesson" data-v="${nextLesson()[0].id}">Học bài để có vé</button>`}<a class="btn" href="#tro-choi" data-a="back" data-v="tro-choi">Trò khác</a><a class="btn" href="#nha">Về nhà ga</a></div>
  ${x.sai?.length ? `<section><h2>Xem lại câu chưa đúng</h2>${x.sai.map(q => rev(q)).join('')}</section>` : ''}</div>`); game = null; conLai = lai ? G.g + G.s : '';
}
let conLai = ''; // ván vừa thua được chơi lại một lần không tốn vé
/* Đúng liền 3 câu thì có thưởng */
const noi = (G, ok) => { G.chuoi = ok ? G.chuoi + 1 : 0; const b = ok && G.chuoi % 3 === 0; if (b) G.sao += 2; return b; };
const loaNgoai = (s, k = '') => { const e = $('#loa'); if (e) { e.className = 'loa ' + k; e.textContent = s; } };

function race() {
  const G = game, N = 14, T = 80 - (G.lv - 1) * 2.6; let q, el = 0, pos = 0, ech = 0, lock = true, toc = 1, doi = 0;
  put(`<div class="wrap narrow choi"><div class="row"><h1 style="font-size:28px">Đua tàu</h1><small class="cap">Cấp ${G.lv}</small><button class="push" data-a="endg">Dừng chơi</button></div><div class="rails chay"><i class="dich"></i><div class="lane" id="me" style="--p:0">${mini('#d4401c', 'nghe')}<b class="lua"></b></div><div class="lane" id="it" style="--p:0">${mini('#0a7d6b', 'ech')}</div><p class="loa" id="loa" role="status"></p></div><div id="gq"></div></div>`);
  const dat = (id, x) => $(id).style.setProperty('--p', Math.min(1, x));
  const het = () => pos >= N ? endGame('Về đích đầu tiên!', `Bé trả lời đúng ${G.c} trên ${G.n} câu.`, { thang: true }) : endGame('Tàu Ếch về đích trước!', `Suýt nữa là thắng! Bé đã đi được ${Math.round(pos / N * 100)}% đường đua.`, { thang: false });
  const hoi = () => { if (game !== G || !G.live) return; lock = false; q = quick(G.m, G.lv); $('#gq').innerHTML = `<div class="q"><div class="ask"><h2 style="font-size:${q.emo ? 56 : 32}px">${q.q}</h2></div><div class="opts mau">${q.opts.map((o, i) => `<button data-a="gopt" data-v="${i}">${esc(o)}</button>`).join('')}</div></div>`; };
  G.hit = (i, b) => { if (lock) return; lock = true; G.n++; const ok = q.opts[i] === q.ans, nitro = noi(G, ok); b.className = ok ? 'ok' : 'no';
    if (ok) { G.c++; pos += nitro ? 2 : 1; nitro ? sfx.nitro() : sfx.ok(); dat('#me', pos / N); if (nitro) { $('#me').classList.add('phong'); setTimeout(() => $('#me')?.classList.remove('phong'), 900); } loaNgoai(nitro ? 'Ba câu liền, tàu phóng vút lên!' : pos >= N - 2 ? 'Sắp tới đích rồi!' : pos / N > ech ? 'Bé đang dẫn trước!' : 'Cố lên, sắp đuổi kịp rồi!', nitro ? 'nong' : ''); }
    else { sfx.no(); app.querySelectorAll('#gq .opts button')[q.opts.indexOf(q.ans)].className = 'ok'; }
    G.to = setTimeout(() => pos >= N ? het() : hoi(), ok ? 380 : 1500); };
  const dem = k => { if (game !== G || !G.live) return; if (k) { loaNgoai(k, 'dem'); beep([[440, 0, .15]]); G.to = setTimeout(() => dem(k - 1), 650); return; } loaNgoai('Xuất phát!', 'dem'); beep([[880, 0, .35]]); hoi();
    timer = setInterval(() => { if (document.hidden) return; el += .25; if (el >= doi) { toc = toc > 1 ? .55 : toc < 1 ? 1 : 1.9; doi = el + (toc > 1 ? 3 : toc < 1 ? 6 : 6); $('#it').classList.toggle('phong', toc > 1); if (toc > 1) loaNgoai('Tàu Ếch đang tăng tốc!', 'canh'); else if (toc < 1) loaNgoai('Tàu Ếch thở phì phò, vượt lên nào!'); }
      ech += .25 * toc / T; dat('#it', ech); if (ech >= 1 && pos < N) het(); }, 250); };
  doi = 6; dem(3);
}
function pop() {
  const G = game; let life = 3, r = 0, q, lock; const col = shuffle(['#d4401c', '#1f6fd6', '#0a7d6b', '#a3257a']), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  put(`<div class="wrap narrow choi"><div class="row"><h1 style="font-size:28px">Bóng bay</h1><small class="cap">Cấp ${G.lv}</small><span id="life" class="push"></span><button data-a="endg">Dừng chơi</button></div><div class="ask slide" style="min-height:0;padding:14px"><h2 id="pq"></h2></div><div class="air" id="air"></div></div>`);
  const next = () => { if (game !== G || !G.live) return; if (!life || r >= 10) return endGame(life ? 'Bé giữ được hết lượt bóng!' : 'Bóng bay mất rồi!', `Bé chạm đúng ${G.c} trên ${G.n} quả.`, { thang: life > 0 });
    r++; lock = false; q = quick(G.m, G.lv); while (q.opts.some(o => o.length > 18)) q = quick(G.m, G.lv); const d = Math.max(5.5, 15 - G.lv * .6 - r * .35), vang = G.chuoi % 3 === 2; $('#life').innerHTML = `Lượt ${r}/10 <span class="tim" role="img" aria-label="còn ${life} mạng">${'♥'.repeat(life)}<s>${'♥'.repeat(3 - life)}</s></span>`; $('#pq').innerHTML = q.emo ? `<span style="font-size:44px">${q.q}</span>` : q.q;
    $('#air').innerHTML = `<p class="loa ${vang ? 'nong' : ''}" id="loa" role="status">${vang ? 'Chạm đúng quả này được thêm 2 sao!' : r === 10 ? 'Lượt cuối cùng!' : life === 1 ? 'Chỉ còn một mạng, cẩn thận nhé!' : ''}</p>` + q.opts.map((o, i) => `<button data-a="gopt" data-v="${i}" class="${vang ? 'vang' : ''}" style="--d:${d + i % 2 * 1.5}s;--l:${i % 2 ? 14 : -14}px;left:${(i + .5) * 100 / q.opts.length - 11.5}%;background:${vang ? '#f0a500' : col[i % 4]}"><span>${esc(o)}</span></button>`).join('');
    if (!still) app.querySelectorAll('#air button')[q.opts.indexOf(q.ans)].onanimationend = e => { if (e.animationName === 'rise' && !lock) lose(); }; };
  const lose = () => { lock = true; G.n++; noi(G, false); life--; sfx.no(); $('#pq').innerHTML = `Đáp án đúng: ${esc(q.ans)}`; G.to = setTimeout(next, 1700); };
  G.hit = (i, b) => { if (lock) return; if (q.opts[i] === q.ans) { lock = true; G.n++; G.c++; const t = noi(G, true), o = b.getBoundingClientRect(); t ? sfx.nitro() : sfx.pop(); phao(t ? 40 : 14, o.left + o.width / 2, o.top + o.height / 2); $('#air').innerHTML = ''; $('#pq').textContent = t ? 'Ba quả liền, thêm 2 sao!' : 'Đúng rồi!'; G.to = setTimeout(next, 650); } else { b.style.visibility = 'hidden'; lose(); } };
  next();
}
function memo() {
  const G = game, P = [6, 6, 8, 8, 8, 10, 10, 10, 12, 12][G.lv - 1], toida = Math.round(P * (3.4 - G.lv * .1)); let pairs; G.turn = 0;
  if (G.m === 'toan') { const u = {}; while (Object.keys(u).length < P) { const [t, k] = G.lv > 3 && Math.random() < .5 ? (() => { const x = between(11, 60), y = between(5, 35); return [`${x} + ${y}`, x + y]; })() : (() => { const a = pick([2, 5]), b = between(2, 10); return [`${a} × ${b}`, a * b]; })(); u[k] ||= t; } pairs = Object.entries(u).map(([k, v]) => [v, k]); }
  else { const co = new Set(); pairs = shuffle(ANH.flatMap(l => l.v).filter(w => w[2] && !/^\d/.test(w[2]))).filter(w => !co.has(w[2]) && !co.has(w[0]) && co.add(w[2]) && co.add(w[0])).slice(0, P).map(w => [w[0], w[2]]); }
  const cs = shuffle(pairs.flatMap(([a, b], i) => [{ p: i, t: a }, { p: i, t: b, pic: G.m !== 'toan' }])), cot = { 6: 4, 8: 4, 10: 5, 12: 6 }[P]; let open = [], lock = true, xem = true;
  const mo = i => xem || cs[i].got || open.includes(i);
  const draw = f => { $('#cards').innerHTML = cs.map((c, i) => `<button data-a="gopt" data-v="${i}" class="${c.got ? 'got' : mo(i) ? 'up' : ''} ${c.pic && mo(i) ? 'pic' : ''}" ${c.got ? 'disabled' : ''} aria-label="${mo(i) ? esc(c.t) : 'Thẻ úp số ' + (i + 1)}">${mo(i) ? esc(c.t) : ''}</button>`).join(''); $('#turn').innerHTML = `${G.c}/${P} cặp, còn <b>${toida - G.turn}</b> lượt lật`; $('#turn').classList.toggle('gap', toida - G.turn <= 4); if (f != null) app.querySelectorAll('#cards button')[f].focus({ preventScroll: true }); };
  put(`<div class="wrap narrow choi"><div class="row"><h1 style="font-size:28px">Lật thẻ</h1><small class="cap">Cấp ${G.lv}</small><span id="turn" class="push"></span><button data-a="endg">Dừng chơi</button></div><p class="loa" id="loa" role="status">Nhìn thật nhanh, thẻ sắp úp lại!</p><div class="cards" id="cards" style="--cot:${cot}"></div></div>`); draw();
  G.to = setTimeout(() => { if (game !== G) return; xem = lock = false; loaNgoai('Tìm hai thẻ đi với nhau nào!'); draw(); }, 2500 + P * 200);
  G.hit = i => { if (lock || open.includes(i) || cs[i].got) return; open.push(i); if (open.length < 2) return draw(i); G.turn++; const [a, b] = open; lock = true;
    if (cs[a].p === cs[b].p) { G.c++; G.n++; cs[a].got = cs[b].got = 1; open = []; lock = false; const t = noi(G, true); t ? sfx.nitro() : sfx.ok(); draw(i); loaNgoai(t ? 'Ba cặp liền, trí nhớ siêu quá! Thêm 2 sao!' : G.c === P - 1 ? 'Còn đúng một cặp!' : 'Đúng một cặp!', t ? 'nong' : ''); if (G.c === P) { lock = true; G.to = setTimeout(() => endGame(`Tìm đủ ${P} cặp!`, `Bé cần ${G.turn} lượt lật. Lần sau thử ít lượt hơn nhé.`, { thang: true }), 900); return; } }
    else { noi(G, false); draw(i); G.to = setTimeout(() => { open = []; lock = false; if (game !== G) return; draw(i); if (G.turn >= toida) endGame('Hết lượt lật rồi!', `Bé tìm được ${G.c} trên ${P} cặp.`, { thang: false }); else if (toida - G.turn <= 4) loaNgoai(`Chỉ còn ${toida - G.turn} lượt lật!`, 'canh'); }, 1100); return; }
    if (G.turn >= toida) { lock = true; G.to = setTimeout(() => endGame('Hết lượt lật rồi!', `Bé tìm được ${G.c} trên ${P} cặp.`, { thang: false }), 900); } };
}

/* ----- Cá sấu lên bờ ----- */
const SAU = [null, { t: 'Dễ', n: 5, muc: [5, 0, 0, 0], du: [3, 0, 0, 0], mo: '5 câu cơ bản', thang: 8 }, { t: 'Trung bình', n: 7, muc: [4, 3, 0, 0], du: [1, 2, 0, 0], mo: '7 câu, có câu phải nghĩ', thang: 12 }, { t: 'Thử thách', n: 10, muc: [3, 3, 3, 1], du: [1, 1, 1, 0], mo: '10 câu tổng hợp', thang: 20 }];
function chonSau() {
  stop(); run = game = null; view = 'sau-chon'; const c = S.sau = { mon: 'toan', cap: 1, nv: 'nam', ...S.sau, ...(S.sau?.moi ? {} : { kieu: 'dau', moi: 1 }) }, doi = doiSau(c.mon, +c.cap), t = tickets(), o = (k, v, h) => `<button data-a="sauChon" data-v="${k}" data-n="${v}" aria-pressed="${String(c[k]) === String(v)}">${h}</button>`;
  put(`<div class="wrap narrow sau-chon"><h1>Cá sấu lên bờ</h1><p>Trả lời đúng để nhảy qua sông. Cá Sấu bơi đuổi theo suốt lúc bé nghĩ, nên phải nhanh và đúng. Bé có 3 lượt.</p>
  <section class="box"><h2>Ai sẽ vượt sông?</h2><div class="chon">${Object.entries(CaSau.NV).map(([k, v]) => o('nv', k, `<svg viewBox="-45 -130 90 136" width="86" height="116" aria-hidden="true">${CaSau.nguoi(k)}</svg>${v.ten}`)).join('')}</div></section>
  <div class="duo"><section class="box"><h2>Chọn môn</h2><div class="chon">${o('mon', 'toan', 'Toán')}${o('mon', 'tieng-viet', 'Tiếng Việt')}</div><h2>Chọn cách chơi</h2><div class="chon cot">${o('kieu', 'dau', '<span>Thi đấu<small>đua với ' + doi.ten + '</small></span>')}${o('kieu', 'duoi', '<span>Rượt đuổi<small>tốc độ ' + tocSau(c.mon, +c.cap) + ' trên 8</small></span>')}${o('kieu', 'cham', '<span>Thong thả<small>không tính giờ</small></span>')}</div></section><section class="box"><h2>Chọn độ khó</h2><div class="chon cot">${[1, 2, 3].map(i => o('cap', i, `<span>${SAU[i].t}<small>${SAU[i].mo}</small></span>`)).join('')}</div></section></div>
  ${c.kieu === 'dau' ? `<section class="box"><h2>Đường đua của bé${doi.cup ? `: ${doi.cup} cúp` : ''}</h2><p>${doi.cup > 7 ? 'Bé đã thắng cả 8 bạn! Giờ bé giữ ngôi vô địch.' : `Sang bờ trước ${doi.ten} để gặp bạn tiếp theo. Mỗi bạn nhanh hơn bạn trước.`}</p><div class="thang-dau">${DOI.map((k, i) => `<span class="${i < doi.cup ? 'thua' : i === doi.bac - 1 ? 'nay' : 'sau'}"><svg viewBox="-62 -78 124 122" aria-hidden="true">${pet(k)}</svg>${PET[k].t}</span>`).join('')}</div></section>` : ''}
  <div class="row"><a class="btn" href="#tro-choi" data-a="back" data-v="tro-choi">Trò khác</a><button class="go push" data-a="sauVao" ${t ? '' : 'disabled'}>${t ? 'Xuống sông thôi! (1 vé)' : 'Hết vé rồi'}</button></div></div>`);
}
function cauSau(mon, cap) {
  const d = SAU[cap], gan = S.gan || [], ngan = q => q.q.length <= 120 && q.opts.every(o => o.length <= 28);
  if (mon === 'toan') { // ưu tiên những ga bé đã học
    const can = [0, 3, 5, 8][cap], da = SUBJ.toan.L.filter(l => mastery(l.id)), gas = [...da, ...SUBJ.toan.L.filter(l => !da.includes(l)).slice(0, Math.max(0, can - da.length))].map(l => l.id);
    const r = ChonCau.chonChoi({ kho: KhoCau.kho, gas, lich: lich(), muc: d.muc.map((x, i) => x + d.du[i]), tranh: gan, loc: c => !c.hinh && c.hoi.length <= 120 && (c.loai === 'nhapSo' || c.sai.length >= 2 && [c.dapAn, ...c.sai].every(o => o.length <= 28)) });
    const qs = r.map(c => { const q = KhoCau.cauHoi(c, 'g'); if (q.type === 'num') { q.type = 'mcq'; q.opts = shuffle([q.ans, ...saiSo(+q.ans).map(String)]); } return q; }), chinh = [], du = [], m = [...d.muc];
    qs.forEach(q => m[q.muc - 1] > 0 ? (m[q.muc - 1]--, chinh.push(q)) : du.push(q)); while (chinh.length < d.n && du.length) chinh.push(du.shift()); return [chinh.sort((a, b) => a.muc - b.muc), du];
  }
  const L = SUBJ[mon].L.filter(l => !l.write), de = ['v1', 'v2', 'v3', 'v4', 'c1', 'c2'], gas = cap === 1 ? L.filter(l => de.includes(l.id)) : cap === 2 ? L : [...L.filter(l => !de.includes(l.id)), ...L.filter(l => de.includes(l.id)).slice(0, 2)];
  const all = shuffle(gas).flatMap(l => make(l.id, 40)).filter(q => q.type === 'mcq' && !q.doc && q.opts.length >= 3 && ngan(q)), dem = {}, k = q => 'v:' + q.l + q.q + q.ans; all.forEach(q => q.k = k(q));
  const xep = all.map(q => [q, gan.lastIndexOf(q.k), dem[q.l] = (dem[q.l] || 0) + 1]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]); return [xep.slice(0, d.n), xep.slice(d.n, d.n + 3)];
}
/* Tốc độ cá sấu 1–8, riêng từng môn và độ khó: thắng nhanh thêm một bậc, thua chậm lại một bậc; ván thong thả không tính */
const vanSau = (m, cap, kieu) => S.log.filter(e => e.k === 'g' && e.g === 'sau' && e.m === m && e.cap === cap && (e.kieu || 'duoi') === kieu && laSo(e.thang));
const tocSau = (m, cap) => vanSau(m, cap, 'duoi').reduce((c, e) => Math.max(1, Math.min(8, c + (e.thang ? 1 : -1))), 1);
/* Thi đấu: thắng bạn này thì gặp bạn sau nhanh hơn, thua thì gặp lại; thua liền mấy ván thì đối thủ chậm đi một chút */
const DOI = ['heo', 'gau', 'voi', 'ech', 'meo', 'tho', 'ho', 'sutu'];
function doiSau(m, cap) { const v = vanSau(m, cap, 'dau'), cup = v.filter(e => e.thang).length, i = Math.min(cup, 7); let thua = 0; for (let k = v.length - 1; k >= 0 && !v[k].thang; k--) thua++; return { k: DOI[i], ten: PET[DOI[i]].t, bac: i + 1, cup, nhip: (.56 - .036 * i) * (1 + Math.min(4, thua) * .08) }; }
const thuSvg = k => `<rect x="-13" y="-8" width="11" height="8" rx="4" fill="${PET[k].m === '#fff' ? PET[k].c : PET[k].m}"/><rect x="2" y="-8" width="11" height="8" rx="4" fill="${PET[k].m === '#fff' ? PET[k].c : PET[k].m}"/><ellipse cy="-20" rx="17" ry="17" fill="${PET[k].c}"/><ellipse cy="-18" rx="10" ry="11" fill="${PET[k].m}"/><path d="M-15-31q15 9 30 0l2 7q-17 9-34 0z" fill="#d4401c"/>${pet(k, 0, -54, .56)}`;
/* Giây cho một câu: phần nghĩ theo mức câu + phần đọc; càng gần bờ càng ngắn, tốc độ càng cao càng ngắn, nhưng luôn đủ để đọc hết câu */
function giayDuoi(q, cap, toc, x) {
  const chu = (q.q.replace(/<[^>]*>/g, '') + q.opts.join('')).length, goc = [0, 8, 9, 10][cap] + (q.muc ? [0, 0, 3, 6, 10][q.muc] : 1) + chu * .14;
  return Math.round(Math.max(5 + chu * .1 + (q.muc > 2 ? 4 : 0), goc * (1 - .2 * x) * (1 - .05 * (toc - 1))));
}
function sau() {
  const G = game, c = { nv: 'nam', ...S.sau }, [chinh, du] = cauSau(G.m, G.lv), d = SAU[G.lv], cham = c.kieu === 'cham', dau = c.kieu === 'dau' ? doiSau(G.m, G.lv) : null, toc = dau ? dau.bac : tocSau(G.m, G.lv); G.toc = cham || dau ? 0 : toc; G.dau = dau; if (cham || dau) G.e.kieu = c.kieu;
  if (chinh.length < d.n) { G.live = 0; G.e.ve = 0; store(); return ask('Chưa đủ câu hỏi', `Kho chỉ còn ${chinh.length} câu phù hợp. Bé chọn môn hoặc độ khó khác nhé.`, 'Chọn lại', chonSau); }
  put('<div class="wrap choi rong"><h1 class="sr">Cá sấu lên bờ</h1><div class="ca-sau" id="cs"></div><button class="cs-dung" data-a="endg">Dừng chơi</button></div>');
  const ban = ['nghe', ...Object.keys(S.prof.own)].slice(0, 3).map((k, i) => `<g>${pet(k, 45 + i * 78, 78, .72)}</g>`).join(''), nho = q => S.gan = [...(S.gan || []).filter(x => x !== (q.ma || q.k)), q.ma || q.k].slice(-60);
  G.cs = CaSau.choi({ goc: $('#cs'), n: d.n, nv: c.nv, ban, giam: matchMedia('(prefers-reduced-motion:reduce)').matches, doiThu: dau && { ten: dau.ten, svg: thuSvg(dau.k), nhip: dau.nhip }, giay: (q, b) => cham ? 0 : giayDuoi(q, G.lv, toc, b / (d.n - 1)), am: { gap: sfx.gap, hong: sfx.no, nhay: x => x ? sfx.nitro() : sfx.hop(), tom: sfx.tom, dung: sfx.ok, sai: sfx.no, thang: sfx.win },
    layCau: b => { const q = chinh[b]?.daHoi ? du.shift() || chinh.find(q => !q.daHoi) : chinh[b]; if (q) { q.daHoi = 1; nho(q); store(); } return q || { ...chinh[b] }; }, xong: r => hetSau(G, r, r.thang) });
}
function hetSau(G, r, thang) {
  if (game !== G) return; G.c = r.dung; G.n = r.hoi; r.kq.forEach(([q, ok]) => { if (!ok) miss({ q: q.q, type: 'mcq', ans: q.ans, opts: q.opts, why: q.why, l: q.l, ...(q.pic ? { pic: q.pic } : {}), ...(q.ma ? { ma: q.ma } : {}) }); });
  const cau = r.kq.filter(x => x[0].ma).map(([q, ok]) => q.ma + 'g' + ok).join(' ');
  if (G.dau && thang !== undefined) {
    const nhat = thang && !r.nhi, { ten, bac, cup } = G.dau, sau = PET[DOI[bac]]?.t;
    return endGame(nhat ? `Bé thắng ${ten}, được 1 cúp!` : thang ? `Về nhì, sát nút ${ten}!` : 'Cá Sấu đuổi kịp mất rồi!', `Bé đúng ngay ${r.dung} trên ${r.hoi} câu. ${nhat ? cup > 7 ? 'Bé giữ vững ngôi vô địch!' : sau ? `Ván sau gặp ${sau}, nhanh hơn đấy!` : 'Bé đã thắng cả 8 bạn, vô địch rồi!' : `Đấu lại với ${ten} nhé${G.free ? '.' : ', lần này không tốn vé.'}`}`, { thang: nhat, sao: r.sao + (nhat ? SAU[G.lv].thang + 5 : thang ? 5 : 2), cau, sai: r.sai });
  }
  endGame(thang ? 'Bé đã sang bờ an toàn!' : thang === false ? 'Cá Sấu chở bé về bờ rồi!' : 'Dừng chơi', thang === false ? `Bé đúng ngay ${r.dung} câu. Chơi lại sẽ có câu hỏi mới.` : `Bé trả lời đúng ngay ${r.dung} trên ${r.hoi} câu.`, { thang, sao: r.sao + (thang ? SAU[G.lv].thang : thang === false ? 2 : 0), cau, sai: r.sai });
}

/* Pháo giấy khi thắng */
function phao(k = 70, x = innerWidth / 2, y = innerHeight * .3) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const d = document.createElement('div'); d.className = 'phao'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = Array.from({ length: k }, (_, i) => { const a = Math.random() * 6.3, r = (k > 50 ? 340 : 150) * (.3 + Math.random()); return `<i style="left:${x}px;top:${y}px;--x:${(Math.cos(a) * r).toFixed()}px;--y:${(Math.sin(a) * r * .7 + (k > 50 ? 180 : 30)).toFixed()}px;--r:${between(200, 900)}deg;background:${['#ffd23f', '#ff6f91', '#4db8ff', '#6cc650', '#b07cf2', '#ff8a3c'][i % 6]};animation-delay:${(Math.random() * .15).toFixed(2)}s"></i>`; }).join(''); document.body.append(d); setTimeout(() => d.remove(), 2200);
}
const banDong = () => pick(['nghe', ...Object.keys(S.prof.own)]);

/* ===== Sự kiện ===== */
function ask(t, p, yes, fn, no = 'Quay lại') { const d = $('#dlg'); d.innerHTML = `<div><h2>${t}</h2><p>${p}</p><div class="row"><button data-d="0">${no}</button><button class="go push" data-d="1">${yes}</button></div></div>`; d.onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; d.close(); if (b.dataset.d === '1') fn(); }; d.showModal(); }
const ACT = {
  sound() { S.mute = !S.mute; store(); head(); if (!S.mute) sfx.ok(); },
  lesson: v => lesson(v), slide: (v, n) => lesson(v, +n), practice: v => guard(() => practice(v)), redo: () => guard(() => practice('redo')),
  exam: (v, n) => guard(() => ask('Bé sẵn sàng chưa?', `${SUBJ[v].t}, ${EX[n].n} câu. Chuẩn bị giấy nháp và bút chì nhé.`, 'Bắt đầu thi', () => exam(v, +n))),
  resume: () => S.run && (S.run.k === 'e' ? drawE() : drawP()), drop: () => ask('Bỏ bài đang làm?', 'Các câu đã làm trong bài này sẽ không được tính.', 'Bỏ bài', () => { S.run = null; store(); show(); }),
  quit() { cong(); store(); goto('nha'); }, nextp: nextP, check, back: v => goto(v),
  eprev() { run.i--; store(); drawE(); }, enext() { run.i++; store(); drawE(); }, ego(v) { run.i = +v; store(); drawE(); },
  submit() { const m = run.qs.filter((q, i) => !full(q, run.a[i])).length; ask('Nộp bài nhé?', m ? `Còn ${m} câu chưa làm xong.` : 'Bé đã làm hết các câu. Nộp rồi thì không sửa được nữa.', 'Nộp bài', grade, 'Xem lại'); },
  en: v => speak(v, 'en'), vi: v => speak(v, 'vi'), play: (v, n) => play(v, n), playFree(v, n) { const d = conLai === v + n; conLai = ''; play(v, n, d); }, endg() { const G = game; if (!G) return; G.cs ? hetSau(G, G.cs.tam()) : endGame('Dừng chơi', `Bé trả lời đúng ${G.c} lần.`); },
  sauMo: chonSau, sauChon(k, v) { S.sau = { ...S.sau, [k]: k === 'cap' ? +v : v }; store(); const y = scrollY; chonSau(); scrollTo(0, y); app.querySelector(`[data-v="${k}"][data-n="${v}"]`)?.focus({ preventScroll: true }); }, sauVao: () => play('sau', S.sau.mon + ':' + S.sau.cap),
  gopt: (v, n, b) => game?.hit(+v, b),
  buy(v) { if (S.prof.own[v] || stars() < PET[v].cost) return; S.prof.own[v] = now(); save('profile'); sfx.toot(); VIEWS['doan-tau'](); toast(`${PET[v].t} đã lên tàu!`); },
  topic(v) { S.draft.i = +v; store(); writing(LESSON.v11); },
  wdone() { const t = $('#essay').value; if (sents(t) < 4) return toast('Bài cần ít nhất 4 câu. Nhớ đặt dấu chấm cuối mỗi câu.'); if (app.querySelectorAll('.check input:not(:checked)').length) return toast('Bé và bố mẹ soát đủ 5 mục rồi đánh dấu nhé.'); addLog({ k: 'w', l: 'v11', c: 1, n: 1, sao: 25, ve: 3, sec: Math.min(1800, Math.round((now() - wt0) / 1000)) }); delete S.draft[S.draft.i || 0]; store(); sfx.win(); toast('Bé viết xong rồi! Nhận 25 sao và 3 vé chơi.'); goto('tieng-viet'); },
  async xuat() { if (!await taiTep(`chuyen-tau-lop-2-${day(now())}.json`, LuuTru.dongGoi({ ...S, run: null }))) return; S.luu = now(); store(); toast('Đã tạo tệp sao lưu. Kiểm tra lại trong ứng dụng Tệp nhé.'); if (view === 'bao-cao' && gateOk) report(); else if (view === 'nha') show(false); },
  taiHong: () => taiTep(`chuyen-tau-ban-loi-${day(now())}.json`, hong.raw), cuuVot: () => khoiPhuc(hong.vot), dungBan(v) { const x = banLuu()[+v]; if (x) khoiPhuc(x.o, x.t); },
  cuuMoi: () => ask('Bắt đầu lại từ đầu?', 'Sao, vé và điểm sẽ về 0. Các bản lưu cũ vẫn được giữ trên máy.', 'Bắt đầu lại', () => { nap(structuredClone(MAU)); hong = null; document.body.classList.remove('cuu'); store(); show(); }),
  dongBao: v => bao(v, ''),
  reset: () => ask('Xoá toàn bộ kết quả?', 'Điểm, sao và hành khách của bé sẽ về 0. Máy giữ lại một bản, có thể khôi phục trong Góc phụ huynh.', 'Xoá hết', () => { if (S.log.length && !ghi(KEY + '-truoc-xoa', JSON.stringify({ t: now(), raw: JSON.stringify(S) }))) return toast('Chưa xoá: máy không đủ chỗ để giữ bản cũ.'); const t = now(); S.prof = { ...S.prof, own: {}, learned: {}, reset: t }; S.log = []; S.wrong = []; S.gan = []; S.run = null; S.draft = {}; save('profile'); show(); })
};
const guard = fn => S.run ? ask('Bé còn bài làm dở', 'Bắt đầu bài mới thì bài làm dở sẽ bị bỏ.', 'Làm bài mới', () => { S.run = null; fn(); }) : fn();
function answer(a, d) {
  if (!run) return; const E = run.k === 'e', q = run.qs[run.i]; if (!E && run.done) return;
  const v = input(q, E ? run.a[run.i] : run.v, a, d); if (E) run.a[run.i] = v; else run.v = v; store();
  if (!E && q.type === 'mcq') return check(); E ? drawE(false) : drawP(false);
  app.querySelector(`[data-a="${a}"][data-v="${d}"]`)?.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const h = e.target.closest('a[href^="#"]:not([data-a])'); if (h) { e.preventDefault(); return goto(h.getAttribute('href').slice(1)); }
  const b = e.target.closest('[data-a]'); if (!b) return; const { a, v, n } = b.dataset; if (b.tagName === 'A') e.preventDefault();
  if (['opt', 'key', 'chip', 'unchip'].includes(a)) return answer(a, v); ACT[a]?.(v, n, b);
});
document.addEventListener('keydown', e => {
  if (!run || e.target.matches('input,textarea') || $('#dlg').open || e.metaKey || e.ctrlKey) return; const E = run.k === 'e', q = run.qs[run.i];
  if (q.type === 'num' && (/^\d$/.test(e.key) || e.key === 'Backspace')) { e.preventDefault(); answer('key', e.key === 'Backspace' ? 'del' : e.key); }
  else if (e.key === 'Enter' && q.type === 'num') { if (!E && run.done) { if (!e.target.matches('button')) nextP(); } else if (E ? run.i < run.qs.length - 1 : full(q, run.v)) { e.preventDefault(); E ? ACT.enext() : check(); } }
});
document.addEventListener('input', e => {
  if (e.target.id === 'essay') { S.draft[S.draft.i || 0] = e.target.value; store(); count(); }
  if (e.target.id === 'nm') { S.prof.name = e.target.value.trim(); S.prof.nameT = now(); save('profile'); }
  if (e.target.id === 'slow') { S.slow = e.target.checked; store(); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'tep') return; const f = e.target.files[0]; if (!f) return; const g = LuuTru.moGoi(await f.text().catch(() => '')); e.target.value = ''; g ? khoiPhuc(g.data, g.t) : toast('Tệp này không phải bản sao lưu của Chuyến tàu lớp 2.'); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'gate') { if (+$('#gv').value === gk) { gateOk = true; report(); } else { toast('Chưa đúng, thử phép tính khác nhé.'); gate(); } } });
addEventListener('hashchange', () => { if (location.hash !== '#bao-cao') gateOk = false; show(); });
addEventListener('pagehide', () => { cong(); store(); if (doc(TAB) === MA) try { localStorage.removeItem(TAB); } catch {} });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
addEventListener('storage', e => { if (e.key === TAB && e.newValue && e.newValue !== MA) nhuong(); });
ghi(TAB, MA);
if (kenh) { kenh.onmessage = e => { if (e.data?.a === 'chao' && e.data.id !== MA) { kenh.postMessage({ a: 'co', id: e.data.id }); nhuong(); } else if (e.data?.a === 'co' && e.data.id === MA) bao('tab', '<b>App đang mở ở hai tab.</b> Tab kia đã tạm khoá để không ghi đè kết quả. Nên đóng tab kia.', ['dongBao', 'Đã hiểu']); }; kenh.postMessage({ a: 'chao', id: MA }); }
navigator.storage?.persist?.().catch(() => {});
if (THU) $('.brand').insertAdjacentHTML('beforeend', '<small>bản chạy thử</small>');
show(); connect(); KhoCau.nap(PB).then(ok => { if (ok && !run && !game && view === 'nha' && !hong && !khoa && !$('#dlg').open) show(false); });
}

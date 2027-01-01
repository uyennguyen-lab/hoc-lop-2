/* LƯU TRỮ: đọc, kiểm tra, gộp và sao lưu kết quả của bé. Không có giao diện ở đây.
   Nguyên tắc: không bao giờ ghi đè dữ liệu chưa đọc được, không xoá bản cũ khi chưa chép lại. */
const LuuTru = (() => {
  const so = x => typeof x === 'number' && Number.isFinite(x), vat = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const mucOk = e => vat(e) && typeof e.id === 'string' && so(e.t) && so(e.c) && so(e.n) && ['p', 'e', 'g', 'w', 'r'].includes(e.k) && (e.by == null || vat(e.by) && Object.values(e.by).every(x => Array.isArray(x) && so(x[0]) && so(x[1]))) && (e.sec == null || so(e.sec));
  const hopLe = o => vat(o) && vat(o.prof) && Array.isArray(o.log) && o.log.every(mucOk) && (o.prof.own == null || vat(o.prof.own));
  const doc = raw => { try { return JSON.parse(raw); } catch { return null; } };
  /* Phần còn đọc được của một bản hỏng */
  const vot = o => vat(o) && Array.isArray(o.log) ? { ...o, prof: vat(o.prof) ? { ...o.prof, own: vat(o.prof.own) ? o.prof.own : {} } : { name: '', own: {} }, log: o.log.filter(mucOk), run: null, wrong: [] } : null;
  /* Gộp nhật kí theo mã. Giữ nguyên đối tượng của a vì màn hình đang dùng nó */
  function gopLog(a, b) {
    const m = new Map(a.map(e => [e.id, e]));
    b.forEach(e => { const x = m.get(e.id); if (!x) m.set(e.id, e); else if ((e.c || 0) + (e.sec || 0) > (x.c || 0) + (x.sec || 0)) Object.assign(x, e); });
    return [...m.values()].sort((x, y) => x.t - y.t);
  }
  function gopProf(a, b, reset) {
    const t = (b.nameT || 0) > (a.nameT || 0) ? b : a, p = { ...b, ...a, name: String(t.name || ''), nameT: t.nameT || 0, reset };
    for (const k of ['own', 'learned']) p[k] = Object.fromEntries(Object.entries({ ...(b[k] || {}), ...(a[k] || {}) }).filter(([, v]) => v >= reset || !reset));
    return p;
  }
  /* Hai tab: lần xoá mới nhất có hiệu lực */
  const gop = (a, b) => { const r = Math.max(a.prof.reset || 0, b.prof.reset || 0); return { ...a, prof: gopProf(a.prof, b.prof, r), log: gopLog(a.log, b.log).filter(e => e.t >= r) }; };
  /* Khôi phục: cộng thêm bản sao lưu, không bỏ kết quả đang có */
  const la = q => JSON.stringify([q.q, q.ans, q.pic]), xau = q => /<\s*(script|iframe|object|embed|link|meta|img|form|base)|\son\w+\s*=|javascript:/i.test(JSON.stringify(q).replace(/\\[nt]/g, ' '));
  const cauOk = q => vat(q) && typeof q.q === 'string' && typeof q.ans === 'string' && typeof q.l === 'string' && typeof q.why === 'string' && ['mcq', 'num', 'order'].includes(q.type) && (q.type === 'num' || Array.isArray(q.opts)) && !xau(q);
  function phucHoi(a, b, pets) {
    const own = Object.fromEntries(Object.entries(b.prof.own || {}).filter(([k, v]) => pets.includes(k) && so(v))), co = new Set((a.wrong || []).map(la));
    const reset = Math.min(a.prof.reset || 0, b.prof.reset || 0);
    return { ...a, prof: gopProf(a.prof, { ...b.prof, own }, reset), log: gopLog(a.log, b.log), wrong: [...(Array.isArray(b.wrong) ? b.wrong : []).filter(q => cauOk(q) && !co.has(la(q))), ...(a.wrong || [])].slice(-30), draft: { ...(vat(b.draft) ? b.draft : {}), ...a.draft } };
  }
  const dongGoi = S => JSON.stringify({ app: 'tau-lop-2', v: 1, t: Date.now(), data: S });
  const moGoi = txt => { const o = doc(txt), d = o?.app === 'tau-lop-2' ? o.data : o; return hopLe(d) ? { t: so(o.t) ? o.t : 0, data: d } : null; };
  return { doc, hopLe, vot, gop, phucHoi, dongGoi, moGoi };
})();
if (typeof module !== 'undefined') module.exports = LuuTru;

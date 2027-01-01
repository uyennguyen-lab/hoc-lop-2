/* CHỌN CÂU: nhớ lịch sử từng câu, chọn bài luyện, ra đề thi. Không có giao diện, không tự tạo câu.
   Lịch sử đọc lại từ nhật kí: mỗi bài ghi cau:'t2.031m1 t2.007l0' = mã câu + vai (m mới, l luyện lại, k kiểm tra, g trò chơi) + đúng 1/sai 0 */
const ChonCau = (() => {
  const NGHI = [0, 1, 3, 7, 14, 30], NGHI_THI = 30; // số ngày nghỉ theo bậc thuộc bài; câu thi nghỉ 30 ngày
  const ngay = t => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const mo = s => String(s).split(' ').map(x => /^([a-z]\d+)\.(\d{3})([mlkg])([01])$/.exec(x)).filter(Boolean).map(m => ({ ma: m[1] + '.' + m[2], ga: m[1], vai: m[3], ok: m[4] === '1' }));

  function lichSu(log) {
    const st = new Map(), luot = {};
    for (const e of log) {
      if (typeof e.cau !== 'string') continue; const theoGa = {};
      for (const { ma, ga, vai, ok } of mo(e.cau)) {
        const s = st.get(ma) || { lan: 0, dung: 0, bac: 0, cuoi: 0, tang: -1, canOn: false, thi: 0, thiSai: 0 }; st.set(ma, s);
        s.lan++; if (ok) s.dung++;
        if (vai === 'k') { s.thi = e.t; s.thiSai = ok ? 0 : e.t; continue; } // câu kiểm tra không tính vào việc luyện
        (theoGa[ga] ||= []).push(ma); s.cuoi = e.t;
        if (!ok) { s.bac = Math.max(0, s.bac - 2); s.canOn = true; }
        else if (vai !== 'g' && s.tang !== ngay(e.t)) { s.bac = Math.min(5, s.bac + 1); s.tang = ngay(e.t); if (s.bac >= 2) s.canOn = false; } // mỗi ngày lên tối đa một bậc
      }
      for (const g in theoGa) (luot[g] ||= []).push(theoGa[g]);
    }
    return { st, luot };
  }
  const denHan = (s, nay) => !s?.cuoi || ngay(nay) >= ngay(s.cuoi) + NGHI[s.bac];
  const tron = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const yeu = (cau, st, nay) => new Set(cau.filter(c => { const s = st.get(c.ma); return s?.thiSai && ngay(nay) - ngay(s.thiSai) < 30; }).map(c => c.kiNang));

  /* Bài luyện một ga. con: số câu hôm nay còn dùng được; ít hơn n thì báo, không lấy câu vừa làm để bù */
  const TI_LE = [[5, 3, 2, 0], [3, 4, 2, 1], [2, 3, 3, 2]];
  function chonLuyen({ cau, lich, ga, nay = Date.now(), n = 10, kha = 0, rnd = Math.random }) {
    const { st, luot } = lich, L = luot[ga] || [], gan = new Set(L.slice(-2).flat()), vua = new Set(L.slice(-1).flat()), s = c => st.get(c.ma);
    const ds = tron(cau.filter(c => c.kho === 'luyen'), rnd), kn = yeu(cau, st, nay);
    const sai = ds.filter(c => s(c)?.canOn && !vua.has(c.ma) && denHan(s(c), nay)).sort((a, b) => s(a).bac - s(b).bac || s(a).cuoi - s(b).cuoi);
    const on = ds.filter(c => s(c)?.lan && !s(c).canOn && !gan.has(c.ma) && denHan(s(c), nay)).sort((a, b) => (ngay(s(a).cuoi) + NGHI[s(a).bac]) - (ngay(s(b).cuoi) + NGHI[s(b).bac]));
    const moi = ds.filter(c => !s(c)?.lan).sort((a, b) => kn.has(b.kiNang) - kn.has(a.kiNang));
    const da = ds.filter(c => s(c)?.lan), tb = da.length >= 10 ? da.reduce((t, c) => t + s(c).bac, 0) / da.length : kha >= .85 ? 1 : 0, can = [...TI_LE[tb < 1 ? 0 : tb < 2.5 ? 1 : 2]];
    const ra = [], ho = new Set(), dem = {}; let chatKn = true, chatHo = true;
    const duoc = c => !ra.some(x => x.c === c) && !(chatHo && ho.has(c.ho)) && !(chatKn && (dem[c.kiNang] || 0) >= 3);
    const them = (c, vai) => { ra.push({ c, vai }); ho.add(c.ho); dem[c.kiNang] = (dem[c.kiNang] || 0) + 1; can[c.muc - 1]--; };
    const lay = (a, vai, k) => { for (const c of a) { if (k <= 0 || ra.length >= n) return; if (duoc(c)) { them(c, vai); k--; } } };
    const layMoi = k => { while (k-- > 0 && ra.length < n) { const m = [1, 2, 3, 4].sort((a, b) => can[b - 1] - can[a - 1]).find(m => moi.some(c => c.muc === m && duoc(c))); if (!m) return; them(moi.find(c => c.muc === m && duoc(c)), 'm'); } };
    lay(sai, 'l', 3); layMoi(5);
    for (let v = 0; v < 3 && ra.length < n; v++) { if (v) chatKn = false; if (v > 1) chatHo = false; lay(on, 'l', n); layMoi(n); lay(sai, 'l', n); }
    return { cau: ra.sort((a, b) => a.c.muc - b.c.muc), con: sai.length + on.length + moi.length };
  }

  /* Câu cần ôn ở mọi ga đã học: từng sai và hôm nay chưa làm đúng lại */
  const canOn = (kho, lich, nay = Date.now()) => Object.values(kho).flat().filter(c => { const s = lich.st.get(c.ma); return c.kho === 'luyen' && s?.canOn && (nay === Infinity || denHan(s, nay)); }).sort((a, b) => lich.st.get(a.ma).cuoi - lich.st.get(b.ma).cuoi);

  /* Ma trận đề Toán: [nhận biết, thông hiểu, vận dụng, nâng cao] theo mạch kiến thức */
  const SO = ['t6', 't7'], TINH = ['t14', 't15', 't13'], NHAN = ['t1', 't2', 't3', 't4'], HINH = ['t5', 't8', 't11'], TK = ['t12'];
  const DE = [
    [[SO, [1, 1, 0, 0]], [TINH, [1, 1, 1, 0]], [NHAN, [1, 1, 0, 0]], [HINH, [1, 0, 0, 1]], [TK, [1, 0, 0, 0]]],
    [[SO, [2, 2, 1, 0]], [NHAN, [3, 2, 1, 1]], [['t5'], [1, 1, 1, 0]]],
    [[SO, [2, 2, 1, 0]], [TINH, [2, 1, 1, 1]], [NHAN, [2, 1, 1, 0]], [HINH, [1, 1, 1, 1]], [TK, [1, 1, 0, 0]]]
  ];
  function raDe({ kho, lich, de, nay = Date.now(), rnd = Math.random }) {
    const mt = DE[de], n = mt.reduce((a, x) => a + x[1].reduce((p, q) => p + q, 0), 0), ra = [], ho = new Set(), kn = {}, gd = {};
    const nghi = c => { const t = lich.st.get(c.ma)?.thi; return !t || ngay(nay) - ngay(t) >= NGHI_THI; };
    const gas = [...new Set(mt.flatMap(x => x[0]))], ds = Object.fromEntries(gas.map(g => [g, tron((kho[g] || []).filter(c => c.kho === 'thi' && nghi(c)), rnd)]));
    const lay = (gs, m) => { // trải đều các ga và kĩ năng
      const a = gs.flatMap(g => ds[g].filter(c => (!m || c.muc === m) && !ra.includes(c) && !ho.has(c.ho))).sort((a, b) => (gd[a.ga] || 0) - (gd[b.ga] || 0) || (kn[a.kiNang] || 0) - (kn[b.kiNang] || 0));
      const c = a[0]; if (!c) return false; ra.push(c); ho.add(c.ho); gd[c.ga] = (gd[c.ga] || 0) + 1; kn[c.kiNang] = (kn[c.kiNang] || 0) + 1; return true;
    };
    const thieu = []; let lech = 0;
    mt.forEach(([gs, k]) => k.forEach((x, i) => { while (x-- > 0) if (!lay(gs, i + 1)) thieu.push([gs, i + 1]); }));
    thieu.forEach(([gs, m]) => { if (lay(gs) || lay(gas, m) || lay(gas)) lech++; });
    return { cau: ra.sort((a, b) => gas.indexOf(a.ga) - gas.indexOf(b.ga)), n, lech };
  }

  /* Câu cho trò chơi: đúng mức, ưu tiên câu lâu chưa gặp, không lấy câu của hai lượt chơi trước */
  function chonChoi({ kho, gas, lich, muc, loc = () => true, tranh = [], rnd = Math.random }) {
    const T = new Set(tranh), ds = tron(gas.flatMap(g => kho[g] || []).filter(c => c.kho === 'luyen' && loc(c)), rnd).sort((a, b) => T.has(a.ma) - T.has(b.ma) || (lich.st.get(a.ma)?.cuoi || 0) - (lich.st.get(b.ma)?.cuoi || 0));
    const ra = [], ho = new Set(), gd = {};
    muc.forEach((k, i) => { while (k-- > 0) { const a = [i + 1, i, i + 2, i - 1, 1, 2, 3].map(m => ds.filter(c => c.muc === m && !ra.includes(c) && !ho.has(c.ho) && !T.has(c.ma))).find(a => a.length) || ds.filter(c => !ra.includes(c)); if (!a.length) return; const it = Math.min(...a.map(c => gd[c.ga] || 0)), c = a.find(c => (gd[c.ga] || 0) === it); ra.push(c); ho.add(c.ho); gd[c.ga] = it + 1; } });
    return ra;
  }
  const tinhHinh = (cau, lich) => { const a = cau.filter(c => c.kho === 'luyen').map(c => lich.st.get(c.ma)); return { moi: a.filter(s => !s?.lan).length, dang: a.filter(s => s?.lan && s.bac < 3).length, thuoc: a.filter(s => s?.bac >= 3).length, sai: a.filter(s => s?.canOn).length }; };
  return { lichSu, chonLuyen, canOn, raDe, chonChoi, tinhHinh, mo, ngay, DE };
})();
if (typeof module !== 'undefined') module.exports = ChonCau;

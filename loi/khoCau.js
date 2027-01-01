/* KHO CÂU: nạp tệp câu hỏi của từng ga, vẽ hình minh hoạ, đổi thành câu hỏi cho màn hình làm bài */
const KhoCau = (() => {
  const GA = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't11', 't12', 't13', 't14', 't15'], GOC = 'noiDung/lop2-kntt-hk2/toan/';
  const kho = {}, theoMa = new Map();
  const hop = (w, h, s, nhan, x = '') => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${nhan}" ${x}>${s}</svg>`;
  const net = (d, x = '') => `<path d="${d}" fill="none" stroke="#1f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const diem = (x, y, t, dy = -14) => `<circle cx="${x}" cy="${y}" r="6" fill="#d4401c"/><text x="${x}" y="${y + dy}" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${t}</text>`;
  const chu = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${t}</text>`;
  const but = (x0, x1, y) => `<path d="M${x0} ${y}h${x1 - x0 - 22}v20h${-(x1 - x0 - 22)}z" fill="#ffc21a"/><path d="M${x1 - 22} ${y}l22 10-22 10z" fill="#f6d9c2"/><path d="M${x1 - 8} ${y + 6.4}l8 3.600-8 3.600z" fill="#10243f"/><path d="M${x0} ${y}h12v20h-12z" fill="#e8552f"/>`;
  const HINH = {
    groups, blocks, clock, solid, column, picto: (...r) => picto(r), hang: s => `<div class="emo nho">${s}</div>`,
    tien: (...a) => a.map(note).join(''),
    duong(k, i) {
      const S = { 'Đoạn thẳng': [diem(40, 70, 'A') + diem(260, 50, 'B') + net('M40 70L260 50'), diem(50, 40, 'M') + diem(250, 90, 'N') + net('M50 40L250 90')], 'Đường thẳng': [net('M0 88L300 36') + diem(95, 71.5, 'A') + diem(205, 52.5, 'B'), net('M0 40L300 92') + diem(90, 55.6, 'C') + diem(210, 76.4, 'D')], 'Đường cong': [net('M20 90C80-20 150 150 280 40'), net('M20 50C90 140 190-20 280 80')], 'Đường gấp khúc': [net('M20 95L95 25L175 95L280 35'), net('M20 35L110 95L180 25L280 90')] };
      return hop(300, 120, S[k][i], 'Hình vẽ một đường');
    },
    diem(i, a, b, c, d) { const y = x => [70, 100 - x * .2, 40 + x * .2][i], X = [45, 145, 255], D = [[195, 120], [95, 40], [200, 34]][i]; return hop(300, 140, `<path d="M5 ${y(5)}L295 ${y(295)}" stroke="#1f6fd6" stroke-width="3"/>` + [a, b, c].map((t, j) => diem(X[j], y(X[j]), t)).join('') + diem(D[0], D[1], d), 'Bốn điểm, trong đó có ba điểm nằm trên một đường thẳng'); },
    phang: k => hop(200, 130, k === 'tứ giác' ? net('M35 105L60 25L150 15L175 110z') : net('M30 112L95 15L175 100z'), 'Một hình phẳng', 'style="width:210px"'),
    gapKhuc: (a, b, c) => hop(340, 150, net('M25 115L110 40L215 110L315 35') + diem(25, 115, 'A', 28) + diem(110, 40, 'B') + diem(215, 110, 'C', 28) + diem(315, 35, 'D') + chu(42, 68, a) + chu(182, 66, b) + chu(292, 92, c), 'Đường gấp khúc ABCD'),
    gapKhuc2: (a, b) => hop(320, 150, net('M25 110L150 35L295 105') + diem(25, 110, 'A', 28) + diem(150, 35, 'B') + diem(295, 105, 'C', 28) + chu(66, 62, a) + chu(242, 58, b), 'Đường gấp khúc ABC'),
    zigzag(n) { let d = 'M20 95'; const w = 260 / n; for (let i = 1; i <= n; i++) d += `L${20 + i * w} ${i % 2 ? 25 : 95}`; return hop(300, 120, net(d) + d.slice(1).split('L').map(p => `<circle cx="${p.split(' ')[0]}" cy="${p.split(' ')[1]}" r="6" fill="#d4401c"/>`).join(''), 'Đường gấp khúc'); },
    dayKhoi: (...a) => `<div class="day-khoi">${a.map(solid).join('')}</div>`,
    chiaO: n => hop(300, 120, net('M20 15H280V105H20z') + [...Array(n - 1)].map((_, i) => net(`M${20 + 260 / n * (i + 1)} 15V105`)).join(''), 'Hình chữ nhật chia thành nhiều phần'),
    diemTrenDoan(n) { const X = [...Array(n)].map((_, i) => 30 + i * 240 / (n - 1)); return hop(300, 80, net('M30 50H270') + X.map((x, i) => diem(x, 50, 'ABCD'[i])).join(''), 'Các điểm trên một đoạn thẳng'); },
    tiaSo(a, b, n, i) { const X = j => 30 + j * 62; return hop(400, 84, `<path d="M12 34H385" stroke="currentColor" stroke-width="3"/><path d="M382 26l14 8-14 8z" fill="currentColor"/>` + [...Array(n)].map((_, j) => `<path d="M${X(j)} 24v20" stroke="currentColor" stroke-width="3"/>` + (j === i ? `<rect x="${X(j) - 20}" y="48" width="40" height="32" rx="8" fill="#ffd23f"/><text x="${X(j)}" y="71" text-anchor="middle" font-size="21" font-weight="700" fill="#10243f">?</text>` : chu(X(j), 70, a + b * j))).join(''), 'Tia số', 'style="width:480px"'); },
    thuoc(a, b) { const X = i => 20 + i * 33; let s = ''; for (let i = 0; i <= 12; i++) s += `<path d="M${X(i)} 62v16" stroke="#10243f" stroke-width="2"/>${i < 12 ? `<path d="M${X(i) + 16.5} 62v9" stroke="#10243f"/>` : ''}<text x="${X(i)}" y="98" text-anchor="middle" font-size="16" font-weight="700" fill="#10243f">${i}</text>`; return hop(436, 118, `<path d="M${X(a)} 20V62M${X(b)} 20V62" stroke="#d4401c" stroke-width="2" stroke-dasharray="4 4"/><rect x="6" y="62" width="424" height="48" rx="6" fill="#ffe9a8" stroke="#c99700" stroke-width="2"/>${s}${but(X(a), X(b), 26)}<text x="420" y="82" text-anchor="end" font-size="0">cm</text>`, 'Cái bút đặt trên thước xăng-ti-mét', 'style="width:500px"'); },
    lich(t, n) { const o = [...Array(t).fill(''), ...Array.from({ length: n }, (_, i) => i + 1)]; return `<div class="lich" role="img" aria-label="Tờ lịch tháng">${['Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'CN'].map(x => `<b>${x}</b>`).join('')}${o.map(x => `<span>${x}</span>`).join('')}</div>`; }
  };
  const ve = h => h ? HINH[h[0]](...h.slice(1)) : '';
  const THU_TU = [['>', '<', '='], ['Chắc chắn', 'Có thể', 'Không thể']]; // các lựa chọn luôn đứng theo thứ tự này
  function cauHoi(c, vai) {
    const q = { ma: c.ma, l: c.ga, q: c.hoi, type: c.loai === 'nhapSo' ? 'num' : 'mcq', ans: c.dapAn, why: c.loiGiai, muc: c.muc, vai };
    if (c.hinh) q.pic = ve(c.hinh);
    if (q.type === 'mcq') { const a = [c.dapAn, ...c.sai]; q.opts = THU_TU.find(t => a.length === t.length && a.every(x => t.includes(x))) || shuffle(a); }
    return q;
  }
  const hopLe = k => Array.isArray(k?.cau) && k.cau.length > 0 && k.cau.every(c => /^l2\.toan\.t\d+\.\d{3}$/.test(c.id) && c.hoi && c.dapAn && c.loiGiai && c.muc >= 1 && c.muc <= 4 && (c.loai === 'nhapSo' || Array.isArray(c.sai)));
  let dang = null;
  async function nap1(g, v) {
    const r = await fetch(`${GOC}${g}.json?v=${v}`); if (!r.ok) throw Error(g); const k = await r.json(); if (!hopLe(k)) throw Error(g);
    kho[g] = k.cau.map(c => ({ ...c, ga: g, ma: c.id.slice(8) })); kho[g].forEach(c => theoMa.set(c.ma, c));
  }
  /* Chỉ nạp ga còn thiếu; lỗi mạng thì lần gọi sau thử lại */
  const nap = v => dang ||= Promise.allSettled(GA.filter(g => !kho[g]).map(g => nap1(g, v))).then(() => { dang = null; return GA.every(g => kho[g]); });
  return { GA, kho, theoMa, nap, cauHoi, ve, co: g => !!kho[g], du: () => GA.every(g => kho[g]), laGa: g => GA.includes(g) };
})();

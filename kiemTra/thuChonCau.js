/* Mô phỏng nhiều bé học nhiều ngày để soát phần chọn câu: node kiemTra/thuChonCau.js */
const fs = require('fs'), path = require('path'), C = require('../loi/chonCau.js');
const D = path.join(__dirname, '../noiDung/lop2-kntt-hk2/toan'), kho = {};
for (const f of fs.readdirSync(D)) { const g = f.slice(0, -5); kho[g] = JSON.parse(fs.readFileSync(path.join(D, f))).cau.map(c => ({ ...c, ga: g, ma: c.id.slice(8) })); }
let loi = 0; const sai = m => { loi++; if (loi < 15) console.log('LỖI', m); }, T0 = new Date(2027, 0, 4, 18).getTime(), N = 864e5;
const ghi = (log, t, a, p, vai) => log.push({ t, cau: a.map(x => (x.c || x).ma + (x.vai || vai) + (Math.random() < p ? 1 : 0)).join(' ') });
for (const moiNgay of [1, 2, 3]) {
  let thieu = 0, tong = 0, lapLai = 0;
  for (const ga in kho) for (let b = 0; b < 12; b++) {
    const log = []; let truoc = [];
    for (let d = 0; d < 21; d++) for (let k = 0; k < moiNgay; k++) {
      const nay = T0 + d * N + k * 6e5, lich = C.lichSu(log), r = C.chonLuyen({ cau: kho[ga], lich, ga, nay }); tong++;
      if (r.cau.length < 10) thieu++; if (r.cau.length < Math.min(10, r.con)) sai(ga + ' lấy thiếu dù kho còn');
      if (new Set(r.cau.map(x => x.c.ma)).size !== r.cau.length) sai('trùng câu trong bài');
      for (const { c, vai } of r.cau) { const s = lich.st.get(c.ma); if (c.kho !== 'luyen') sai('lộ câu thi'); if ((vai === 'm') !== !s?.lan) sai('nhãn mới/cũ sai'); if (truoc.includes(c.ma)) { lapLai++; sai('lặp câu của lượt ngay trước'); } }
      const m = r.cau.map(x => x.c.muc); if (m.some((x, i) => i && x < m[i - 1])) sai('không đi từ dễ đến khó');
      truoc = r.cau.map(x => x.c.ma); if (r.cau.length) ghi(log, nay, r.cau, .75);
    }
  }
  console.log(`${moiNgay} lượt/ngày một ga, 21 ngày: ${thieu}/${tong} lượt còn dưới 10 câu`);
}
{ // câu sai phải quay lại, câu thuộc phải giãn ra
  const ga = 't2', log = []; let gapSai = 0, gapDung = 0, a = kho[ga].filter(c => c.kho === 'luyen'), x = a[0].ma, y = a[1].ma;
  for (let b = 0; b < 300; b++) { const log = [{ t: T0, cau: x + 'm0 ' + y + 'm1' }, { t: T0 + N, cau: a[9].ma + 'm1' }, { t: T0 + N, cau: a[10].ma + 'm1' }], r = C.chonLuyen({ cau: kho[ga], lich: C.lichSu(log), ga, nay: T0 + 2 * N }); gapSai += r.cau.some(z => z.c.ma === x); gapDung += r.cau.some(z => z.c.ma === y); }
  console.log(`Câu sai quay lại: ${gapSai}/300, câu đúng: ${gapDung}/300`); if (gapSai < 300) sai('câu sai không được ưu tiên');
  const L = []; for (let i = 0; i < 5; i++) L.push({ t: T0 + [0, 1, 4, 11, 25][i] * N, cau: y + 'l1' }); const s = C.lichSu(L).st.get(y); if (s.bac !== 5) sai('bậc sai ' + s.bac);
  L.push({ t: T0 + 26 * N, cau: y + 'k0' }); if (C.lichSu(L).st.get(y).bac !== 5) sai('câu thi làm đổi bậc');
  if (C.lichSu([{ t: T0, cau: x + 'l1' }, { t: T0 + 1, cau: x + 'l1' }]).st.get(x).bac !== 1) sai('lên hai bậc trong một ngày');
  if (C.lichSu([{ t: T0, cau: 'rác <b> t2.9 t99.001m1' }, { t: T0 }, { t: T0, cau: 5 }]).st.size !== 1) sai('nhật kí lạ');
}
for (const [de, n] of [[0, 10], [1, 15], [2, 20]]) { // thi liên tục trong 30 ngày
  let du = [], lech1 = 0; for (let b = 0; b < 200; b++) { const log = [], da = new Set(); let k = 0; for (; k < 60; k++) { const r = C.raDe({ kho, lich: C.lichSu(log), de, nay: T0 + k * 36e5 }); if (!k && r.lech) lech1++; if (new Set(r.cau).size !== r.cau.length) sai('đề trùng câu'); for (const c of r.cau) { if (c.kho !== 'thi') sai('đề lấy câu luyện'); if (da.has(c.ma)) sai('đề lặp câu trong 30 ngày'); da.add(c.ma); } if (r.cau.length < n) break; if (r.n !== n) sai('ma trận'); ghi(log, T0 + k * 36e5, r.cau, .8, 'k'); } du.push(k); }
  console.log(`Đề ${n} câu: trong 30 ngày ra được ${Math.min(...du)}–${Math.max(...du)} đề không lặp câu; đề đầu lệch ma trận ${lech1}/200`);
  if (lech1) sai('đề đầu lệch ma trận');
}
console.log(loi ? loi + ' lỗi' : 'Phần chọn câu đạt'); process.exitCode = loi ? 1 : 0;

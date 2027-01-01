/* Soát kho câu: node kiemTra/soatKho.js */
const fs = require('fs'), path = require('path');
const { khoaCau } = require('./taoKho.js'), { soNho } = require('../noi-dung.js');
const D = path.join(__dirname, '../noiDung/lop2-kntt-hk2/toan'), CAN = { 1: [26, 6], 2: [19, 5], 3: [13, 3], 4: [6, 2] };
let loi = 0, tong = 0; const ids = new Set(), bao = (c, s) => { loi++; console.log('LỖI', c.id || c, s); };
const tinh = s => { // tính từ trái sang phải, nhân chia trước
  const t = s.replace(/\s/g, '').match(/\d+|[+−×:]/g); if (!t) return NaN; const a = [+t[0]], o = [];
  for (let i = 1; i < t.length; i += 2) { const x = +t[i + 1]; if (t[i] === '×') a.push(a.pop() * x); else if (t[i] === ':') a.push(a.pop() / x); else { o.push(t[i]); a.push(x); } }
  return a.reduce((s, x, i) => i ? (o[i - 1] === '+' ? s + x : s - x) : x);
};
for (const f of fs.readdirSync(D)) {
  const k = JSON.parse(fs.readFileSync(path.join(D, f))), co = new Set(), dem = {};
  if (k.cau.length !== 80) bao(f, 'không đủ 80');
  for (const c of k.cau) {
    tong++; if (ids.has(c.id)) bao(c, 'trùng mã'); ids.add(c.id);
    const kh = c.hoi + JSON.stringify(c.hinh || '') + (c.luaChon || c.sai || []).join(); if (co.has(kh)) bao(c, 'trùng câu: ' + c.hoi); co.add(kh);
    (dem[c.muc] ||= [0, 0])[c.kho === 'thi' ? 1 : 0]++;
    for (const t of ['chuDe', 'bai', 'kiNang', 'ho', 'muc', 'hoi', 'dapAn', 'loiGiai']) if (!c[t]) bao(c, 'thiếu ' + t);
    if (c.loai === 'nhapSo' ? !/^\d{1,4}$/.test(c.dapAn) : c.sai.includes(c.dapAn) || c.sai.length < 2 || new Set(c.sai).size !== c.sai.length) bao(c, 'đáp án/lựa chọn: ' + c.dapAn + ' | ' + c.sai);
    const txt = [c.hoi, c.loiGiai, c.dapAn, ...(c.sai || [])].join(' | ');
    for (const n of txt.match(/\d+/g) || []) if (+n > 1000) bao(c, 'số > 1000: ' + n);
    if (/undefined|NaN|null|-\d/.test(txt)) bao(c, txt);
    // mọi đẳng thức trong lời giải phải đúng, phép cộng trừ không nhớ quá một lượt
    for (const m of c.loiGiai.matchAll(/\d+(?: [+−×:] \d+)+(?= =| bằng)/g)) { const sau = c.loiGiai.slice(m.index + m[0].length).match(/^(?: =| bằng) ((?:\d+)(?: [+−×:] \d+)*)/); if (sau && tinh(m[0]) !== tinh(sau[1])) bao(c, 'sai phép tính: ' + m[0] + ' = ' + sau[1]); }
    for (const m of txt.matchAll(/(\d+) ([+−]) (\d+)/g)) if (soNho(+m[1], m[2], +m[3]) > 1 && !/Không cần tính/.test(c.hoi)) bao(c, 'nhớ hơn một lượt: ' + m[0]);
    // đáp án phải xuất hiện trong lời giải
    if (c.loai === 'nhapSo' && !new RegExp('(^|\\D)' + c.dapAn + '(\\D|$)').test(c.loiGiai) ) bao(c, 'lời giải không nêu đáp án ' + c.dapAn + ': ' + c.hoi + ' → ' + c.loiGiai);
    const h = c.hoi.match(/^([\d +−×:]+) = \?/); if (h && tinh(h[1]) !== +c.dapAn) bao(c, 'sai đáp án ' + c.hoi);
  }
  for (const m in CAN) if (String(dem[m]) !== String(CAN[m])) bao(f, `mức ${m}: ${dem[m]}`);
}
console.log(`Đã soát ${tong} câu, ${loi} lỗi`); process.exitCode = loi ? 1 : 0;

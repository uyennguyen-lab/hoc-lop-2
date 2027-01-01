// Chạy: node kiem-tra.js — soát đáp án hàng loạt
const { soNho, quaNho, quaMuc, make, makeExam, LESSON, SUBJ, docSo, setVoice } = require('./noi-dung.js');
let n = 0, bad = []; const fail = (q, m) => bad.push(m + ' | ' + q.l + ' | ' + q.q + ' | ' + q.ans + ' | ' + (q.opts || ''));
const ev = s => { const e = s.replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-'); return /^[\d\s*\/+\-.]+$/.test(e) ? eval(e) : NaN; };
function check(q) {
  n++;
  if (/undefined|NaN|\[object/.test(JSON.stringify(q)) || !q.why) fail(q, 'dữ liệu lỗi');
  if (q.type === 'mcq' && (!q.opts.includes(q.ans) || new Set(q.opts).size !== q.opts.length || q.opts.length < 2)) fail(q, 'lựa chọn lỗi');
  if (q.type === 'num' && !/^\d{1,4}$/.test(q.ans)) fail(q, 'đáp số lỗi');
  if (q.type === 'num' && +q.ans > 1000) fail(q, 'vượt 1000');
  if (q.type === 'order' && [...q.opts].sort().join() !== q.ans.split(' ').sort().join()) fail(q, 'xếp từ lỗi');
  if (/^t\d/.test(q.l)) { if (quaNho(q.q) || quaNho(q.why)) fail(q, 'nhớ quá một lượt'); if (quaMuc(q)) fail(q, 'vượt chương trình'); }
  let m; if (q.type === 'num' && !/[a-zđ]/i.test(q.q) && /\?/.test(q.q) && (m = q.q.replace('?', q.ans).split('=')).length === 2 && ev(m[0]) !== ev(m[1])) fail(q, 'tính sai');
  if ((m = q.q.match(/dấu thích hợp: (.+) … (.+)/))) { const a = ev(m[1]), b = ev(m[2]); if (q.ans !== (a > b ? '>' : a < b ? '<' : '=')) fail(q, 'so sánh sai'); }
  if ((m = q.q.match(/Kết quả của (.+) là/)) && ev(m[1]) !== +q.ans) fail(q, 'tính sai');
}
for (const v of [false, true]) { setVoice(v); for (const id in LESSON) { if (LESSON[id].write) continue; let c = 0; for (let i = 0; i < 300; i++) { const a = make(id, 10); c = a.length; if (c < 10) fail({ l: id, q: '', ans: '' }, 'thiếu câu ' + c); a.forEach(check); } } }
for (const s in SUBJ) for (const [k, h] of [[10, 0], [15, 1], [20, 0]]) for (let i = 0; i < 200; i++) { const e = makeExam(s, k, h); if (e.length !== k) fail({ l: s, q: '', ans: '' }, 'đề thiếu câu ' + e.length); if (h && e.some(q => LESSON[q.l].h !== 1 && q.l !== 'v10')) fail(e[0], 'giữa kì có bài cuối kì'); e.forEach(check); }
if (soNho(387, '+', 193) !== 2 || soNho(354, '−', 179) !== 2 || soNho(247, '+', 125) !== 1 || soNho(372, '−', 125) !== 1 || soNho(305, '−', 105) !== 0) fail({ l: '', q: 'soNho', ans: '' }, 'hàm đếm nhớ sai');
console.log([21, 24, 105, 115, 245, 301, 710, 999, 1000].map(x => x + ': ' + docSo(x)).join('\n'));
console.log('Đã soát', n, 'câu, lỗi:', bad.length); [...new Set(bad)].slice(0, 15).forEach(b => console.log(b));
process.exit(bad.length ? 1 : 0);

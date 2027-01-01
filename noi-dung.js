/* NỘI DUNG HỌC: bài học + câu hỏi. Sửa/thêm câu ở đây, không cần đụng app.js.
   Câu hỏi: {q, type:'mcq'|'num'|'order', opts, ans, why, pic?, doc?, say?, big?} */
const R = n => Math.floor(Math.random() * n);
const between = (a, b) => a + R(b - a + 1);
const pick = a => a[R(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mcq = (q, ans, wrong, why, x = {}) => {
  ans = String(ans);
  const w = [...new Set(wrong.map(String))].filter(o => o !== ans);
  return { type: 'mcq', q, ans, opts: shuffle([ans, ...shuffle(w).slice(0, 3)]), why, ...x };
};
const num = (q, ans, why, x = {}) => ({ type: 'num', q, ans: String(ans), why, ...x });
const order = (q, ans, why, x = {}) => {
  const w = ans.split(' '); let o = shuffle(w);
  for (let i = 0; i < 20 && o.join(' ') === ans; i++) o = shuffle(w);
  return { type: 'order', q, ans, opts: o, why, ...x };
};
/* Lớp 2 chỉ cộng, trừ có nhớ không quá một lượt */
const soNho = (a, d, b) => { let c = 0, n = 0; while (a || b) { const x = a % 10, y = b % 10; c = (d === '+' ? x + y + c > 9 : x - y - c < 0) ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return n; };
const phepTinh = t => [...String(t).replace(/<[^>]+>/g, ' ').matchAll(/(\d+)(?: [a-zđ]+)? ([+−]) (?=(\d+))/g)].map(m => [+m[1], m[2], +m[3]]);
const quaNho = t => phepTinh(t).some(([a, d, b]) => b !== 1 && soNho(a, d, b) > 1); // thêm, bớt 1 là đếm số liền sau, liền trước
const motNho = f => () => { let q; do q = f(); while (quaNho(q.why)); return q; };
/* Câu cũ của bản trước vượt mức lớp 2: không đưa ra ôn lại nữa */
const quaMuc = q => /^t\d/.test(q.l || '') && (quaNho(q.why) || /: \d+ \+ \d+ = \?/.test(q.q));
const near = (n, d = [1, 2, 10]) => d.flatMap(k => [n - k, n + k]).filter(x => x >= 0);

/* ---------- Hình minh hoạ ---------- */
const groups = (n, k, e) => `<div class="groups">${Array.from({ length: n }, () => `<span>${e.repeat(k)}</span>`).join('')}</div>`;
const blocks = (h, t, o) => {
  let s = '', x = 4;
  const g = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}" stroke="#fff"/>`;
  for (let i = 0; i < h; i++) { s += g(x, 10, 60, 60, '#1f6fd6'); for (let j = 1; j < 10; j++) s += `<path d="M${x + j * 6} 10v60M${x} ${10 + j * 6}h60" stroke="#fff" stroke-width=".7"/>`; x += 66; }
  for (let i = 0; i < t; i++) { s += g(x, 10, 8, 60, '#e8a100'); for (let j = 1; j < 10; j++) s += `<path d="M${x} ${10 + j * 6}h8" stroke="#fff" stroke-width=".7"/>`; x += 12; }
  x += 4;
  for (let i = 0; i < o; i++) s += g(x + (i % 3) * 11, 10 + Math.floor(i / 3) * 12, 9, 9, '#d4401c');
  return `<svg class="fig" viewBox="0 0 ${x + 40} 80" role="img" aria-label="Khối trăm, chục, đơn vị">${s}</svg>`;
};
const clock = (h, m) => {
  let s = ''; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${100 + 74 * Math.sin(a)}" y="${107 - 74 * Math.cos(a)}" text-anchor="middle" font-size="19" fill="#10243f">${i}</text>`; }
  const hand = (deg, len, w, c) => `<line x1="100" y1="100" x2="${100 + len * Math.sin(deg * Math.PI / 180)}" y2="${100 - len * Math.cos(deg * Math.PI / 180)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<svg class="fig clock" viewBox="0 0 200 200" role="img" aria-label="Đồng hồ kim"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#1f6fd6" stroke-width="8"/>${s}${hand((h % 12) * 30 + m / 2, 40, 9, '#10243f')}${hand(m * 6, 62, 5, '#d4401c')}<circle cx="100" cy="100" r="7" fill="#10243f"/></svg>`;
};
const SOLID = {
  'Khối trụ': '<path d="M50 40v80a50 18 0 0 0 100 0V40z" fill="#e8a100"/><ellipse cx="100" cy="40" rx="50" ry="18" fill="#ffd978"/>',
  'Khối cầu': '<circle cx="100" cy="80" r="58" fill="#d4401c"/><ellipse cx="80" cy="56" rx="18" ry="11" fill="#fff" opacity=".45"/><path d="M42 80a58 17 0 0 0 116 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>',
  'Khối lập phương': '<path d="M50 55h75v75H50z" fill="#1f6fd6"/><path d="M50 55l25-25h75l-25 25z" fill="#7db4f5"/><path d="M125 55l25-25v75l-25 25z" fill="#134a94"/>',
  'Khối hộp chữ nhật': '<path d="M20 65h125v55H20z" fill="#0a7d6b"/><path d="M20 65l28-24h125l-28 24z" fill="#6cc9b8"/><path d="M145 65l28-24v55l-28 24z" fill="#075548"/>'
};
const solid = k => `<svg class="fig solid" viewBox="0 0 200 150" role="img" aria-label="Hình khối">${SOLID[k]}</svg>`;
const column = (a, b, op) => `<div class="col"><span>${a}</span><span><i>${op}</i>${b}</span></div>`;
const note = v => `<span class="money">${v} đồng</span>`;
const picto = rows => `<div class="picto">${rows.map(([n, e, k]) => `<b>${n}</b><span>${e.repeat(k)}</span>`).join('')}</div>`;

/* Đọc số theo cách đọc trong sách giáo khoa */
const CS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function docSo(n) {
  if (n === 1000) return 'một nghìn';
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; let s = h ? CS[h] + ' trăm' : '';
  if (!t) return o ? (h ? s + ' linh ' + CS[o] : CS[o]) : (s || 'không');
  s += (s ? ' ' : '') + (t === 1 ? 'mười' : CS[t] + ' mươi');
  if (o) s += ' ' + (o === 5 ? 'lăm' : t > 1 && o === 1 ? 'mốt' : t > 1 && o === 4 ? 'tư' : CS[o]);
  return s;
}
const TEN = ['Nam', 'Mai', 'Việt', 'Hoa', 'Minh', 'Lan', 'An', 'Bình'];

/* ---------- TOÁN ---------- */
const TOAN = [
  { id: 't1', g: 'Phép nhân, phép chia', ref: 'Bài 37, 38', h: 1, t: 'Phép nhân', teach: [
    { h: 'Nhân là cộng nhiều số giống nhau', p: 'Mỗi đĩa có 2 quả cam, có 3 đĩa. Số cam là 2 + 2 + 2 = 6. Ta viết gọn: <b>2 × 3 = 6</b>, đọc là “hai nhân ba bằng sáu”.', pic: groups(3, 2, '🍊') },
    { h: '2 được lấy 3 lần', p: 'Trong 2 × 3, số <b>2</b> là số được lấy, số <b>3</b> là số lần lấy.', pic: groups(3, 2, '🍓') },
    { h: 'Tên gọi trong phép nhân', p: 'Trong 2 × 3 = 6: 2 và 3 gọi là <b>thừa số</b>, 6 gọi là <b>tích</b>.' }],
    gen: [
      () => { const k = pick([2, 3, 4, 5]), n = between(2, 5); return num(`Mỗi nhóm có ${k} quả, có ${n} nhóm. Hỏi có tất cả bao nhiêu quả?`, k * n, `${k} được lấy ${n} lần: ${k} × ${n} = ${k * n}.`, { pic: groups(n, k, pick(['🍎', '🍋', '🍓'])) }); },
      () => { const k = pick([2, 3, 4, 5, 6]), n = between(3, 5), sum = Array(n).fill(k).join(' + '); return mcq(`${sum} viết thành phép nhân nào?`, `${k} × ${n}`, [`${k} × ${n + 1}`, `${k} + ${n}`, `${k} × ${n - 1}`, `${k + 1} × ${n}`], `Số ${k} được lấy ${n} lần nên viết là ${k} × ${n}.`); },
      () => { const k = pick([2, 3, 4, 5]), n = between(3, 5); return mcq(`${k} × ${n} bằng tổng nào?`, Array(n).fill(k).join(' + '), [Array(n - 1).fill(k).join(' + '), Array(n + 1).fill(k).join(' + '), `${k} + ${n}`], `${k} × ${n} là số ${k} được lấy ${n} lần.`); },
      () => { const k = pick([2, 5]), n = between(3, 9), what = pick(['tích', 'thừa số']); return what === 'tích' ? mcq(`Trong phép nhân ${k} × ${n} = ${k * n}, số nào là tích?`, k * n, [k, n], 'Tích là kết quả của phép nhân.') : mcq(`Trong phép nhân ${k} × ${n} = ${k * n}, hai số nào là thừa số?`, `${k} và ${n}`, [`${k} và ${k * n}`, `${n} và ${k * n}`], 'Hai số đem nhân với nhau gọi là thừa số.'); }] },
  { id: 't2', g: 'Phép nhân, phép chia', ref: 'Bài 39, 40', h: 1, t: 'Bảng nhân 2 và bảng nhân 5', teach: [
    { h: 'Bảng nhân 2', p: 'Mỗi lần thêm 2 đơn vị. Tích luôn là số chẵn: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.', tab: [2, '×'] },
    { h: 'Bảng nhân 5', p: 'Mỗi lần thêm 5 đơn vị. Mẹo nhớ: tích luôn có tận cùng là <b>0</b> hoặc <b>5</b>.', tab: [5, '×'] }],
    gen: [
      () => { const k = pick([2, 5]), n = between(1, 10); return num(`${k} × ${n} = ?`, k * n, `${k} × ${n} = ${k * n}. Bé đọc lại bảng nhân ${k} nhé.`); },
      () => { const k = pick([2, 5]), n = between(2, 10); return num(`${k} × ? = ${k * n}`, n, `Trong bảng nhân ${k}: ${k} × ${n} = ${k * n}.`); },
      () => { const n = between(3, 9); return pick([() => num(`Mỗi con gà có 2 chân. Hỏi ${n} con gà có bao nhiêu chân?`, 2 * n, `2 × ${n} = ${2 * n} (chân).`, { pic: `<div class="emo">🐔 × ${n}</div>` }), () => num(`Mỗi bông hoa có 5 cánh. Hỏi ${n} bông hoa có bao nhiêu cánh?`, 5 * n, `5 × ${n} = ${5 * n} (cánh).`, { pic: `<div class="emo">🌸 × ${n}</div>` })])(); },
      () => { const a = between(2, 9), b = between(2, 9), x = 2 * a, y = 5 * b, s = x > y ? '>' : x < y ? '<' : '='; return mcq(`Điền dấu thích hợp: 2 × ${a} … 5 × ${b}`, s, ['>', '<', '='], `2 × ${a} = ${x}, 5 × ${b} = ${y}. Vậy ${x} ${s} ${y}.`); },
      () => { const k = pick([2, 5]), i = between(1, 6); return num(`Điền số còn thiếu: ${k * i}, ${k * (i + 1)}, ${k * (i + 2)}, …`, k * (i + 3), `Mỗi số cách nhau ${k} đơn vị.`); }] },
  { id: 't3', g: 'Phép nhân, phép chia', ref: 'Bài 41, 42', h: 1, t: 'Phép chia', teach: [
    { h: 'Chia là chia đều', p: 'Có 6 cái kẹo, chia đều cho 3 bạn. Mỗi bạn được 2 cái. Ta viết: <b>6 : 3 = 2</b>, đọc là “sáu chia ba bằng hai”.', pic: groups(3, 2, '🍬') },
    { h: 'Từ phép nhân viết được hai phép chia', p: '2 × 5 = 10 nên <b>10 : 2 = 5</b> và <b>10 : 5 = 2</b>.' },
    { h: 'Tên gọi trong phép chia', p: 'Trong 10 : 2 = 5: 10 là <b>số bị chia</b>, 2 là <b>số chia</b>, 5 là <b>thương</b>.' }],
    gen: [
      () => { const g = pick([2, 3, 4, 5]), k = between(2, 5); return num(`Có ${g * k} cái kẹo chia đều cho ${g} bạn. Mỗi bạn được mấy cái?`, k, `${g * k} : ${g} = ${k} (cái kẹo).`, { pic: `<div class="groups"><span>${'🍬'.repeat(g * k)}</span></div>` }); },
      () => { const a = pick([2, 5]), b = pick([3, 4, 6, 7, 8, 9]), c = a * b; return mcq(`Từ ${a} × ${b} = ${c}, ta viết được phép chia nào?`, `${c} : ${a} = ${b}`, [`${c} : ${a} = ${b + 1}`, `${b} : ${a} = ${c}`, `${a} : ${c} = ${b}`], `Lấy tích chia cho thừa số này thì được thừa số kia: ${c} : ${a} = ${b}.`); },
      () => { const d = pick([2, 5]), q = pick([3, 4, 6, 7, 8]), n = d * q, [a, t] = pick([[n, 'số bị chia'], [d, 'số chia'], [q, 'thương']]); return mcq(`Trong phép chia ${n} : ${d} = ${q}, số nào là ${t}?`, a, [n, d, q], `${n} là số bị chia, ${d} là số chia, ${q} là thương.`); },
      () => { const k = pick([2, 5]), n = between(2, 6); return num(`Có ${k * n} quyển vở, xếp mỗi chồng ${k} quyển. Hỏi xếp được mấy chồng?`, n, `${k * n} : ${k} = ${n} (chồng).`); }] },
  { id: 't4', g: 'Phép nhân, phép chia', ref: 'Bài 43, 44', h: 1, t: 'Bảng chia 2 và bảng chia 5', teach: [
    { h: 'Bảng chia 2', p: 'Muốn nhớ bảng chia 2, bé nghĩ ngược từ bảng nhân 2. Ví dụ 2 × 7 = 14 nên 14 : 2 = 7.', tab: [2, ':'] },
    { h: 'Bảng chia 5', p: 'Nghĩ ngược từ bảng nhân 5. Ví dụ 5 × 6 = 30 nên 30 : 5 = 6.', tab: [5, ':'] }],
    gen: [
      () => { const k = pick([2, 5]), n = between(1, 10); return num(`${k * n} : ${k} = ?`, n, `Vì ${k} × ${n} = ${k * n} nên ${k * n} : ${k} = ${n}.`); },
      () => { const k = pick([2, 5]), n = between(2, 10); return num(`? : ${k} = ${n}`, k * n, `Lấy thương nhân với số chia: ${n} × ${k} = ${k * n}.`); },
      () => { const n = between(3, 9); return num(`Cô giáo chia đều ${5 * n} nhãn vở cho 5 bạn. Mỗi bạn được mấy nhãn vở?`, n, `${5 * n} : 5 = ${n} (nhãn vở).`); },
      () => { const n = between(3, 9); return num(`Có ${2 * n} chiếc đũa. Hỏi xếp được mấy đôi đũa?`, n, `Mỗi đôi có 2 chiếc: ${2 * n} : 2 = ${n} (đôi).`); }] },
  { id: 't5', g: 'Làm quen với hình khối', ref: 'Bài 46, 72', h: 1, t: 'Khối trụ, khối cầu và đường gấp khúc', teach: [
    { h: 'Khối trụ', p: 'Hai đầu là hình tròn, thân cong: lon nước, hộp sữa đặc, khúc gỗ tròn.', pic: solid('Khối trụ') },
    { h: 'Khối cầu', p: 'Tròn đều mọi phía, lăn được theo mọi hướng: quả bóng, viên bi, quả địa cầu.', pic: solid('Khối cầu') },
    { h: 'Độ dài đường gấp khúc', p: 'Muốn tính độ dài đường gấp khúc, bé <b>cộng độ dài các đoạn thẳng</b> lại với nhau. Ví dụ: 3 cm + 4 cm + 2 cm = 9 cm.' }],
    gen: [
      () => { const k = pick(Object.keys(SOLID)); return mcq('Hình dưới đây là khối gì?', k, Object.keys(SOLID), `Đây là ${k.toLowerCase()}.`, { pic: solid(k) }); },
      () => { const [v, k] = pick([['Quả bóng đá', 'Khối cầu'], ['Viên bi', 'Khối cầu'], ['Quả địa cầu', 'Khối cầu'], ['Lon nước ngọt', 'Khối trụ'], ['Hộp sữa đặc', 'Khối trụ'], ['Cái cốc thẳng thành', 'Khối trụ'], ['Con xúc xắc', 'Khối lập phương'], ['Khối ru-bích', 'Khối lập phương'], ['Viên gạch xây nhà', 'Khối hộp chữ nhật'], ['Hộp đựng giày', 'Khối hộp chữ nhật']]); return mcq(`${v} có dạng khối gì?`, k, Object.keys(SOLID), `${v} có dạng ${k.toLowerCase()}.`); },
      () => { const a = between(2, 9), b = between(2, 9), c = between(2, 9); return num(`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Độ dài đường gấp khúc là bao nhiêu xăng-ti-mét?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c} (cm).`, { pic: `<svg class="fig" viewBox="0 0 300 110" role="img" aria-label="Đường gấp khúc ABCD"><path d="M20 80L100 25L190 80L275 30" fill="none" stroke="#d4401c" stroke-width="5" stroke-linejoin="round"/><g fill="var(--ink)" font-size="17" text-anchor="middle"><text x="18" y="102">A</text><text x="100" y="17">B</text><text x="190" y="102">C</text><text x="280" y="22">D</text><text x="45" y="44">${a} cm</text><text x="163" y="44">${b} cm</text><text x="250" y="72">${c} cm</text></g></svg>` }); }] },
  { id: 't6', g: 'Các số trong phạm vi 1000', ref: 'Bài 48, 49, 51, 52', h: 1, t: 'Các số đến 1000', teach: [
    { h: 'Trăm, chục, đơn vị', p: '10 đơn vị = 1 chục. 10 chục = 1 trăm. <b>10 trăm = 1 nghìn</b> (1000).', pic: blocks(2, 3, 5) },
    { h: 'Đọc và viết số', p: 'Số gồm 2 trăm, 3 chục, 5 đơn vị viết là <b>235</b>, đọc là “hai trăm ba mươi lăm”. Hàng chục là 0 thì đọc “linh”: 305 là “ba trăm linh năm”.' },
    { h: 'Viết số thành tổng', p: '235 = 200 + 30 + 5. Nếu có số 0 thì bỏ qua: 305 = 300 + 5.' }],
    gen: [
      () => { const n = between(11, 97) * 10; return Math.random() < .5 ? num(`Số tròn chục liền sau của ${n} là số nào?`, n + 10, `Hai số tròn chục liền nhau hơn kém nhau 10: ${n} + 10 = ${n + 10}.`) : num(`${n / 10} chục viết thành số nào?`, n, `${n / 10} chục là ${n}.`); },
      () => { const h = between(1, 4), t = between(0, 6), o = between(1, 9), n = h * 100 + t * 10 + o; return num('Có tất cả bao nhiêu ô vuông nhỏ?', n, `${h} trăm, ${t} chục, ${o} đơn vị là ${n}.`, { pic: blocks(h, t, o) }); },
      () => { const n = between(101, 999), t = Math.floor(n / 10) % 10, o = n % 10, h = Math.floor(n / 100); return mcq(`Số ${n} đọc là gì?`, docSo(n), [docSo(h * 100 + o * 10 + t), docSo((h % 9 + 1) * 100 + t * 10 + o), docSo(h * 100 + t * 10 + (o + 1) % 10), docSo(h * 100 + (t + 1) % 10 * 10 + o)], `${n} đọc là “${docSo(n)}”.`); },
      () => { const n = between(101, 999); return num(`Viết số: “${docSo(n)}”`, n, `“${docSo(n)}” viết là ${n}.`); },
      () => { const n = between(101, 998); return Math.random() < .5 ? num(`Số liền sau của ${n} là số nào?`, n + 1, `Số liền sau thì thêm 1: ${n} + 1 = ${n + 1}.`) : num(`Số liền trước của ${n} là số nào?`, n - 1, `Số liền trước thì bớt 1: ${n} − 1 = ${n - 1}.`); },
      () => { const h = between(1, 9), t = between(1, 9), o = between(1, 9), n = h * 100 + t * 10 + o; return mcq(`${n} viết thành tổng nào?`, `${h * 100} + ${t * 10} + ${o}`, [`${h * 100} + ${t} + ${o}`, `${h * 100} + ${o * 10} + ${t}`, `${h * 10} + ${t * 10} + ${o}`], `${n} gồm ${h} trăm, ${t} chục, ${o} đơn vị.`); }] },
  { id: 't7', g: 'Các số trong phạm vi 1000', ref: 'Bài 50, 53', h: 1, t: 'So sánh các số đến 1000', teach: [
    { h: 'So sánh từ trái sang phải', p: 'So sánh <b>hàng trăm</b> trước. Bằng nhau thì so <b>hàng chục</b>. Lại bằng nhau thì so <b>hàng đơn vị</b>.' },
    { h: 'Ví dụ', p: '432 và 428: hàng trăm đều là 4, hàng chục 3 > 2, vậy <b>432 > 428</b>.' }],
    gen: [
      () => { const k = pick([10, 100]), a = between(1, k === 10 ? 99 : 9) * k, b = between(1, k === 10 ? 99 : 9) * k, d = a > b ? '>' : a < b ? '<' : '='; return mcq(`Điền dấu thích hợp: ${a} … ${b}`, d, ['>', '<', '='], `${a} ${d} ${b}.`); },
      () => { const a = between(101, 999), b = pick([a, a + pick([-1, 1]) * between(1, 9), between(101, 999)]), s = a > b ? '>' : a < b ? '<' : '='; return mcq(`Điền dấu thích hợp: ${a} … ${b}`, s, ['>', '<', '='], `${a} ${s} ${b}. Bé so sánh từ hàng trăm trước.`); },
      () => { const h = between(1, 8) * 100, a = shuffle([...new Set([h + between(1, 30), h + between(31, 60), h + between(61, 99), h + 100 + between(1, 30)])]), big = Math.random() < .5, x = big ? Math.max(...a) : Math.min(...a); return mcq(`Số nào ${big ? 'lớn' : 'bé'} nhất?`, x, a, `Trong các số trên, ${x} ${big ? 'lớn' : 'bé'} nhất.`); },
      () => { const h = between(1, 8) * 100, a = [h + between(1, 40), h + between(41, 99), h + 100 + between(1, 99)]; return mcq('Dãy nào xếp theo thứ tự từ bé đến lớn?', a.join(', '), [[a[1], a[0], a[2]], [a[2], a[1], a[0]], [a[0], a[2], a[1]]].map(x => x.join(', ')), `Từ bé đến lớn: ${a.join(' < ')}.`); },
      () => { const h = between(1, 8), t = between(1, 8), o = between(2, 8); return mcq(`Chữ số nào điền vào ô trống để ${h}${t}□ > ${h}${t}${o}?`, o + 1, [o, o - 1, o - 2], `Hai số có hàng trăm và hàng chục bằng nhau nên hàng đơn vị phải lớn hơn ${o}.`); }] },
  { id: 't8', g: 'Độ dài và tiền Việt Nam', ref: 'Bài 55 đến 58', h: 2, t: 'Đề-xi-mét, mét, ki-lô-mét và tiền Việt Nam', teach: [
    { h: 'Đơn vị đo độ dài', p: '<b>1 dm = 10 cm</b><br><b>1 m = 10 dm = 100 cm</b><br><b>1 km = 1000 m</b>' },
    { h: 'Dùng đơn vị nào?', p: 'Cái bút chì: xăng-ti-mét. Chiều cao cái cửa: mét. Đường từ tỉnh này sang tỉnh khác: ki-lô-mét.' },
    { h: 'Tiền Việt Nam', p: 'Tờ 1000 đồng bằng 2 tờ 500 đồng, bằng 5 tờ 200 đồng, bằng 10 tờ 100 đồng.', pic: note(1000) + note(500) + note(200) }],
    gen: [
      () => { const n = between(2, 9); return pick([() => num(`${n} dm = ? cm`, n * 10, `1 dm = 10 cm nên ${n} dm = ${n * 10} cm.`), () => num(`${n} m = ? dm`, n * 10, `1 m = 10 dm nên ${n} m = ${n * 10} dm.`), () => num(`${n} m = ? cm`, n * 100, `1 m = 100 cm nên ${n} m = ${n * 100} cm.`), () => num(`${n * 10} cm = ? dm`, n, `10 cm = 1 dm nên ${n * 10} cm = ${n} dm.`), () => num('1 km = ? m', 1000, '1 ki-lô-mét bằng 1000 mét.')])(); },
      () => { const [v, d] = pick([['Chiều dài bút chì khoảng 15 …', 'cm'], ['Cột cờ trường em cao khoảng 8 …', 'm'], ['Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 120 …', 'km'], ['Chiều dài bảng lớp khoảng 3 …', 'm'], ['Cục tẩy dài khoảng 4 …', 'cm']]); return mcq(`Chọn đơn vị thích hợp: ${v}`, d, ['cm', 'm', 'km'], `Đơn vị hợp lí nhất là ${d}.`); },
      () => { const a = between(12, 60), b = between(11, 39), s = Math.random() < .5; return s ? num(`${a} m + ${b} m = ? m`, a + b, `${a} + ${b} = ${a + b}, giữ nguyên đơn vị mét.`) : num(`${a + b} km − ${b} km = ? km`, a, `${a + b} − ${b} = ${a}, giữ nguyên đơn vị ki-lô-mét.`); },
      () => { const a = shuffle([500, 200, 200, 100, 100]).slice(0, 3), s = a.reduce((x, y) => x + y); return num('Có tất cả bao nhiêu đồng?', s, `${a.join(' + ')} = ${s} (đồng).`, { pic: a.map(note).join('') }); },
      () => { const [v, k] = pick([[500, 2], [200, 5], [100, 10]]); return num(`1000 đồng đổi được mấy tờ ${v} đồng?`, k, `${k} tờ ${v} đồng là 1000 đồng.`, { pic: note(1000) }); }] },
  { id: 't14', g: 'Phép cộng, phép trừ trong phạm vi 1000', ref: 'Bài 59, 60', h: 2, t: 'Phép cộng trong phạm vi 1000', teach: [
    { h: 'Đặt tính thẳng cột', p: 'Viết đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm. Tính từ <b>phải sang trái</b>.', pic: column(325, 143, '+') },
    { h: 'Cộng không nhớ', p: '5 cộng 3 bằng 8, viết 8. 2 cộng 4 bằng 6, viết 6. 3 cộng 1 bằng 4, viết 4. Vậy 325 + 143 = <b>468</b>.' },
    { h: 'Cộng có nhớ', p: '7 cộng 5 bằng 12, <b>viết 2 nhớ 1</b>. 4 cộng 2 bằng 6, thêm 1 bằng 7, viết 7. 2 cộng 1 bằng 3, viết 3. Vậy 247 + 125 = <b>372</b>.', pic: column(247, 125, '+') }],
    gen: [
      () => { const d = [0, 0, 0].map((_, i) => { const a = between(1, i ? 8 : 7); return [a, between(i ? 0 : 1, 9 - a)]; }), a = +d.map(x => x[0]).join(''), b = +d.map(x => x[1]).join(''); return num(`${a} + ${b} = ?`, a + b, `Cộng từ phải sang trái được ${a + b}.`, { pic: column(a, b, '+') }); },
      () => { const o = between(3, 9), p = between(11 - o, 9), t = between(1, 7), u = between(0, 8 - t), h = between(1, 6), k = between(1, 9 - h), a = h * 100 + t * 10 + o, b = k * 100 + u * 10 + p; return num(`${a} + ${b} = ?`, a + b, `${o} + ${p} = ${o + p}, viết ${(o + p) % 10} nhớ 1. Kết quả là ${a + b}.`, { pic: column(a, b, '+') }); },
      () => { const a = between(1, 5), b = between(1, 9 - a); return num(`${a}00 + ${b}00 = ?`, (a + b) * 100, `${a} trăm + ${b} trăm = ${a + b} trăm.`); },
      () => { const a = between(2, 5) * 100 + between(0, 4) * 10 + between(0, 4), b = between(1, 3) * 100 + between(1, 4) * 10 + between(1, 5); return mcq(`Kết quả của ${a} + ${b} là:`, a + b, near(a + b, [1, 10, 100]), `${a} + ${b} = ${a + b}.`); },
      () => { const a = between(13, 58), b = between(13, 39), o = (a % 10 + b % 10) % 10; return mcq(`Kết quả của ${a} + ${b} là:`, a + b, near(a + b, [1, 10]), `${a} + ${b} = ${a + b}.`); }] },
  { id: 't15', g: 'Phép cộng, phép trừ trong phạm vi 1000', ref: 'Bài 61, 62', h: 2, t: 'Phép trừ trong phạm vi 1000', teach: [
    { h: 'Trừ không nhớ', p: 'Đặt tính thẳng cột, trừ từ phải sang trái. 8 trừ 3 bằng 5, viết 5. 6 trừ 4 bằng 2, viết 2. 4 trừ 1 bằng 3, viết 3. Vậy 468 − 143 = <b>325</b>.', pic: column(468, 143, '−') },
    { h: 'Trừ có nhớ', p: '2 không trừ được 5, lấy <b>12 trừ 5 bằng 7, viết 7 nhớ 1</b>. 2 thêm 1 bằng 3, 7 trừ 3 bằng 4, viết 4. 3 trừ 1 bằng 2, viết 2. Vậy 372 − 125 = <b>247</b>.', pic: column(372, 125, '−') }],
    gen: [
      () => { const d = [0, 0, 0].map((_, i) => { const a = between(i ? 1 : 2, 9); return [a, between(i ? 0 : 1, i ? a : a - 1)]; }), a = +d.map(x => x[0]).join(''), b = +d.map(x => x[1]).join(''); return num(`${a} − ${b} = ?`, a - b, `Trừ từ phải sang trái được ${a - b}.`, { pic: column(a, b, '−') }); },
      () => { const o = between(0, 6), p = between(o + 1, 9), t = between(2, 9), u = between(0, t - 1), h = between(2, 9), k = between(1, h - 1), a = h * 100 + t * 10 + o, b = k * 100 + u * 10 + p; return num(`${a} − ${b} = ?`, a - b, `${o} không trừ được ${p}, lấy ${o + 10} − ${p} = ${o + 10 - p}, nhớ 1. Kết quả là ${a - b}.`, { pic: column(a, b, '−') }); },
      () => { const a = between(3, 9), b = between(1, a - 1); return num(`${a}00 − ${b}00 = ?`, (a - b) * 100, `${a} trăm − ${b} trăm = ${a - b} trăm.`); },
      () => { const b = between(1, 3) * 100 + between(1, 4) * 10 + between(1, 5), d = between(1, 4) * 100 + between(1, 4) * 10 + between(0, 4); return mcq(`Kết quả của ${b + d} − ${b} là:`, d, near(d, [1, 10, 100]), `${b + d} − ${b} = ${d}.`); }] },
  { id: 't12', g: 'Thống kê, xác suất', ref: 'Bài 64, 65, 66', h: 2, t: 'Biểu đồ tranh và khả năng xảy ra', teach: [
    { h: 'Đọc biểu đồ tranh', p: 'Mỗi hình là một quả. Đếm số hình ở từng hàng rồi so sánh.', pic: picto([['Cam', '🍊', 4], ['Táo', '🍎', 6], ['Chuối', '🍌', 3]]) },
    { h: 'Chắc chắn, có thể, không thể', p: 'Hộp chỉ có bóng đỏ. Lấy 1 quả: <b>chắc chắn</b> là bóng đỏ, <b>không thể</b> là bóng xanh. Nếu hộp có cả hai màu thì <b>có thể</b> lấy được bóng đỏ.' }],
    gen: [
      () => { const ks = shuffle([3, 4, 5, 6, 7]).slice(0, 3), rows = [['Mèo', '🐱', ks[0]], ['Chó', '🐶', ks[1]], ['Thỏ', '🐰', ks[2]]], m = Math.max(...ks), r = rows.find(x => x[2] === m), pic = picto(rows); return pick([() => mcq('Con vật nào nhiều nhất?', r[0], rows.map(x => x[0]), `${r[0]} có ${m} con, nhiều nhất.`, { pic }), () => num('Có tất cả bao nhiêu con vật?', ks.reduce((a, b) => a + b), `${ks.join(' + ')} = ${ks.reduce((a, b) => a + b)} (con).`, { pic }), () => { const [a, b] = ks[0] > ks[1] ? [0, 1] : [1, 0]; return num(`Số ${rows[a][0].toLowerCase()} nhiều hơn số ${rows[b][0].toLowerCase()} mấy con?`, ks[a] - ks[b], `${ks[a]} − ${ks[b]} = ${ks[a] - ks[b]} (con).`, { pic }); }])(); },
      () => { const [d, c, a] = pick([['Trong hộp chỉ có 5 quả bóng đỏ. Lấy ra 1 quả, quả đó … là bóng đỏ.', '🔴🔴🔴🔴🔴', 'chắc chắn'], ['Trong hộp chỉ có 5 quả bóng xanh. Lấy ra 1 quả, quả đó … là bóng đỏ.', '🔵🔵🔵🔵🔵', 'không thể'], ['Trong hộp có 3 bóng đỏ và 2 bóng xanh. Lấy ra 1 quả, quả đó … là bóng xanh.', '🔴🔴🔴🔵🔵', 'có thể'], ['Trong túi có 4 kẹo cam và 1 kẹo xanh. Lấy ra 1 cái, cái đó … là kẹo cam.', '🟠🟠🟠🟠🟢', 'có thể'], ['Tung một con xúc xắc có các mặt từ 1 đến 6 chấm. Mặt trên … có 7 chấm.', '🎲', 'không thể']]); return mcq(d, a, ['chắc chắn', 'có thể', 'không thể'], `Từ đúng là “${a}”.`, { pic: `<div class="emo">${c}</div>` }); }] },
  { id: 't13', g: 'Ôn tập cuối năm', ref: 'Bài 70, 71', h: 2, t: 'Giải bài toán có lời văn', teach: [
    { h: 'Ba bước giải toán', p: 'Một: đọc kĩ, tìm xem bài <b>cho biết gì</b> và <b>hỏi gì</b>. Hai: chọn phép tính. Ba: tính, viết lời giải và đáp số.' },
    { h: 'Nhiều hơn thì cộng, ít hơn thì trừ', p: 'Nam có 20 viên bi, Việt có <b>nhiều hơn</b> Nam 5 viên: Việt có 20 + 5 = 25 viên. Nếu Việt có <b>ít hơn</b> Nam 5 viên: Việt có 20 − 5 = 15 viên.' },
    { h: 'Hơn kém nhau bao nhiêu?', p: 'Muốn biết hai số hơn kém nhau bao nhiêu, lấy số lớn trừ số bé.' }],
    gen: [
      motNho(() => { const [x, y] = shuffle(TEN), a = between(120, 450), b = between(12, 49); return Math.random() < .5 ? num(`${x} gấp được ${a} ngôi sao. ${y} gấp được nhiều hơn ${x} ${b} ngôi sao. Hỏi ${y} gấp được bao nhiêu ngôi sao?`, a + b, `Nhiều hơn thì cộng: ${a} + ${b} = ${a + b} (ngôi sao).`) : num(`${x} có ${a} nhãn vở. ${y} có ít hơn ${x} ${b} nhãn vở. Hỏi ${y} có bao nhiêu nhãn vở?`, a - b, `Ít hơn thì trừ: ${a} − ${b} = ${a - b} (nhãn vở).`); }),
      motNho(() => { const a = between(210, 480), b = between(105, 199); return num(`Trường có ${a} học sinh nam và ${b} học sinh nữ. Số học sinh nam hơn số học sinh nữ bao nhiêu bạn?`, a - b, `Lấy số lớn trừ số bé: ${a} − ${b} = ${a - b} (bạn).`); }),
      motNho(() => { const a = between(150, 400), b = between(110, 300); return num(`Buổi sáng cửa hàng bán ${a} kg gạo, buổi chiều bán ${b} kg gạo. Cả ngày bán được bao nhiêu ki-lô-gam gạo?`, a + b, `${a} + ${b} = ${a + b} (kg).`); }),
      () => { const n = between(3, 9), k = pick([2, 5]); return num(`Mỗi hộp có ${k} cái bánh. Hỏi ${n} hộp như thế có bao nhiêu cái bánh?`, k * n, `${k} được lấy ${n} lần: ${k} × ${n} = ${k * n} (cái bánh).`); },
      motNho(() => { const a = between(300, 600), b = between(110, 250); return num(`Một trang trại có ${a} con gà, đã bán ${b} con. Hỏi còn lại bao nhiêu con gà?`, a - b, `${a} − ${b} = ${a - b} (con gà).`); })] },
  { id: 't11', g: 'Ôn tập cuối năm', ref: 'Bài 73, ôn tập đo lường', h: 2, t: 'Xem đồng hồ', teach: [
    { h: 'Kim ngắn chỉ giờ, kim dài chỉ phút', p: '1 ngày = 24 giờ. 1 giờ = 60 phút. Kim dài chỉ số 12 là giờ đúng.', pic: clock(8, 0) },
    { h: 'Kim dài chỉ số 3 là 15 phút', p: 'Đồng hồ chỉ 8 giờ 15 phút.', pic: clock(8, 15) },
    { h: 'Kim dài chỉ số 6 là 30 phút', p: '8 giờ 30 phút còn gọi là 8 giờ rưỡi.', pic: clock(8, 30) }],
    gen: [
      () => { const h = between(1, 12), m = pick([0, 15, 30]), f = (h, m) => `${h} giờ${m ? ` ${m} phút` : ''}`, n = h % 12 + 1; return mcq('Đồng hồ chỉ mấy giờ?', f(h, m), [f(n, m), f(h, (m + 15) % 45), f(h, (m + 30) % 45)], `Kim ngắn cho biết ${h} giờ, kim dài chỉ số ${m / 5 || 12}. Vậy là ${f(h, m)}.`, { pic: clock(h, m) }); },
      () => { const h = between(13, 22); return num(`${h} giờ còn gọi là mấy giờ ${h < 18 ? 'chiều' : h < 22 ? 'tối' : 'đêm'}?`, h - 12, `${h} − 12 = ${h - 12}.`); },
      () => { const a = between(7, 9), b = between(1, 3); return num(`Lớp học bắt đầu lúc ${a} giờ và kết thúc lúc ${a + b} giờ. Lớp học kéo dài mấy giờ?`, b, `${a + b} − ${a} = ${b} (giờ).`); },
      () => pick([num('1 giờ = ? phút', 60, '1 giờ có 60 phút.'), num('1 ngày = ? giờ', 24, '1 ngày có 24 giờ.'), num('Nửa giờ là bao nhiêu phút?', 30, '1 giờ là 60 phút, nửa giờ là 30 phút.')])] }
];

/* ---------- TIẾNG VIỆT: [câu hỏi, đáp án, [đáp án sai], giải thích] ---------- */
const DOC1 = { t: 'Cây bàng trước lớp', p: 'Trước cửa lớp em có một cây bàng già. Mùa xuân, những búp lá non xanh mơn mởn nhú ra như ngọn nến. Mùa hè, tán lá xoè rộng như chiếc ô khổng lồ, che mát cho chúng em vui chơi. Mùa thu, lá bàng chuyển sang màu đỏ. Mùa đông, cây rụng hết lá, đứng im lặng trong gió lạnh. Em thường tưới nước cho cây vì em coi cây như một người bạn.' };
const DOC2 = { t: 'Chú vịt con đi lạc', p: 'Buổi sáng, vịt con theo mẹ ra bờ ao. Mải đuổi theo một con chuồn chuồn đỏ, vịt con bị lạc trong bụi cỏ rậm. Vịt con sợ quá, bật khóc. Bác ếch ngồi trên lá sen nghe thấy, liền nhảy đến hỏi thăm. Bác ếch dẫn vịt con men theo bờ ao, vừa đi vừa gọi to. Vịt mẹ nghe tiếng, chạy lại ôm con vào lòng. Vịt con khoanh cánh: “Cháu cảm ơn bác ếch ạ!”. Từ đó, đi đâu vịt con cũng nhớ bám sát mẹ.' };
const DOC3 = { t: 'Bữa sáng của bà', p: 'Chủ nhật, bố mẹ đi vắng, Minh ở nhà với bà. Thấy bà bị đau chân, Minh dậy sớm vo gạo và nhờ bà chỉ cách nấu cháo. Nồi cháo hơi loãng, lại quên bỏ muối. Vậy mà bà ăn hết cả bát và khen ngon. Minh nếm thử rồi ngạc nhiên hỏi: “Sao cháo nhạt thế mà bà khen ngon ạ?”. Bà cười: “Vì trong bát cháo có tình thương của cháu”.' };
const DT1 = { t: 'Nồi bánh ngày Tết', p: 'Hai mươi tám Tết, nhà Na gói bánh chưng. Na và chị rửa lá dong giúp mẹ. Bà gói bánh, tay thoăn thoắt. Bà còn gói cho mỗi cháu một chiếc bánh nhỏ xíu. Tối đến, bố nhóm bếp, cả nhà quây quần bên nồi bánh. Căn bếp ấm và thơm. Na cố thức khuya để chờ bánh chín, nhưng rồi ngủ quên trên vai bà. Sáng hôm sau, chiếc bánh nhỏ đã nằm ngay cạnh gối của Na.' };
const DT2 = { t: 'Chú cua trong túi ni lông', p: 'Sáng chủ nhật, lớp của Bình ra bãi biển nhặt rác. Bình thấy một chiếc túi ni lông cứ động đậy. Nhìn kĩ, Bình thấy một chú cua nhỏ bị mắc ở trong. Chú giơ càng lên, không sao bò ra được. Bình nhẹ nhàng gỡ chú cua ra và thả về biển. Cả lớp vỗ tay. Cô giáo nói: “Mỗi chiếc túi chúng ta nhặt lên là một con vật được an toàn”.' };
const DT3 = { t: 'Tí đến thư viện', p: 'Tí đến thư viện mượn truyện. Vừa vào cửa, Tí hỏi to: “Truyện tranh đâu?”. Cô thủ thư hỏi lại: “Cháu đang nói với ai thế?”. Tí phụng phịu đi ra. Bác bảo vệ thấy vậy liền cười: “Cháu thử chào cô và nói “làm ơn” xem sao”. Tí quay lại, khoanh tay: “Cháu chào cô ạ, cô làm ơn chỉ giúp cháu chỗ để truyện tranh!”. Cô mỉm cười, dắt Tí đến tận giá sách.' };
const DT4 = { t: 'Quả lạ trên đảo hoang', p: 'Ngày xưa, Mai An Tiêm được vua Hùng yêu quý. Chàng tin rằng mọi thứ có được là nhờ đôi tay mình làm ra. Nhà vua nghe vậy thì giận, đưa vợ chồng chàng ra đảo hoang. Một hôm, đàn chim bay qua thả xuống những hạt đen. Chàng đem gieo, cây mọc lên, cho quả vỏ xanh, ruột đỏ, ngọt mát. Chàng khắc tên mình lên quả rồi thả xuống biển. Quả trôi về đất liền, đến tay vua. Vua hiểu ra, cho đón vợ chồng chàng trở về. Đó là giống dưa hấu ngày nay.' };
const DT5 = { t: 'Cậu bé làng Gióng', p: 'Ngày xưa, ở làng Gióng có một cậu bé lên ba mà chưa biết nói, biết cười. Khi giặc đến, nghe sứ giả rao tìm người tài, cậu bỗng cất tiếng xin đi đánh giặc. Từ đó, cậu lớn nhanh như thổi. Cả làng góp gạo nuôi cậu. Gióng mặc áo giáp sắt, cưỡi ngựa sắt, cầm roi sắt xông ra trận. Roi gãy, Gióng nhổ những bụi tre bên đường đánh giặc. Giặc tan, Gióng cưỡi ngựa bay về trời.' };
const TV = [
  { id: 'c1', g: 'Năm chủ điểm trong sách', ref: 'Bài 1 đến 8, tuần 19 đến 22', h: 1, t: 'Vẻ đẹp quanh em', teach: [
    { h: 'Các mùa trong năm', p: 'Miền Bắc có bốn mùa: xuân ấm áp, hạ nắng nóng, thu mát mẻ, đông lạnh giá. Miền Nam có hai mùa: <b>mùa mưa</b> và <b>mùa khô</b>.' },
    { h: 'Từ ngữ về ngày Tết', p: 'Bánh chưng, bánh tét, hoa đào, hoa mai, chúc Tết, lì xì, sum họp.' },
    { h: DT1.t, p: DT1.p }],
    bank: [
      ['Hoa nào thường nở vào dịp Tết ở miền Nam?', 'hoa mai', ['hoa phượng', 'hoa sen', 'hoa cúc hoạ mi'], 'Miền Nam đón Tết với hoa mai, miền Bắc với hoa đào.', '🌼'], ['Miền Nam nước ta có những mùa nào?', 'mùa mưa và mùa khô', ['mùa xuân và mùa đông', 'mùa thu và mùa hạ'], 'Miền Nam có hai mùa: mưa và khô.'],
      ['Từ nào tả thời tiết mùa đông ở miền Bắc?', 'lạnh giá', ['nóng nực', 'oi bức'], 'Mùa đông ở miền Bắc lạnh giá.', '🧣'], ['Bánh chưng thường có hình gì?', 'hình vuông', ['hình tròn', 'hình tam giác'], 'Bánh chưng hình vuông, bánh tét hình trụ dài.'],
      ['Từ nào chỉ hoạt động trong ngày Tết?', 'chúc Tết', ['bánh chưng', 'hoa đào', 'phong bao'], '“Chúc Tết” là việc làm, các từ còn lại chỉ sự vật.'], ['Hạt thóc xay bỏ vỏ thì được gì?', 'hạt gạo', ['hạt ngô', 'hạt đỗ', 'hạt vừng'], 'Thóc xay bỏ vỏ trấu được gạo.', '🌾'],
      ['Từ nào tả vẻ đẹp của cánh đồng lúa chín?', 'vàng óng', ['xanh non', 'trắng xoá', 'đen sì'], 'Lúa chín có màu vàng.'], ['Nhiều cây tre mọc sát nhau thành hàng dài gọi là gì?', 'luỹ tre', ['vườn hoa', 'ruộng lúa', 'bãi cỏ'], 'Luỹ tre là hàng tre mọc dày, thường bao quanh làng.', '🎋'],
      ['Hai chị em Na làm gì cùng mẹ?', 'rửa lá dong', ['nấu nước mắm', 'trồng cây đào'], 'Bài viết: “Na và chị rửa lá dong giúp mẹ”.', , DT1], ['Ai là người gói bánh?', 'bà', ['bố', 'mẹ', 'chị'], 'Bài viết: “Bà gói bánh”.', , DT1],
      ['Vì sao Na cố thức khuya?', 'Vì muốn chờ bánh chín', ['Vì sợ bóng tối', 'Vì phải học bài'], 'Na muốn chờ vớt chiếc bánh nhỏ của mình.', , DT1], ['Câu “Căn bếp ấm và thơm.” thuộc kiểu câu nào?', 'Câu nêu đặc điểm', ['Câu giới thiệu', 'Câu nêu hoạt động'], '“Ấm và thơm” là đặc điểm của căn bếp.', , DT1]] },
  { id: 'c2', g: 'Năm chủ điểm trong sách', ref: 'Bài 9 đến 16, tuần 23 đến 26', h: 1, t: 'Hành tinh xanh của em', teach: [
    { h: 'Từ ngữ về loài vật', p: 'Vật nuôi: chó, mèo, gà, trâu. Động vật hoang dã: hổ, voi, gấu, hươu. Loài chim: chim sâu, chích choè, sáo, hoạ mi.' },
    { h: 'Bảo vệ môi trường', p: 'Nên: trồng cây, tưới cây, bỏ rác vào thùng, tiết kiệm nước. Không nên: bẻ cành, xả rác, bắt chim non.' },
    { h: DT2.t, p: DT2.p }],
    bank: [
      ['Con vật nào là động vật hoang dã?', 'con hổ', ['con gà', 'con mèo', 'con lợn'], 'Hổ sống trong rừng, không phải vật nuôi.', '🐅'], ['Nhóm nào gồm toàn vật nuôi trong nhà?', 'chó, mèo, gà', ['chó, hổ, voi', 'mèo, gấu, hươu', 'gà, khỉ, sư tử'], 'Chó, mèo, gà đều được nuôi trong nhà.'],
      ['Nhóm nào gồm toàn tên loài chim?', 'sáo, hoạ mi, chích choè', ['sáo, ong, bướm', 'hoạ mi, cá rô, sẻ', 'chích choè, thỏ, sóc'], 'Cả ba đều là tên loài chim.', '🐦'], ['Việc nào giúp bảo vệ môi trường?', 'bỏ rác đúng nơi quy định', ['vứt rác xuống sông', 'bẻ cành cây', 'bắt chim non'], 'Bỏ rác đúng nơi giúp môi trường sạch đẹp.', '🗑️'],
      ['Bộ phận nào của cây hút nước từ đất?', 'rễ', ['lá', 'hoa', 'quả'], 'Rễ cây hút nước và chất nuôi cây.'], ['Khủng long ngày nay còn sống không?', 'Không, chúng đã tuyệt chủng', ['Có, chúng sống trong rừng', 'Có, chúng sống ở sở thú'], 'Khủng long đã tuyệt chủng từ rất lâu.', '🦕'],
      ['Từ nào chỉ hoạt động của chim?', 'hót', ['mỏ', 'cánh', 'tổ'], '“Hót” là hoạt động, các từ kia chỉ sự vật.'], ['Nên đặt biển báo gì ở bãi cỏ công viên?', 'Không giẫm lên cỏ', ['Hãy hái hoa', 'Được xả rác'], 'Biển nhắc mọi người giữ gìn cỏ cây.'],
      ['Lớp của Bình đi đâu?', 'ra bãi biển', ['lên núi', 'vào rừng', 'đến công viên'], 'Bài viết: “lớp của Bình ra bãi biển nhặt rác”.', , DT2], ['Bình tìm thấy gì mắc trong túi ni lông?', 'một chú cua nhỏ', ['một con cá to', 'một vỏ ốc'], 'Bài viết nói Bình thấy một chú cua nhỏ.', , DT2],
      ['Bình đã làm gì với chú cua?', 'gỡ ra và thả về biển', ['mang về nhà nuôi', 'cho bạn xem rồi bỏ đi'], 'Bình nhẹ nhàng gỡ chú cua ra và thả về biển.', , DT2], ['Bài đọc nhắc bé điều gì?', 'Không xả rác ra biển', ['Không nên tắm biển', 'Nên bắt cua về nuôi'], 'Rác làm hại các con vật ở biển.', , DT2]] },
  { id: 'c3', g: 'Năm chủ điểm trong sách', ref: 'Bài 17 đến 20, tuần 28 đến 29', h: 2, t: 'Giao tiếp và kết nối', teach: [
    { h: 'Lời nói lịch sự', p: 'Gặp người lớn: <b>chào</b>, thưa. Được giúp: <b>cảm ơn</b>. Làm sai: <b>xin lỗi</b>. Muốn nhờ: <b>làm ơn</b>, nhé, ạ.' },
    { h: 'Từ ngữ về đồ dùng trong nhà', p: 'Quạt để làm mát, tủ lạnh để giữ thức ăn tươi, điện thoại để liên lạc, ti vi để xem chương trình.' },
    { h: DT3.t, p: DT3.p }],
    bank: [
      ['Bạn cho em mượn bút. Em nói gì?', 'Cảm ơn bạn nhé!', ['Trả đây!', 'Tớ không thích.'], 'Được giúp đỡ thì nói lời cảm ơn.'], ['Em lỡ làm đổ nước vào vở của bạn. Em nói gì?', 'Tớ xin lỗi bạn!', ['Tại bạn để vở ở đó!', 'Kệ bạn!'], 'Làm sai thì nói lời xin lỗi.'],
      ['Em muốn nhờ chị lấy giúp quyển sách. Câu nào lịch sự nhất?', 'Chị lấy giúp em quyển sách với ạ!', ['Lấy sách đi!', 'Sao chị không lấy sách?'], 'Lời nhờ lịch sự có từ “giúp”, “ạ”.'], ['Vật nào dùng để giữ thức ăn tươi lâu?', 'tủ lạnh', ['quạt điện', 'ti vi', 'bàn là'], 'Tủ lạnh giữ thức ăn tươi lâu.'],
      ['Vật nào giúp em nói chuyện với người ở xa?', 'điện thoại', ['nồi cơm', 'cái chổi', 'cái quạt'], 'Điện thoại dùng để liên lạc.', '📱'], ['Ở thư viện, em nên làm gì?', 'đọc sách và giữ trật tự', ['nói chuyện thật to', 'chạy nhảy', 'viết lên sách'], 'Thư viện là nơi cần yên tĩnh.', '📚'],
      ['Ngày xưa người ta dùng con vật nào để đưa thư?', 'chim bồ câu', ['con mèo', 'con cá', 'con gà'], 'Bồ câu nhớ đường rất tốt nên được dùng để đưa thư.', '🕊️'], ['Điền dấu câu: “Bạn có khoẻ không …”', '?', ['.', ',', '!'], 'Đây là câu hỏi.'],
      ['Vì sao lúc đầu cô thủ thư chưa chỉ chỗ cho Tí?', 'Vì Tí nói trống không', ['Vì Tí nói quá nhỏ', 'Vì mọi người đi vắng'], 'Tí không chào, chỉ nói trống không.', , DT3], ['Ai đã nhắc Tí cách nói lịch sự?', 'bác bảo vệ', ['cô thủ thư', 'mẹ của Tí'], 'Bác bảo vệ nhắc Tí chào và nói “làm ơn”.', , DT3],
      ['Lần sau Tí đã nói thế nào?', 'Cháu chào cô ạ, cô làm ơn chỉ giúp cháu!', ['Sách đâu rồi!', 'Cháu không tìm nữa!'], 'Tí đã chào và nói lời nhờ lịch sự.', , DT3], ['Bài đọc khuyên bé điều gì?', 'Nói năng lịch sự, lễ phép', ['Không đến thư viện', 'Không hỏi người lạ'], 'Nói lễ phép thì ai cũng vui lòng giúp.', , DT3]] },
  { id: 'c4', g: 'Năm chủ điểm trong sách', ref: 'Bài 21 đến 24, tuần 30 đến 31', h: 2, t: 'Con người Việt Nam', teach: [
    { h: 'Từ ngữ về con người', p: 'Chỉ phẩm chất: cần cù, dũng cảm, thông minh, nhân hậu. Chỉ tình cảm: yêu quý, biết ơn, kính trọng.' },
    { h: 'Những người em biết ơn', p: 'Bác Hồ, các chú bộ đội giữ biển đảo, những anh hùng nhỏ tuổi như Trần Quốc Toản.' },
    { h: DT4.t, p: DT4.p }],
    bank: [
      ['Từ nào nói về người không sợ nguy hiểm?', 'dũng cảm', ['nhút nhát', 'lười biếng', 'hiền lành'], 'Dũng cảm là không sợ nguy hiểm.'], ['Từ nào có nghĩa giống với “cần cù”?', 'chăm chỉ', ['thông minh', 'vui tính', 'cao lớn'], 'Cần cù và chăm chỉ có nghĩa giống nhau.'],
      ['Ai canh giữ biển đảo của Tổ quốc?', 'bộ đội hải quân', ['bác sĩ', 'thợ may', 'ca sĩ'], 'Các chú bộ đội hải quân canh giữ biển đảo.', '⚓'], ['Từ nào chỉ tình cảm của thiếu nhi với Bác Hồ?', 'kính yêu', ['ngoan ngoãn', 'khoẻ mạnh', 'nhanh nhẹn'], '“Kính yêu” là từ chỉ tình cảm.'],
      ['Trần Quốc Toản nổi tiếng vì điều gì?', 'Tuổi nhỏ đã muốn đánh giặc cứu nước', ['Tìm ra dưa hấu', 'Vẽ tranh rất đẹp'], 'Trần Quốc Toản còn nhỏ đã có lòng yêu nước.'], ['Câu nào là câu giới thiệu?', 'Bố em là bộ đội hải quân.', ['Bố em đang viết thư.', 'Bố em rất cao.'], 'Câu giới thiệu có từ “là”.'],
      ['Tên riêng nào viết đúng?', 'Trần Quốc Toản', ['Trần quốc Toản', 'trần Quốc toản'], 'Viết hoa chữ cái đầu mỗi tiếng trong tên người.'], ['Điền từ: “Chúng em … các chú bộ đội.”', 'biết ơn', ['trồng trọt', 'xa xôi', 'nhỏ bé'], '“Biết ơn” là từ chỉ tình cảm.'],
      ['Vợ chồng Mai An Tiêm bị đưa đến đâu?', 'đảo hoang', ['kinh thành', 'rừng rậm', 'làng chài'], 'Nhà vua giận, đưa họ ra đảo hoang.', , DT4], ['Hạt giống từ đâu mà có?', 'Chim thả xuống', ['Nhà vua ban cho', 'Sóng biển đưa vào'], 'Đàn chim bay qua thả xuống những hạt đen.', , DT4],
      ['Mai An Tiêm khắc gì lên quả?', 'tên của mình', ['hình con chim', 'tên nhà vua'], 'Chàng khắc tên mình lên quả rồi thả xuống biển.', , DT4], ['Mai An Tiêm là người thế nào?', 'chăm chỉ, tự tin vào sức mình', ['lười biếng', 'hay than khóc'], 'Chàng tin vào đôi tay mình và chăm trồng trọt.', , DT4]] },
  { id: 'c5', g: 'Năm chủ điểm trong sách', ref: 'Bài 25 đến 30, tuần 32 đến 34', h: 2, t: 'Việt Nam quê hương em', teach: [
    { h: 'Đất nước mình', p: 'Việt Nam có ba miền: Bắc, Trung, Nam. Thủ đô là Hà Nội, có Hồ Gươm. Lá cờ Tổ quốc màu đỏ, ở giữa có ngôi sao vàng năm cánh.' },
    { h: 'Từ ngữ về nghề nghiệp', p: 'Nông dân trồng lúa, ngư dân đánh cá, thợ gốm làm bát đĩa, thợ may may quần áo.' },
    { h: DT5.t, p: DT5.p }],
    bank: [
      ['Thủ đô của nước Việt Nam là thành phố nào?', 'Hà Nội', ['Huế', 'Đà Nẵng', 'Cần Thơ'], 'Hà Nội là thủ đô nước ta.'], ['Lá cờ Tổ quốc có ngôi sao màu gì?', 'màu vàng', ['màu trắng', 'màu xanh', 'màu đỏ'], 'Nền cờ màu đỏ, ngôi sao màu vàng.', '🇻🇳'],
      ['Ai là người làm ra lúa gạo?', 'nông dân', ['ngư dân', 'ca sĩ', 'thợ điện'], 'Nông dân trồng lúa.', '🌾'], ['Ai là người đánh bắt cá trên biển?', 'ngư dân', ['nông dân', 'bác sĩ', 'thợ mộc'], 'Ngư dân làm nghề đánh cá.', '🎣'],
      ['Nước ta có ba miền nào?', 'Bắc, Trung, Nam', ['Đông, Tây, Nam', 'Xuân, Hạ, Thu'], 'Việt Nam có ba miền Bắc, Trung, Nam.'], ['Con vật nào sống ở đáy biển?', 'sao biển', ['con sóc', 'con trâu', 'con gà'], 'Sao biển sống ở biển.', '🌊'],
      ['Hồ Gươm ở thành phố nào?', 'Hà Nội', ['Huế', 'Đà Lạt', 'Hải Phòng'], 'Hồ Gươm, còn gọi là hồ Hoàn Kiếm, ở Hà Nội.'], ['Tên riêng nào viết đúng?', 'Trường Sa', ['trường Sa', 'Trường sa'], 'Tên địa lí viết hoa chữ cái đầu mỗi tiếng.'],
      ['Nghe tin có giặc, cậu bé Gióng đã làm gì?', 'Xin đi đánh giặc', ['Trốn vào rừng', 'Đi ngủ tiếp'], 'Tiếng nói đầu tiên của Gióng là xin đi đánh giặc.', , DT5], ['Dân làng đã giúp Gióng thế nào?', 'Góp gạo nuôi Gióng', ['Đưa Gióng đi học', 'Xây nhà cho Gióng'], 'Cả làng góp gạo nuôi Gióng.', , DT5],
      ['Roi sắt gãy, Gióng dùng gì đánh giặc?', 'những bụi tre', ['hòn đá', 'cây gươm', 'mái chèo'], 'Gióng nhổ những bụi tre bên đường.', , DT5], ['Đánh tan giặc, Gióng đi đâu?', 'cưỡi ngựa bay về trời', ['về làng cày ruộng', 'vào cung gặp vua'], 'Gióng cưỡi ngựa sắt bay về trời.', , DT5]] },
  { id: 'v1', g: 'Chính tả', ref: 'Bài 2, 4, 6, 14', h: 1, t: 'Chính tả c/k, g/gh, ng/ngh', teach: [
    { h: 'Đứng trước i, e, ê', p: 'Trước <b>i, e, ê</b> ta viết <b>k, gh, ngh</b>: kể chuyện, ghế gỗ, nghỉ ngơi.' },
    { h: 'Đứng trước các chữ còn lại', p: 'Trước a, ă, â, o, ô, ơ, u, ư ta viết <b>c, g, ng</b>: cá, gà, ngủ.' }],
    bank: [
      ['Điền vào chỗ trống: cái …ế', 'gh', ['g', 'ng'], 'Trước ê viết gh: cái ghế.'], ['Điền vào chỗ trống: con …à', 'g', ['gh', 'ngh'], 'Trước a viết g: con gà.'],
      ['Điền vào chỗ trống: …ỉ ngơi', 'ngh', ['ng', 'gh'], 'Trước i viết ngh: nghỉ ngơi.'], ['Điền vào chỗ trống: …ôi sao', 'ng', ['ngh', 'g'], 'Trước ô viết ng: ngôi sao.'],
      ['Điền vào chỗ trống: …ể chuyện', 'k', ['c', 'gh'], 'Trước ê viết k: kể chuyện.'], ['Điền vào chỗ trống: cái …ính mắt', 'k', ['c', 'g'], 'Trước i viết k: cái kính.'],
      ['Từ nào viết đúng chính tả?', 'suy nghĩ', ['suy ngĩ', 'suy nghỉ'], 'Trước i viết ngh, và “nghĩ” mang dấu ngã.'], ['Từ nào viết đúng chính tả?', 'con nghé', ['con ngé', 'con ghé'], 'Trâu con gọi là con nghé, viết ngh.'],
      ['Từ nào viết đúng chính tả?', 'ghi bài', ['gi bài', 'ngi bài'], 'Trước i viết gh: ghi bài.'], ['Từ nào viết SAI chính tả?', 'cây kau', ['con kiến', 'cá kho'], 'Trước a viết c: cây cau.'],
      ['Từ nào viết SAI chính tả?', 'ngề nghiệp', ['nghe giảng', 'ngọn núi'], 'Trước ê viết ngh: nghề nghiệp.'], ['Điền vào chỗ trống: gồ …ề', 'gh', ['g', 'ngh'], 'Trước ê viết gh: gồ ghề.'],
      ['Điền vào chỗ trống: củ …ừng', 'g', ['gh', 'ng'], 'Trước ư viết g: củ gừng.'], ['Điền vào chỗ trống: bắp …ô', 'ng', ['ngh', 'g'], 'Trước ô viết ng: bắp ngô.']] },
  { id: 'v2', g: 'Chính tả', ref: 'Bài 2, 14, 16, 18, 26', h: 1, t: 'Phân biệt ch/tr và s/x', teach: [
    { h: 'ch hay tr?', p: 'Nhiều đồ dùng trong nhà và con vật viết <b>ch</b>: chăn, chiếu, chổi, chén, chó, chuột. Nhớ thêm: con <b>tr</b>âu, cây <b>tr</b>e, mặt <b>tr</b>ăng.' },
    { h: 's hay x?', p: 'Nhiều tên cây và con vật viết <b>s</b>: cây sen, cây sung, con sóc, con sâu. Nhiều món ăn viết <b>x</b>: xôi, xúc xích, lạp xưởng.' }],
    bank: [
      ['Điền vào chỗ trống: con …âu', 'tr', ['ch'], 'Viết đúng là con trâu.', '🐃'], ['Điền vào chỗ trống: mặt …ăng', 'tr', ['ch'], 'Viết đúng là mặt trăng.', '🌙'],
      ['Điền vào chỗ trống: quả …uối', 'ch', ['tr'], 'Viết đúng là quả chuối.', '🍌'], ['Điền vào chỗ trống: con …uột', 'ch', ['tr'], 'Viết đúng là con chuột.', '🐭'],
      ['Điền vào chỗ trống: bông hoa …en', 's', ['x'], 'Viết đúng là hoa sen.', '🪷'], ['Điền vào chỗ trống: chiếc …e đạp', 'x', ['s'], 'Viết đúng là xe đạp.', '🚲'],
      ['Điền vào chỗ trống: ngôi …ao', 's', ['x'], 'Viết đúng là ngôi sao.', '⭐'], ['Từ nào viết đúng chính tả?', 'chăm chỉ', ['trăm chỉ', 'chăm trỉ'], 'Viết đúng là chăm chỉ.'],
      ['Từ nào viết đúng chính tả?', 'trồng cây', ['chồng cây', 'trồng cêy'], '“Trồng” trong trồng cây viết tr.'], ['Từ nào viết đúng chính tả?', 'dòng sông', ['dòng xông', 'giòng xông'], 'Viết đúng là dòng sông.'],
      ['Từ nào viết đúng chính tả?', 'màu xanh', ['màu sanh', 'mầu sanh'], 'Viết đúng là màu xanh.'], ['Từ nào viết SAI chính tả?', 'xách vở', ['sạch sẽ', 'xinh xắn'], 'Viết đúng là sách vở.'],
      ['Từ nào viết SAI chính tả?', 'cây che', ['cái chổi', 'trời mưa'], 'Viết đúng là cây tre.'], ['Từ nào viết SAI chính tả?', 'sem phim', ['buổi sáng', 'xa xôi'], 'Viết đúng là xem phim.']] },
  { id: 'v3', g: 'Chính tả', ref: 'Bài 6, 8, 12, 18, 20, 22, 30', h: 1, t: 'Phân biệt r/d/gi và l/n', teach: [
    { h: 'r, d hay gi?', p: 'Ba chữ này dễ nhầm nên bé cần nhớ từng từ: <b>r</b>ừng cây, <b>d</b>òng sông, <b>gi</b>ọt nước, <b>gi</b>a đình, con <b>d</b>ao, cái <b>r</b>ổ.' },
    { h: 'l hay n?', p: 'Thử đọc to cả từ: <b>l</b>á cây, <b>n</b>úi cao, <b>l</b>àm việc, <b>n</b>ắng vàng, <b>l</b>ung <b>l</b>inh, <b>n</b>áo <b>n</b>ức.' }],
    bank: [
      ['Điền vào chỗ trống: …ừng cây', 'r', ['d', 'gi'], 'Viết đúng là rừng cây.', '🌳'], ['Điền vào chỗ trống: …a đình', 'gi', ['d', 'r'], 'Viết đúng là gia đình.', '👨‍👩‍👧'],
      ['Điền vào chỗ trống: con …ao', 'd', ['gi', 'r'], 'Đồ dùng để cắt là con dao.', '🔪'], ['Điền vào chỗ trống: cô …áo', 'gi', ['d', 'r'], 'Viết đúng là cô giáo.'],
      ['Điền vào chỗ trống: quả …ưa hấu', 'd', ['gi', 'r'], 'Viết đúng là dưa hấu.', '🍉'], ['Điền vào chỗ trống: con …ùa', 'r', ['d', 'gi'], 'Viết đúng là con rùa.', '🐢'],
      ['Điền vào chỗ trống: chiếc …á', 'l', ['n'], 'Viết đúng là chiếc lá.', '🍃'], ['Điền vào chỗ trống: ngọn …úi', 'n', ['l'], 'Viết đúng là ngọn núi.', '⛰️'],
      ['Từ nào viết đúng chính tả?', 'giọt nước', ['dọt nước', 'rọt nước'], 'Viết đúng là giọt nước.'], ['Từ nào viết đúng chính tả?', 'lung linh', ['nung ninh', 'lung ninh'], 'Viết đúng là lung linh.'],
      ['Từ nào viết đúng chính tả?', 'rực rỡ', ['dực dỡ', 'giực giỡ'], 'Viết đúng là rực rỡ.'], ['Từ nào viết SAI chính tả?', 'nàm việc', ['lắng nghe', 'nấu cơm'], 'Viết đúng là làm việc.'],
      ['Từ nào viết SAI chính tả?', 'dúp đỡ', ['dịu dàng', 'giữ gìn'], 'Viết đúng là giúp đỡ.'], ['Từ nào viết SAI chính tả?', 'lắng vàng', ['long lanh', 'no nê'], 'Viết đúng là nắng vàng.']] },
  { id: 'v4', g: 'Chính tả', ref: 'Bài 16, 18, 30', h: 1, t: 'Dấu hỏi, dấu ngã và vần khó', teach: [
    { h: 'Dấu hỏi hay dấu ngã?', p: 'Ghi nhớ từng cặp: <b>vẽ</b> tranh, <b>vẻ</b> đẹp; <b>nghỉ</b> học, suy <b>nghĩ</b>; <b>mở</b> cửa, thịt <b>mỡ</b>.' },
    { h: 'Vần dễ nhầm', p: 'uôc/uôt: viên th<b>uốc</b>, con ch<b>uột</b>. ưc/ưt: th<b>ức</b> dậy, m<b>ứt</b> Tết. iên/iêng: con k<b>iến</b>, t<b>iếng</b> nói.' }],
    bank: [
      ['Từ nào viết đúng chính tả?', 'vẽ tranh', ['vẻ tranh', 'vẹ tranh'], '“Vẽ tranh” mang dấu ngã.', '🎨'], ['Từ nào viết đúng chính tả?', 'mở cửa', ['mỡ cửa', 'mợ cửa'], '“Mở cửa” mang dấu hỏi.', '🚪'],
      ['Từ nào viết đúng chính tả?', 'sạch sẽ', ['sạch sẻ', 'sạch sẹ'], '“Sạch sẽ” mang dấu ngã.'], ['Từ nào viết đúng chính tả?', 'nghỉ hè', ['nghĩ hè', 'ngỉ hè'], '“Nghỉ hè” mang dấu hỏi.', '🏖️'],
      ['Từ nào viết đúng chính tả?', 'quyển vở', ['quyễn vở', 'quyển vỡ'], 'Cả hai tiếng đều mang dấu hỏi: quyển vở.', '📒'], ['Từ nào viết đúng chính tả?', 'hoa phượng nở đỏ', ['hoa phượng nỡ đỏ', 'hoa phượng nở đõ'], '“Nở” và “đỏ” đều mang dấu hỏi.'],
      ['Từ nào viết SAI chính tả?', 'kỹ niệm', ['kể chuyện', 'vui vẻ'], 'Viết đúng là kỉ niệm (kỷ niệm), mang dấu hỏi.'], ['Từ nào viết SAI chính tả?', 'giúp đở', ['dễ dàng', 'bảo vệ'], 'Viết đúng là giúp đỡ, mang dấu ngã.'],
      ['Điền vần: viên th…', 'uốc', ['uốt'], 'Viết đúng là viên thuốc.', '💊'], ['Điền vần: con ch…', 'uột', ['uộc'], 'Viết đúng là con chuột.', '🐭'],
      ['Điền vần: m… Tết', 'ứt', ['ức'], 'Viết đúng là mứt Tết.'], ['Điền vần: con k…', 'iến', ['iếng'], 'Viết đúng là con kiến.', '🐜'],
      ['Điền vần: t… nói', 'iếng', ['iến'], 'Viết đúng là tiếng nói.'], ['Điền vần: con h… cao cổ', 'ươu', ['iêu'], 'Viết đúng là con hươu.', '🦒']] },
  { id: 'v12', g: 'Chính tả', ref: 'Bài 2, 6, 8, 10, 12, 14, 16, 20 đến 28', h: 1, t: 'Các vần dễ nhầm', teach: [
    { h: 'Các cặp vần đọc gần giống nhau', p: '<b>iêu/ươu</b>: cánh d<b>iều</b>, con h<b>ươu</b>. <b>iu/ưu</b>: cái r<b>ìu</b>, quả l<b>ựu</b>. <b>im/iêm</b>: con ch<b>im</b>, thanh k<b>iếm</b>.' },
    { h: 'Nhìn kĩ chữ cuối của vần', p: '<b>uôc/uôt</b>: ngọn đ<b>uốc</b>, con ch<b>uột</b>. <b>ươc/ươt</b>: cái th<b>ước</b>, l<b>ướt</b> ván. <b>êt/êch</b>: ngày T<b>ết</b>, con <b>ếch</b>. <b>in/inh</b>: đèn p<b>in</b>, máy t<b>ính</b>.' },
    { h: 'Vần ít gặp', p: '<b>uynh</b>: phụ h<b>uynh</b>. <b>uych</b>: ngã h<b>uỵch</b>. <b>uya</b>: đêm kh<b>uya</b>. <b>uyu</b>: khúc kh<b>uỷu</b>. <b>oanh/oach</b>: d<b>oanh</b> trại, kế h<b>oạch</b>.' }],
    bank: [
      ['Điền vần: cánh d…', 'iều', ['ươu', 'ìu'], 'Viết đúng là cánh diều.', '🪁'], ['Điền vần: quả l…', 'ựu', ['ịu', 'iệu'], 'Viết đúng là quả lựu.'],
      ['Điền vần: cái r…', 'ìu', ['ừu', 'iều'], 'Viết đúng là cái rìu.', '🪓'], ['Điền vần: con …', 'ếch', ['ết'], 'Viết đúng là con ếch.', '🐸'],
      ['Điền vần: cái th… kẻ', 'ước', ['ướt'], 'Viết đúng là thước kẻ.', '📏'], ['Điền vần: áo bị …', 'ướt', ['ước'], 'Viết đúng là áo bị ướt.', '💦'],
      ['Điền vần: ngọn đ…', 'uốc', ['uốt'], 'Viết đúng là ngọn đuốc.'], ['Điền vần: đêm kh…', 'uya', ['uyu', 'ia'], 'Viết đúng là đêm khuya.', '🌙'],
      ['Điền vần: phụ h…', 'uynh', ['uych', 'inh'], 'Viết đúng là phụ huynh.'], ['Điền vần: kế h…', 'oạch', ['oanh', 'ạch'], 'Viết đúng là kế hoạch.'],
      ['Điền vần: thanh k…', 'iếm', ['ím'], 'Viết đúng là thanh kiếm.', '🗡️'], ['Điền vần: hiểu b…', 'iết', ['iếc'], 'Viết đúng là hiểu biết.'],
      ['Điền vần: xe b…', 'uýt', ['ít'], 'Viết đúng là xe buýt.', '🚌'], ['Từ nào viết đúng chính tả?', 'dòng kênh', ['dòng kên', 'giòng kênh'], 'Viết đúng là dòng kênh.'],
      ['Từ nào viết đúng chính tả?', 'dịp Tết', ['diệp Tết', 'dịp Tếch'], 'Viết đúng là dịp Tết.'], ['Từ nào viết đúng chính tả?', 'máy tính', ['máy tín', 'mái tính'], 'Viết đúng là máy tính.', '💻']] },
  { id: 'v5', g: 'Từ và câu', ref: 'Luyện tập cả học kì', h: 1, t: 'Từ chỉ sự vật, hoạt động, đặc điểm', teach: [
    { h: 'Từ chỉ sự vật', p: 'Chỉ người, con vật, đồ vật, cây cối: <b>cô giáo, con mèo, cái bàn, cây bàng</b>.' },
    { h: 'Từ chỉ hoạt động', p: 'Cho biết làm gì: <b>chạy, đọc, viết, nấu cơm, tưới cây</b>.' },
    { h: 'Từ chỉ đặc điểm', p: 'Cho biết như thế nào (màu sắc, hình dáng, tính nết): <b>đỏ, cao, tròn, chăm chỉ</b>.' }],
    bank: [
      ['Từ nào chỉ hoạt động?', 'quét nhà', ['cái chổi', 'sạch sẽ', 'ngôi nhà'], '“Quét nhà” là việc làm.'], ['Từ nào chỉ sự vật?', 'bút chì', ['viết', 'nhọn', 'vẽ'], '“Bút chì” là đồ vật.'],
      ['Từ nào chỉ đặc điểm?', 'mềm mại', ['tấm vải', 'may vá', 'cái kim'], '“Mềm mại” tả vải như thế nào.'], ['Nhóm nào gồm toàn từ chỉ hoạt động?', 'chạy, nhảy, hát', ['chạy, bàn, ghế', 'đỏ, xanh, vàng', 'hát, cao, thấp'], 'Chạy, nhảy, hát đều là hoạt động.'],
      ['Nhóm nào gồm toàn từ chỉ sự vật?', 'sông, núi, cây', ['sông, xanh, bơi', 'đi, đứng, ngồi', 'to, nhỏ, dài'], 'Sông, núi, cây đều là sự vật.'], ['Nhóm nào gồm toàn từ chỉ đặc điểm?', 'hiền lành, chăm chỉ', ['hiền lành, học bài', 'cô giáo, học sinh', 'đọc sách, chăm chỉ'], 'Cả hai từ đều chỉ tính nết.'],
      ['Trong câu “Chú mèo trèo lên cây cau.”, từ nào chỉ hoạt động?', 'trèo', ['chú mèo', 'cây cau', 'lên cây'], '“Trèo” là hoạt động của mèo.'], ['Trong câu “Bầu trời xanh ngắt.”, từ nào chỉ đặc điểm?', 'xanh ngắt', ['bầu trời', 'trời'], '“Xanh ngắt” tả màu của bầu trời.'],
      ['Từ nào KHÔNG cùng nhóm với các từ còn lại?', 'bơi lội', ['cá voi', 'san hô', 'con tôm'], '“Bơi lội” chỉ hoạt động, các từ còn lại chỉ sự vật.'], ['Từ nào trái nghĩa với “chăm chỉ”?', 'lười biếng', ['siêng năng', 'cần cù', 'vui vẻ'], 'Trái nghĩa với chăm chỉ là lười biếng.'],
      ['Từ nào trái nghĩa với “cao”?', 'thấp', ['to', 'dài', 'rộng'], 'Cao trái nghĩa với thấp.'], ['Từ nào có nghĩa giống với “siêng năng”?', 'chăm chỉ', ['lười biếng', 'thông minh', 'xinh đẹp'], 'Siêng năng và chăm chỉ có nghĩa giống nhau.']] },
  { id: 'v6', g: 'Từ và câu', ref: 'Luyện tập cả học kì', h: 1, t: 'Câu giới thiệu, nêu hoạt động, nêu đặc điểm', teach: [
    { h: 'Câu giới thiệu', p: 'Thường có từ <b>là</b>: “Mẹ em <b>là</b> bác sĩ.”' },
    { h: 'Câu nêu hoạt động', p: 'Cho biết ai <b>làm gì</b>: “Bố em <b>tưới cây</b>.”' },
    { h: 'Câu nêu đặc điểm', p: 'Cho biết ai, cái gì <b>thế nào</b>: “Mái tóc bà <b>bạc trắng</b>.”' }],
    bank: [
      ['Câu nào là câu giới thiệu?', 'Bạn Lan là lớp trưởng lớp em.', ['Bạn Lan rất xinh.', 'Bạn Lan đang đọc sách.'], 'Câu giới thiệu có từ “là”.'], ['Câu nào là câu nêu hoạt động?', 'Các bạn đang đá bóng.', ['Quả bóng tròn xoe.', 'Bóng đá là môn thể thao em thích.'], '“Đang đá bóng” cho biết các bạn làm gì.'],
      ['Câu nào là câu nêu đặc điểm?', 'Con đường làng rộng và đẹp.', ['Em đi học trên đường làng.', 'Đây là con đường làng.'], '“Rộng và đẹp” tả con đường thế nào.'], ['Câu “Bố em là thợ xây.” thuộc kiểu câu nào?', 'Câu giới thiệu', ['Câu nêu hoạt động', 'Câu nêu đặc điểm'], 'Có từ “là” để giới thiệu nghề của bố.'],
      ['Câu “Đàn chim hót líu lo trên cành.” thuộc kiểu câu nào?', 'Câu nêu hoạt động', ['Câu giới thiệu', 'Câu nêu đặc điểm'], '“Hót” là hoạt động của đàn chim.'], ['Câu “Hoa hồng thơm ngát.” thuộc kiểu câu nào?', 'Câu nêu đặc điểm', ['Câu giới thiệu', 'Câu nêu hoạt động'], '“Thơm ngát” là đặc điểm của hoa hồng.'],
      ['Chọn từ thích hợp: “Hà Nội … thủ đô của nước ta.”', 'là', ['làm', 'ở', 'có'], 'Câu giới thiệu dùng từ “là”.'],
      { o: 'Mẹ em là cô giáo.' }, { o: 'Cánh đồng lúa chín vàng rực.' }, { o: 'Em giúp bà nhặt rau.' }, { o: 'Đàn gà con chạy theo mẹ.' }, { o: 'Nước biển xanh và mát.' }] },
  { id: 'v7', g: 'Từ và câu', ref: 'Luyện tập cả học kì', h: 2, t: 'Dấu chấm, phẩy, chấm hỏi, chấm than', teach: [
    { h: 'Cuối câu dùng dấu gì?', p: 'Kể: dấu chấm <b>.</b> Hỏi: dấu chấm hỏi <b>?</b> Khen, ngạc nhiên, nhờ bảo: dấu chấm than <b>!</b>' },
    { h: 'Dấu phẩy', p: 'Dùng để ngăn cách các từ cùng loại: “Trong vườn có hoa hồng<b>,</b> hoa cúc và hoa huệ.”' }],
    bank: [
      ['Chọn dấu câu: “Hôm nay con học có vui không …”', '?', ['.', '!', ','], 'Đây là câu hỏi.'], ['Chọn dấu câu: “Ôi, bông hoa đẹp quá …”', '!', ['?', ','], 'Câu khen ngợi, bộc lộ cảm xúc.'],
      ['Chọn dấu câu: “Em đang làm bài tập …”', '.', ['?', ','], 'Câu kể kết thúc bằng dấu chấm.'], ['Chọn dấu câu: “Mấy giờ thì tàu chạy hả mẹ …”', '?', ['.', ',', '!'], 'Câu dùng để hỏi.'],
      ['Câu nào đặt dấu phẩy đúng?', 'Em thích cam, táo và nho.', ['Em thích, cam táo và nho.', 'Em, thích cam táo và nho.'], 'Dấu phẩy ngăn cách các loại quả.'], ['Câu nào đặt dấu phẩy đúng?', 'Chim sẻ, chim sâu bay đến vườn.', ['Chim sẻ chim, sâu bay đến vườn.', 'Chim sẻ chim sâu bay, đến vườn.'], 'Dấu phẩy ngăn cách tên hai loài chim.'],
      ['Câu nào viết đúng?', 'Bạn tên là gì?', ['Bạn tên là gì.', 'bạn tên là gì?'], 'Đầu câu viết hoa, cuối câu hỏi có dấu chấm hỏi.'], ['Câu nào viết đúng?', 'Chủ nhật, em về quê.', ['chủ nhật, em về quê.', 'Chủ nhật, em về quê?'], 'Đầu câu viết hoa, câu kể có dấu chấm.'],
      ['Tên riêng nào viết đúng?', 'sông Hồng', ['sông hồng', 'Sông hồng'], 'Tên riêng “Hồng” phải viết hoa.'], ['Tên người nào viết đúng?', 'Nguyễn Thị Hoa', ['Nguyễn thị Hoa', 'nguyễn Thị hoa'], 'Viết hoa chữ cái đầu mỗi tiếng trong tên người.'],
      ['Chọn dấu câu: “Con nhớ mặc áo ấm nhé …”', '!', ['?', ','], 'Lời dặn dò dùng dấu chấm than.'], ['“Trời mưa to … nước ngập cả sân.” Dấu nào điền vào chỗ trống?', ',', ['?', '!'], 'Dấu phẩy ngăn cách hai phần của câu.']] },
  { id: 'v8', g: 'Từ và câu', ref: 'Luyện tập cả học kì', h: 2, t: 'Hỏi: khi nào, ở đâu, vì sao, để làm gì', teach: [
    { h: 'Mỗi câu hỏi tìm một điều', p: '<b>Khi nào?</b> hỏi thời gian. <b>Ở đâu?</b> hỏi nơi chốn. <b>Vì sao?</b> hỏi lí do. <b>Để làm gì?</b> hỏi mục đích.' },
    { h: 'Ví dụ', p: '“Mùa hè, em ra biển để tắm mát.” Khi nào? <b>Mùa hè</b>. Ở đâu? <b>Ra biển</b>. Để làm gì? <b>Để tắm mát</b>.' }],
    bank: [
      ['“Mùa xuân, hoa đào nở.” Phần nào trả lời câu hỏi Khi nào?', 'Mùa xuân', ['hoa đào', 'nở'], '“Mùa xuân” chỉ thời gian.'], ['“Đàn trâu gặm cỏ trên đồi.” Phần nào trả lời câu hỏi Ở đâu?', 'trên đồi', ['đàn trâu', 'gặm cỏ'], '“Trên đồi” chỉ nơi chốn.'],
      ['“Em nghỉ học vì bị ốm.” Phần nào trả lời câu hỏi Vì sao?', 'vì bị ốm', ['em', 'nghỉ học'], '“Vì bị ốm” là lí do.'], ['“Chim tha rơm để làm tổ.” Phần nào trả lời câu hỏi Để làm gì?', 'để làm tổ', ['chim', 'tha rơm'], '“Để làm tổ” là mục đích.'],
      ['Chọn câu hỏi đúng cho phần in đậm: “Bé ngủ <b>trong nôi</b>.”', 'Bé ngủ ở đâu?', ['Bé ngủ khi nào?', 'Vì sao bé ngủ?'], '“Trong nôi” chỉ nơi chốn.'], ['Chọn câu hỏi đúng cho phần in đậm: “<b>Buổi tối</b>, cả nhà xem ti vi.”', 'Khi nào cả nhà xem ti vi?', ['Cả nhà xem ti vi ở đâu?', 'Cả nhà xem ti vi để làm gì?'], '“Buổi tối” chỉ thời gian.'],
      ['Chọn câu hỏi đúng cho phần in đậm: “Cây héo <b>vì thiếu nước</b>.”', 'Vì sao cây héo?', ['Cây héo khi nào?', 'Cây héo ở đâu?'], '“Vì thiếu nước” là lí do.'], ['Chọn câu hỏi đúng cho phần in đậm: “Em tập thể dục <b>để khoẻ mạnh</b>.”', 'Em tập thể dục để làm gì?', ['Em tập thể dục khi nào?', 'Em tập thể dục ở đâu?'], '“Để khoẻ mạnh” là mục đích.'],
      ['Câu trả lời nào đúng cho “Khi nào em được nghỉ hè?”', 'Cuối tháng Năm, em được nghỉ hè.', ['Em nghỉ hè ở quê.', 'Em nghỉ hè để vui chơi.'], 'Câu hỏi Khi nào cần trả lời về thời gian.'], ['Câu trả lời nào đúng cho “Cá sống ở đâu?”', 'Cá sống dưới nước.', ['Cá bơi rất nhanh.', 'Cá ăn rong rêu.'], 'Câu hỏi Ở đâu cần trả lời về nơi chốn.'],
      ['Điền từ: “… trời mưa nên chúng em không ra sân chơi.”', 'Vì', ['Để', 'Khi nào'], '“Vì … nên …” nói lí do và kết quả.'], ['Điền từ: “Bé đội mũ … che nắng.”', 'để', ['vì', 'ở'], '“Để che nắng” là mục đích.']] },
  { id: 'v10', g: 'Ôn tập', ref: 'Tuần 27 và 35', h: 2, t: 'Ôn đọc hiểu', teach: [
    { h: 'Cách làm bài đọc hiểu', p: 'Đọc cả bài một lượt. Đọc câu hỏi. Quay lại bài tìm <b>câu có chứa câu trả lời</b>. Đừng trả lời theo trí nhớ.' },
    { h: DOC1.t, p: DOC1.p }],
    bank: [
      ['Mùa hè, tán lá bàng được so sánh với gì?', 'chiếc ô khổng lồ', ['ngọn nến', 'người bạn'], 'Bài viết: “tán lá xoè rộng như chiếc ô khổng lồ”.', , DOC1], ['Lá bàng chuyển sang màu đỏ vào mùa nào?', 'mùa thu', ['mùa xuân', 'mùa hè', 'mùa đông'], 'Bài viết: “Mùa thu, lá bàng chuyển sang màu đỏ”.', , DOC1],
      ['Vì sao bạn nhỏ thường tưới nước cho cây?', 'Vì bạn coi cây như một người bạn', ['Vì cô giáo nhắc', 'Vì cây sắp đổ'], 'Câu cuối bài nói rõ lí do.', , DOC1], ['Mùa đông, cây bàng thế nào?', 'rụng hết lá', ['nhú búp non', 'xoè tán rộng'], 'Bài viết: “Mùa đông, cây rụng hết lá”.', , DOC1],
      ['Vì sao vịt con bị lạc?', 'Vì mải đuổi theo chuồn chuồn', ['Vì vịt mẹ bỏ đi', 'Vì trời tối'], 'Vịt con mải đuổi theo một con chuồn chuồn đỏ.', , DOC2], ['Ai đã giúp vịt con tìm mẹ?', 'bác ếch', ['con chuồn chuồn', 'bác rùa'], 'Bác ếch dẫn vịt con đi tìm mẹ.', , DOC2],
      ['Gặp lại mẹ, vịt con đã nói gì với bác ếch?', 'Lời cảm ơn', ['Lời xin lỗi', 'Lời chào tạm biệt'], 'Vịt con nói: “Cháu cảm ơn bác ếch ạ!”.', , DOC2], ['Câu chuyện khuyên bé điều gì?', 'Đi chơi phải theo sát người lớn', ['Không nên ra bờ ao có ếch', 'Nên đuổi bắt chuồn chuồn'], 'Vịt con rút ra bài học phải bám sát mẹ.', , DOC2],
      ['Vì sao Minh nấu cháo cho bà?', 'Vì bà bị đau chân', ['Vì Minh đói bụng', 'Vì bố mẹ dặn'], 'Minh thấy bà đau chân nên dậy nấu cháo.', , DOC3], ['Nồi cháo của Minh thế nào?', 'hơi loãng và nhạt', ['đặc và mặn', 'bị cháy'], 'Cháo hơi loãng, lại quên bỏ muối.', , DOC3],
      ['Vì sao bà vẫn khen cháo ngon?', 'Vì có tình thương của cháu', ['Vì cháo có nhiều thịt', 'Vì bà rất đói'], 'Bà nói trong bát cháo có tình thương của cháu.', , DOC3], ['Từ nào nói đúng về bạn Minh?', 'hiếu thảo', ['lười biếng', 'nghịch ngợm'], 'Minh biết quan tâm, chăm sóc bà.', , DOC3]] },
  { id: 'v11', g: 'Ôn tập', ref: 'Luyện viết đoạn cả học kì', h: 2, t: 'Tập viết đoạn văn 4 đến 5 câu', write: [
    { t: 'Kể về một việc em đã giúp đỡ bố mẹ', hint: ['Đó là việc gì? Em làm khi nào?', 'Em đã làm việc đó như thế nào?', 'Bố mẹ nói gì hoặc cảm thấy thế nào?', 'Em cảm thấy thế nào khi làm xong?'] },
    { t: 'Tả một đồ dùng học tập của em', hint: ['Đồ dùng đó là gì? Ai mua cho em?', 'Nó có hình dáng, màu sắc thế nào?', 'Em dùng nó để làm gì?', 'Em giữ gìn nó ra sao?'] },
    { t: 'Kể về một người em yêu quý', hint: ['Người đó là ai? Bao nhiêu tuổi, làm nghề gì?', 'Người đó có đặc điểm gì dễ nhớ?', 'Người đó chăm sóc, chơi với em thế nào?', 'Tình cảm của em với người đó?'] },
    { t: 'Kể về một buổi đi chơi của em', hint: ['Em đi đâu? Đi cùng ai? Khi nào?', 'Em nhìn thấy những gì?', 'Em đã làm gì ở đó?', 'Em thấy vui thế nào?'] },
    { t: 'Tả một cây em thích', hint: ['Đó là cây gì? Trồng ở đâu?', 'Thân, lá, hoa, quả thế nào?', 'Cây có ích gì?', 'Em chăm sóc cây ra sao?'] },
    { t: 'Kể về con vật em yêu thích', hint: ['Đó là con gì? Em thấy nó ở đâu?', 'Nó có hình dáng, màu lông thế nào?', 'Nó hay làm gì?', 'Vì sao em thích nó?'] },
    { t: 'Kể một việc em làm để bảo vệ môi trường', hint: ['Em đã làm việc gì? Ở đâu?', 'Em làm cùng ai?', 'Em làm như thế nào?', 'Việc đó có ích gì? Em thấy thế nào?'] },
    { t: 'Tả một đồ dùng trong nhà', hint: ['Đó là đồ dùng gì? Đặt ở đâu?', 'Nó có đặc điểm gì?', 'Nhà em dùng nó để làm gì?', 'Em giữ gìn nó ra sao?'] },
    { t: 'Kể về công việc của một người em biết', hint: ['Người đó là ai? Làm nghề gì?', 'Hằng ngày người đó làm những việc gì?', 'Công việc đó có ích gì?', 'Em nghĩ gì về công việc đó?'] }] }
];

/* ---------- TIẾNG ANH: từ [tiếng Anh, nghĩa, hình] ---------- */
const ANH = [
  { id: 'u9', ref: 'Unit 9, 10', h: 1, t: 'In the grocery store, At the zoo', vi: 'Ở cửa hàng, ở sở thú', v: [['yogurt', 'sữa chua', ''], ['yams', 'củ khoai', '🍠'], ['yo-yos', 'con quay yo-yo', '🪀'], ['zoo', 'sở thú', ''], ['zebra', 'ngựa vằn', '🦓'], ['zebu', 'bò u', '🐂']],
    s: [['What do you want?', 'Bạn muốn gì?'], ['I want some yogurt.', 'Mình muốn một ít sữa chua.'], ['Do you like the zebra?', 'Bạn có thích con ngựa vằn không?'], ['Yes, I do.', 'Có, mình thích.'], ['No, I don’t.', 'Không, mình không thích.']],
    bank: [['“What do you want?” Trả lời thế nào là đúng?', 'I want some yams.', ['Yes, I do.', 'It’s a zebu.'], 'Hỏi muốn gì thì trả lời “I want some…”'], ['“Do you like the zebu?” Trả lời thế nào là đúng?', 'Yes, I do.', ['Yes, it is.', 'I want some yogurt.'], 'Hỏi “Do you…?” thì trả lời “Yes, I do.” hoặc “No, I don’t.”'], ['Chọn từ đúng: “I want … yogurt.”', 'some', ['on', 'is'], '“some yogurt” nghĩa là một ít sữa chua.']] },
  { id: 'u11', ref: 'Unit 11, 12', h: 1, t: 'In the playground, At the café', vi: 'Ở sân chơi, ở quán', v: [['sliding', 'chơi cầu trượt', '🛝'], ['riding', 'đạp xe', '🚴'], ['driving', 'lái xe ô tô', '🚗'], ['grapes', 'quả nho', '🍇'], ['cake', 'bánh ngọt', '🎂'], ['table', 'cái bàn', '']],
    s: [['They’re driving cars.', 'Các bạn ấy đang lái ô tô.'], ['She’s riding a bike.', 'Bạn ấy đang đạp xe.'], ['The cake is on the table.', 'Cái bánh ở trên bàn.'], ['The grapes are on the table.', 'Chùm nho ở trên bàn.']],
    bank: [['Chọn từ đúng: “The cake … on the table.”', 'is', ['are', 'am'], 'Một cái bánh thì dùng “is”.'], ['Chọn từ đúng: “The grapes … on the table.”', 'are', ['is', 'am'], 'Nhiều quả nho thì dùng “are”.'], ['Chọn từ đúng: “They’re … bikes.”', 'riding', ['ride', 'table'], 'Việc đang làm thì dùng “riding”.']] },
  { id: 'u13', ref: 'Unit 13, 14', h: 2, t: 'In the maths class, At home', vi: 'Trong giờ Toán, ở nhà', v: [['eleven', 'số 11', '11'], ['twelve', 'số 12', '12'], ['thirteen', 'số 13', '13'], ['fourteen', 'số 14', '14'], ['fifteen', 'số 15', '15'], ['brother', 'anh hoặc em trai', ''], ['sister', 'chị hoặc em gái', ''], ['grandmother', 'bà', '👵']],
    s: [['What number is it?', 'Đây là số mấy?'], ['How old is your brother?', 'Anh trai bạn bao nhiêu tuổi?'], ['He’s fifteen.', 'Anh ấy mười lăm tuổi.'], ['Can you see the number thirteen?', 'Bạn có nhìn thấy số mười ba không?']],
    bank: [['“What number is it?” (12) Trả lời:', 'It’s twelve.', ['It’s eleven.', 'It’s fifteen.'], '12 là twelve.'], ['“What number is it?” (14) Trả lời:', 'It’s fourteen.', ['It’s four.', 'It’s thirteen.'], '14 là fourteen.'], ['“How old is your sister?” Trả lời thế nào là đúng?', 'She’s thirteen.', ['He’s thirteen.', 'It’s a zebra.'], 'Sister là nữ nên dùng “She”.']] },
  { id: 'u15', ref: 'Unit 15, 16', h: 2, t: 'In the clothes shop, At the campsite', vi: 'Cửa hàng quần áo, khu cắm trại', v: [['shirts', 'áo sơ mi', '👔'], ['shorts', 'quần soóc', '🩳'], ['shoes', 'đôi giày', '👟'], ['tent', 'cái lều', '⛺'], ['teapot', 'ấm trà', '🫖'], ['blanket', 'cái chăn', '']],
    s: [['Where are the shoes?', 'Đôi giày ở đâu?'], ['Over there.', 'Ở đằng kia.'], ['Look at the shirts.', 'Hãy nhìn những chiếc áo sơ mi.'], ['Is the blanket near the tent?', 'Cái chăn ở gần cái lều à?'], ['No, it isn’t.', 'Không phải.'], ['It’s in the tent.', 'Nó ở trong lều.']],
    bank: [['“Where are the shoes?” Trả lời thế nào là đúng?', 'Over there.', ['Yes, please.', 'He’s fifteen.'], '“Where” hỏi nơi chốn. “Over there” là ở đằng kia.'], ['“Is the teapot near the tent?” Trả lời thế nào là đúng?', 'No, it isn’t.', ['No, I don’t.', 'Over there.'], 'Hỏi “Is the…?” thì trả lời “Yes, it is.” hoặc “No, it isn’t.”'], ['Chọn từ đúng: “The blanket is … the tent.”', 'in', ['are', 'some'], '“in the tent” nghĩa là ở trong lều.']] }
];

/* ---------- Dựng câu hỏi ---------- */
let HAS_VOICE = false;            // app.js bật khi máy đọc được tiếng Anh
const fromBank = b => b.o ? order('Xếp các từ thành câu đúng', b.o, `Câu đúng: “${b.o}”`)
  : mcq(b[0], b[1], b[2], b[3], { ...(b[4] && { pic: `<div class="emo">${b[4]}</div>` }), ...(b[5] && { doc: b[5] }) });
function genAnh(L) {
  const V = L.v, P = V.filter(x => x[2]), w = pick(V), p = pick(P), oth = (x, i, from = V) => from.filter(y => y !== x).map(y => y[i]), say = t => ({ text: t, lang: 'en' });
  const kinds = [
    () => mcq(`“${w[0]}” nghĩa là gì?`, w[1], oth(w, 1), `${w[0]} nghĩa là ${w[1]}.`, { read: say(w[0]) }),
    () => mcq(`“${w[1]}” tiếng Anh là gì?`, w[0], oth(w, 0), `${w[1]} là ${w[0]}.`),
    () => mcq('Chọn từ đúng với hình', p[0], oth(p, 0), `Đây là ${p[0]} (${p[1]}).`, { pic: `<div class="emo">${p[2]}</div>` }),
    () => { const ls = [...w[0]].map((c, i) => [c, i]).filter(x => /[a-z]/.test(x[0]) && x[1]), [c, i] = pick(ls); return mcq(`Điền chữ cái còn thiếu: ${w[0].slice(0, i)}_${w[0].slice(i + 1)} (${w[1]})`, c, shuffle([...'aeioutnrsl']).filter(x => x !== c).slice(0, 3), `Viết đúng là ${w[0]}.`); },
    () => { const s = pick(L.s.filter(x => x[0].split(' ').length > 2)); return order(`Xếp thành câu: “${s[1]}”`, s[0], `Câu đúng: “${s[0]}”`); },
    () => fromBank(pick(L.bank)),
    () => { const s = pick(L.s), all = ANH.flatMap(x => x.s).filter(x => x !== s).map(x => x[1]); return mcq(`“${s[0]}” nghĩa là gì?`, s[1], shuffle(all).slice(0, 3), `“${s[0]}” nghĩa là “${s[1]}”`, { read: say(s[0]) }); }];
  const listen = () => mcq('Nghe và chọn hình đúng', p[2], oth(p, 2, P), `Bé vừa nghe: ${p[0]} (${p[1]}).`, { say: say(p[0]), big: 1 });
  return HAS_VOICE ? [...kinds, listen, listen] : kinds;
}
ANH.forEach(L => L.teach = [
  { h: 'Từ mới', p: 'Chạm vào từng từ để nghe và đọc theo.', words: L.v },
  { h: 'Mẫu câu', p: 'Chạm vào câu để nghe, rồi đọc to hai lần.', words: L.s.map(s => [s[0], s[1], '']) }]);

const SUBJ = {
  toan: { t: 'Toán', c: 'toan', L: TOAN }, 'tieng-viet': { t: 'Tiếng Việt', c: 'tv', L: TV }, 'tieng-anh': { t: 'Tiếng Anh', c: 'anh', L: ANH }
};
const LESSON = {};
for (const s in SUBJ) SUBJ[s].L.forEach((l, i) => { l.subj = s; l.i = i; LESSON[l.id] = l; });
const keyOf = q => q.q + (q.pic || '') + (q.say ? q.say.text : '') + (q.type === 'order' ? q.ans : q.ans);

function make(id, n, seen = new Set()) {
  const L = LESSON[id], out = []; if (L.write) return out;
  const src = L.gen ? shuffle(L.gen) : L.bank && !L.v ? shuffle(L.bank).map(b => () => fromBank(b)) : null;
  for (let i = 0, guard = 0; out.length < n && guard < 400; guard++, i++) {
    if (L.bank && !L.v && i >= src.length) break;
    const q = src ? src[i % src.length]() : (() => { const g = genAnh(L); return g[i % g.length](); })();
    const k = keyOf(q); if (seen.has(k)) continue;
    seen.add(k); out.push({ ...q, l: id });
  }
  return out;
}
/* Đề thi: chia đều các bài; Tiếng Việt luôn có một bài đọc hiểu */
function makeExam(s, n, half) {
  const Ls = SUBJ[s].L.filter(l => !l.write && (!half || l.h === 1)), seen = new Set(); let out = [];
  if (s === 'tieng-viet') {
    const all = Ls.concat(half ? [LESSON.v10] : []).flatMap(l => l.bank.filter(b => b[5]).map(b => [b, l.id])), d = pick([...new Set(all.map(x => x[0][5]))]), k = n >= 15 ? 4 : 2;
    out = shuffle(all.filter(x => x[0][5] === d)).slice(0, k).map(([b, l]) => ({ ...fromBank(b), l }));
  }
  const pool = shuffle(Ls.filter(l => l.id !== 'v10'));
  const rest = []; for (let i = 0; rest.length + out.length < n && i < 300; i++) { const q = make(pool[i % pool.length].id, 1, seen)[0]; if (q && !q.doc) rest.push(q); }
  return [...out, ...rest.sort((a, b) => LESSON[a.l].i - LESSON[b.l].i)];
}
if (typeof module !== 'undefined') module.exports = { soNho, quaNho, quaMuc, make, makeExam, LESSON, SUBJ, docSo, ANH, setVoice: v => HAS_VOICE = v };

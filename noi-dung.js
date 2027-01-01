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
  { id: 't1', h: 1, t: 'Phép nhân', teach: [
    { h: 'Nhân là cộng nhiều số giống nhau', p: 'Mỗi đĩa có 2 quả cam, có 3 đĩa. Số cam là 2 + 2 + 2 = 6. Ta viết gọn: <b>2 × 3 = 6</b>, đọc là “hai nhân ba bằng sáu”.', pic: groups(3, 2, '🍊') },
    { h: '2 được lấy 3 lần', p: 'Trong 2 × 3, số <b>2</b> là số được lấy, số <b>3</b> là số lần lấy.', pic: groups(3, 2, '🍓') },
    { h: 'Tên gọi trong phép nhân', p: 'Trong 2 × 3 = 6: 2 và 3 gọi là <b>thừa số</b>, 6 gọi là <b>tích</b>.' }],
    gen: [
      () => { const k = pick([2, 3, 4, 5]), n = between(2, 5); return num(`Mỗi nhóm có ${k} quả, có ${n} nhóm. Hỏi có tất cả bao nhiêu quả?`, k * n, `${k} được lấy ${n} lần: ${k} × ${n} = ${k * n}.`, { pic: groups(n, k, pick(['🍎', '🍋', '🍓'])) }); },
      () => { const k = pick([2, 3, 4, 5, 6]), n = between(3, 5), sum = Array(n).fill(k).join(' + '); return mcq(`${sum} viết thành phép nhân nào?`, `${k} × ${n}`, [`${k} × ${n + 1}`, `${k} + ${n}`, `${k} × ${n - 1}`, `${k + 1} × ${n}`], `Số ${k} được lấy ${n} lần nên viết là ${k} × ${n}.`); },
      () => { const k = pick([2, 3, 4, 5]), n = between(3, 5); return mcq(`${k} × ${n} bằng tổng nào?`, Array(n).fill(k).join(' + '), [Array(n - 1).fill(k).join(' + '), Array(n + 1).fill(k).join(' + '), `${k} + ${n}`], `${k} × ${n} là số ${k} được lấy ${n} lần.`); },
      () => { const k = pick([2, 5]), n = between(3, 9), what = pick(['tích', 'thừa số']); return what === 'tích' ? mcq(`Trong phép nhân ${k} × ${n} = ${k * n}, số nào là tích?`, k * n, [k, n], 'Tích là kết quả của phép nhân.') : mcq(`Trong phép nhân ${k} × ${n} = ${k * n}, hai số nào là thừa số?`, `${k} và ${n}`, [`${k} và ${k * n}`, `${n} và ${k * n}`], 'Hai số đem nhân với nhau gọi là thừa số.'); }] },
  { id: 't2', h: 1, t: 'Bảng nhân 2 và bảng nhân 5', teach: [
    { h: 'Bảng nhân 2', p: 'Mỗi lần thêm 2 đơn vị. Tích luôn là số chẵn: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.', tab: [2, '×'] },
    { h: 'Bảng nhân 5', p: 'Mỗi lần thêm 5 đơn vị. Mẹo nhớ: tích luôn có tận cùng là <b>0</b> hoặc <b>5</b>.', tab: [5, '×'] }],
    gen: [
      () => { const k = pick([2, 5]), n = between(1, 10); return num(`${k} × ${n} = ?`, k * n, `${k} × ${n} = ${k * n}. Bé đọc lại bảng nhân ${k} nhé.`); },
      () => { const k = pick([2, 5]), n = between(2, 10); return num(`${k} × ? = ${k * n}`, n, `Trong bảng nhân ${k}: ${k} × ${n} = ${k * n}.`); },
      () => { const n = between(3, 9); return pick([() => num(`Mỗi con gà có 2 chân. Hỏi ${n} con gà có bao nhiêu chân?`, 2 * n, `2 × ${n} = ${2 * n} (chân).`, { pic: `<div class="emo">🐔 × ${n}</div>` }), () => num(`Mỗi bông hoa có 5 cánh. Hỏi ${n} bông hoa có bao nhiêu cánh?`, 5 * n, `5 × ${n} = ${5 * n} (cánh).`, { pic: `<div class="emo">🌸 × ${n}</div>` })])(); },
      () => { const a = between(2, 9), b = between(2, 9), x = 2 * a, y = 5 * b, s = x > y ? '>' : x < y ? '<' : '='; return mcq(`Điền dấu thích hợp: 2 × ${a} … 5 × ${b}`, s, ['>', '<', '='], `2 × ${a} = ${x}, 5 × ${b} = ${y}. Vậy ${x} ${s} ${y}.`); },
      () => { const k = pick([2, 5]), i = between(1, 6); return num(`Điền số còn thiếu: ${k * i}, ${k * (i + 1)}, ${k * (i + 2)}, …`, k * (i + 3), `Mỗi số cách nhau ${k} đơn vị.`); }] },
  { id: 't3', h: 1, t: 'Phép chia', teach: [
    { h: 'Chia là chia đều', p: 'Có 6 cái kẹo, chia đều cho 3 bạn. Mỗi bạn được 2 cái. Ta viết: <b>6 : 3 = 2</b>, đọc là “sáu chia ba bằng hai”.', pic: groups(3, 2, '🍬') },
    { h: 'Từ phép nhân viết được hai phép chia', p: '2 × 5 = 10 nên <b>10 : 2 = 5</b> và <b>10 : 5 = 2</b>.' },
    { h: 'Tên gọi trong phép chia', p: 'Trong 10 : 2 = 5: 10 là <b>số bị chia</b>, 2 là <b>số chia</b>, 5 là <b>thương</b>.' }],
    gen: [
      () => { const g = pick([2, 3, 4, 5]), k = between(2, 5); return num(`Có ${g * k} cái kẹo chia đều cho ${g} bạn. Mỗi bạn được mấy cái?`, k, `${g * k} : ${g} = ${k} (cái kẹo).`, { pic: `<div class="groups"><span>${'🍬'.repeat(g * k)}</span></div>` }); },
      () => { const a = pick([2, 5]), b = pick([3, 4, 6, 7, 8, 9]), c = a * b; return mcq(`Từ ${a} × ${b} = ${c}, ta viết được phép chia nào?`, `${c} : ${a} = ${b}`, [`${c} : ${a} = ${b + 1}`, `${b} : ${a} = ${c}`, `${a} : ${c} = ${b}`], `Lấy tích chia cho thừa số này thì được thừa số kia: ${c} : ${a} = ${b}.`); },
      () => { const d = pick([2, 5]), q = pick([3, 4, 6, 7, 8]), n = d * q, [a, t] = pick([[n, 'số bị chia'], [d, 'số chia'], [q, 'thương']]); return mcq(`Trong phép chia ${n} : ${d} = ${q}, số nào là ${t}?`, a, [n, d, q], `${n} là số bị chia, ${d} là số chia, ${q} là thương.`); },
      () => { const k = pick([2, 5]), n = between(2, 6); return num(`Có ${k * n} quyển vở, xếp mỗi chồng ${k} quyển. Hỏi xếp được mấy chồng?`, n, `${k * n} : ${k} = ${n} (chồng).`); }] },
  { id: 't4', h: 1, t: 'Bảng chia 2 và bảng chia 5', teach: [
    { h: 'Bảng chia 2', p: 'Muốn nhớ bảng chia 2, bé nghĩ ngược từ bảng nhân 2. Ví dụ 2 × 7 = 14 nên 14 : 2 = 7.', tab: [2, ':'] },
    { h: 'Bảng chia 5', p: 'Nghĩ ngược từ bảng nhân 5. Ví dụ 5 × 6 = 30 nên 30 : 5 = 6.', tab: [5, ':'] }],
    gen: [
      () => { const k = pick([2, 5]), n = between(1, 10); return num(`${k * n} : ${k} = ?`, n, `Vì ${k} × ${n} = ${k * n} nên ${k * n} : ${k} = ${n}.`); },
      () => { const k = pick([2, 5]), n = between(2, 10); return num(`? : ${k} = ${n}`, k * n, `Lấy thương nhân với số chia: ${n} × ${k} = ${k * n}.`); },
      () => { const n = between(3, 9); return num(`Cô giáo chia đều ${5 * n} nhãn vở cho 5 bạn. Mỗi bạn được mấy nhãn vở?`, n, `${5 * n} : 5 = ${n} (nhãn vở).`); },
      () => { const n = between(3, 9); return num(`Có ${2 * n} chiếc đũa. Hỏi xếp được mấy đôi đũa?`, n, `Mỗi đôi có 2 chiếc: ${2 * n} : 2 = ${n} (đôi).`); },
      () => { const k = pick([2, 5]), n = between(2, 8), m = between(1, 9); return num(`${k * n} : ${k} + ${m} = ?`, n + m, `Chia trước: ${k * n} : ${k} = ${n}. Sau đó ${n} + ${m} = ${n + m}.`); }] },
  { id: 't5', h: 1, t: 'Khối trụ, khối cầu và đường gấp khúc', teach: [
    { h: 'Khối trụ', p: 'Hai đầu là hình tròn, thân cong: lon nước, hộp sữa đặc, khúc gỗ tròn.', pic: solid('Khối trụ') },
    { h: 'Khối cầu', p: 'Tròn đều mọi phía, lăn được theo mọi hướng: quả bóng, viên bi, quả địa cầu.', pic: solid('Khối cầu') },
    { h: 'Độ dài đường gấp khúc', p: 'Muốn tính độ dài đường gấp khúc, bé <b>cộng độ dài các đoạn thẳng</b> lại với nhau. Ví dụ: 3 cm + 4 cm + 2 cm = 9 cm.' }],
    gen: [
      () => { const k = pick(Object.keys(SOLID)); return mcq('Hình dưới đây là khối gì?', k, Object.keys(SOLID), `Đây là ${k.toLowerCase()}.`, { pic: solid(k) }); },
      () => { const [v, k] = pick([['Quả bóng đá', 'Khối cầu'], ['Viên bi', 'Khối cầu'], ['Quả địa cầu', 'Khối cầu'], ['Lon nước ngọt', 'Khối trụ'], ['Hộp sữa đặc', 'Khối trụ'], ['Cái cốc thẳng thành', 'Khối trụ'], ['Con xúc xắc', 'Khối lập phương'], ['Khối ru-bích', 'Khối lập phương'], ['Viên gạch xây nhà', 'Khối hộp chữ nhật'], ['Hộp đựng giày', 'Khối hộp chữ nhật']]); return mcq(`${v} có dạng khối gì?`, k, Object.keys(SOLID), `${v} có dạng ${k.toLowerCase()}.`); },
      () => { const a = between(2, 9), b = between(2, 9), c = between(2, 9); return num(`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Độ dài đường gấp khúc là bao nhiêu xăng-ti-mét?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c} (cm).`, { pic: `<svg class="fig" viewBox="0 0 300 110" role="img" aria-label="Đường gấp khúc ABCD"><path d="M20 80L100 25L190 80L275 30" fill="none" stroke="#d4401c" stroke-width="5" stroke-linejoin="round"/><g fill="var(--ink)" font-size="17" text-anchor="middle"><text x="18" y="102">A</text><text x="100" y="17">B</text><text x="190" y="102">C</text><text x="280" y="22">D</text><text x="45" y="44">${a} cm</text><text x="163" y="44">${b} cm</text><text x="250" y="72">${c} cm</text></g></svg>` }); }] },
  { id: 't6', h: 1, t: 'Các số đến 1000', teach: [
    { h: 'Trăm, chục, đơn vị', p: '10 đơn vị = 1 chục. 10 chục = 1 trăm. <b>10 trăm = 1 nghìn</b> (1000).', pic: blocks(2, 3, 5) },
    { h: 'Đọc và viết số', p: 'Số gồm 2 trăm, 3 chục, 5 đơn vị viết là <b>235</b>, đọc là “hai trăm ba mươi lăm”. Hàng chục là 0 thì đọc “linh”: 305 là “ba trăm linh năm”.' },
    { h: 'Viết số thành tổng', p: '235 = 200 + 30 + 5. Nếu có số 0 thì bỏ qua: 305 = 300 + 5.' }],
    gen: [
      () => { const h = between(1, 4), t = between(0, 6), o = between(1, 9), n = h * 100 + t * 10 + o; return num('Có tất cả bao nhiêu ô vuông nhỏ?', n, `${h} trăm, ${t} chục, ${o} đơn vị là ${n}.`, { pic: blocks(h, t, o) }); },
      () => { const n = between(101, 999), t = Math.floor(n / 10) % 10, o = n % 10, h = Math.floor(n / 100); return mcq(`Số ${n} đọc là gì?`, docSo(n), [docSo(h * 100 + o * 10 + t), docSo((h % 9 + 1) * 100 + t * 10 + o), docSo(h * 100 + t * 10 + (o + 1) % 10), docSo(h * 100 + (t + 1) % 10 * 10 + o)], `${n} đọc là “${docSo(n)}”.`); },
      () => { const n = between(101, 999); return num(`Viết số: “${docSo(n)}”`, n, `“${docSo(n)}” viết là ${n}.`); },
      () => { const n = between(101, 998); return Math.random() < .5 ? num(`Số liền sau của ${n} là số nào?`, n + 1, `Số liền sau thì thêm 1: ${n} + 1 = ${n + 1}.`) : num(`Số liền trước của ${n} là số nào?`, n - 1, `Số liền trước thì bớt 1: ${n} − 1 = ${n - 1}.`); },
      () => { const h = between(1, 9), t = between(1, 9), o = between(1, 9), n = h * 100 + t * 10 + o; return mcq(`${n} viết thành tổng nào?`, `${h * 100} + ${t * 10} + ${o}`, [`${h * 100} + ${t} + ${o}`, `${h * 100} + ${o * 10} + ${t}`, `${h * 10} + ${t * 10} + ${o}`], `${n} gồm ${h} trăm, ${t} chục, ${o} đơn vị.`); }] },
  { id: 't7', h: 1, t: 'So sánh các số đến 1000', teach: [
    { h: 'So sánh từ trái sang phải', p: 'So sánh <b>hàng trăm</b> trước. Bằng nhau thì so <b>hàng chục</b>. Lại bằng nhau thì so <b>hàng đơn vị</b>.' },
    { h: 'Ví dụ', p: '432 và 428: hàng trăm đều là 4, hàng chục 3 > 2, vậy <b>432 > 428</b>.' }],
    gen: [
      () => { const a = between(101, 999), b = pick([a, a + pick([-1, 1]) * between(1, 9), between(101, 999)]), s = a > b ? '>' : a < b ? '<' : '='; return mcq(`Điền dấu thích hợp: ${a} … ${b}`, s, ['>', '<', '='], `${a} ${s} ${b}. Bé so sánh từ hàng trăm trước.`); },
      () => { const h = between(1, 8) * 100, a = shuffle([...new Set([h + between(1, 30), h + between(31, 60), h + between(61, 99), h + 100 + between(1, 30)])]), big = Math.random() < .5, x = big ? Math.max(...a) : Math.min(...a); return mcq(`Số nào ${big ? 'lớn' : 'bé'} nhất?`, x, a, `Trong các số trên, ${x} ${big ? 'lớn' : 'bé'} nhất.`); },
      () => { const h = between(1, 8) * 100, a = [h + between(1, 40), h + between(41, 99), h + 100 + between(1, 99)]; return mcq('Dãy nào xếp theo thứ tự từ bé đến lớn?', a.join(', '), [[a[1], a[0], a[2]], [a[2], a[1], a[0]], [a[0], a[2], a[1]]].map(x => x.join(', ')), `Từ bé đến lớn: ${a.join(' < ')}.`); },
      () => { const h = between(1, 8), t = between(1, 8), o = between(2, 8); return mcq(`Chữ số nào điền vào ô trống để ${h}${t}□ > ${h}${t}${o}?`, o + 1, [o, o - 1, o - 2], `Hai số có hàng trăm và hàng chục bằng nhau nên hàng đơn vị phải lớn hơn ${o}.`); }] },
  { id: 't8', h: 2, t: 'Đề-xi-mét, mét, ki-lô-mét và tiền Việt Nam', teach: [
    { h: 'Đơn vị đo độ dài', p: '<b>1 dm = 10 cm</b><br><b>1 m = 10 dm = 100 cm</b><br><b>1 km = 1000 m</b>' },
    { h: 'Dùng đơn vị nào?', p: 'Cái bút chì: xăng-ti-mét. Chiều cao cái cửa: mét. Đường từ tỉnh này sang tỉnh khác: ki-lô-mét.' },
    { h: 'Tiền Việt Nam', p: 'Tờ 1000 đồng bằng 2 tờ 500 đồng, bằng 5 tờ 200 đồng, bằng 10 tờ 100 đồng.', pic: note(1000) + note(500) + note(200) }],
    gen: [
      () => { const n = between(2, 9); return pick([() => num(`${n} dm = ? cm`, n * 10, `1 dm = 10 cm nên ${n} dm = ${n * 10} cm.`), () => num(`${n} m = ? dm`, n * 10, `1 m = 10 dm nên ${n} m = ${n * 10} dm.`), () => num(`${n} m = ? cm`, n * 100, `1 m = 100 cm nên ${n} m = ${n * 100} cm.`), () => num(`${n * 10} cm = ? dm`, n, `10 cm = 1 dm nên ${n * 10} cm = ${n} dm.`), () => num('1 km = ? m', 1000, '1 ki-lô-mét bằng 1000 mét.')])(); },
      () => { const [v, d] = pick([['Chiều dài bút chì khoảng 15 …', 'cm'], ['Cột cờ trường em cao khoảng 8 …', 'm'], ['Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 120 …', 'km'], ['Chiều dài bảng lớp khoảng 3 …', 'm'], ['Cục tẩy dài khoảng 4 …', 'cm']]); return mcq(`Chọn đơn vị thích hợp: ${v}`, d, ['cm', 'm', 'km'], `Đơn vị hợp lí nhất là ${d}.`); },
      () => { const a = between(12, 60), b = between(11, 39), s = Math.random() < .5; return s ? num(`${a} m + ${b} m = ? m`, a + b, `${a} + ${b} = ${a + b}, giữ nguyên đơn vị mét.`) : num(`${a + b} km − ${b} km = ? km`, a, `${a + b} − ${b} = ${a}, giữ nguyên đơn vị ki-lô-mét.`); },
      () => { const a = shuffle([500, 200, 200, 100, 100]).slice(0, 3), s = a.reduce((x, y) => x + y); return num('Có tất cả bao nhiêu đồng?', s, `${a.join(' + ')} = ${s} (đồng).`, { pic: a.map(note).join('') }); },
      () => { const [v, k] = pick([[500, 2], [200, 5], [100, 10]]); return num(`1000 đồng đổi được mấy tờ ${v} đồng?`, k, `${k} tờ ${v} đồng là 1000 đồng.`, { pic: note(1000) }); }] },
  { id: 't9', h: 2, t: 'Cộng, trừ không nhớ trong phạm vi 1000', teach: [
    { h: 'Đặt tính thẳng cột', p: 'Viết đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm. Tính từ <b>phải sang trái</b>.', pic: column(325, 143, '+') },
    { h: 'Cùng tính nhé', p: '5 cộng 3 bằng 8, viết 8. 2 cộng 4 bằng 6, viết 6. 3 cộng 1 bằng 4, viết 4. Vậy 325 + 143 = <b>468</b>.' }],
    gen: [
      () => { const d = [0, 0, 0].map((_, i) => { const a = between(1, i ? 8 : 7); return [a, between(i ? 0 : 1, 9 - a)]; }), a = +d.map(x => x[0]).join(''), b = +d.map(x => x[1]).join(''); return num(`${a} + ${b} = ?`, a + b, `Cộng từ phải sang trái được ${a + b}.`, { pic: column(a, b, '+') }); },
      () => { const d = [0, 0, 0].map((_, i) => { const a = between(i ? 1 : 2, 9); return [a, between(i ? 0 : 1, i ? a : a - 1)]; }), a = +d.map(x => x[0]).join(''), b = +d.map(x => x[1]).join(''); return num(`${a} − ${b} = ?`, a - b, `Trừ từ phải sang trái được ${a - b}.`, { pic: column(a, b, '−') }); },
      () => { const a = between(1, 5), b = between(1, 9 - a); return num(`${a}00 + ${b}00 = ?`, (a + b) * 100, `${a} trăm + ${b} trăm = ${a + b} trăm.`); },
      () => { const a = between(2, 5) * 100 + between(0, 4) * 10 + between(0, 4), b = between(1, 3) * 100 + between(1, 4) * 10 + between(1, 5); return mcq(`Kết quả của ${a} + ${b} là:`, a + b, near(a + b, [1, 10, 100]), `${a} + ${b} = ${a + b}.`); }] },
  { id: 't10', h: 2, t: 'Cộng, trừ có nhớ trong phạm vi 1000', teach: [
    { h: 'Cộng có nhớ', p: '7 cộng 5 bằng 12, <b>viết 2 nhớ 1</b>. 4 cộng 2 bằng 6, thêm 1 bằng 7, viết 7. 2 cộng 1 bằng 3, viết 3. Vậy 247 + 125 = <b>372</b>.', pic: column(247, 125, '+') },
    { h: 'Trừ có nhớ', p: '2 không trừ được 5, lấy <b>12 trừ 5 bằng 7, viết 7 nhớ 1</b>. 2 thêm 1 bằng 3, 7 trừ 3 bằng 4, viết 4. 3 trừ 1 bằng 2, viết 2. Vậy 372 − 125 = <b>247</b>.', pic: column(372, 125, '−') }],
    gen: [
      () => { const o = between(3, 9), p = between(11 - o, 9), t = between(1, 7), u = between(0, 8 - t), h = between(1, 6), k = between(1, 9 - h), a = h * 100 + t * 10 + o, b = k * 100 + u * 10 + p; return num(`${a} + ${b} = ?`, a + b, `${o} + ${p} = ${o + p}, viết ${(o + p) % 10} nhớ 1. Kết quả là ${a + b}.`, { pic: column(a, b, '+') }); },
      () => { const o = between(0, 6), p = between(o + 1, 9), t = between(2, 9), u = between(0, t - 1), h = between(2, 9), k = between(1, h - 1), a = h * 100 + t * 10 + o, b = k * 100 + u * 10 + p; return num(`${a} − ${b} = ?`, a - b, `${o} không trừ được ${p}, lấy ${o + 10} − ${p} = ${o + 10 - p}, nhớ 1. Kết quả là ${a - b}.`, { pic: column(a, b, '−') }); },
      () => { const a = between(13, 58), b = between(13, 39), o = (a % 10 + b % 10) % 10; return mcq(`Kết quả của ${a} + ${b} là:`, a + b, near(a + b, [1, 10]), `${a} + ${b} = ${a + b}.`); }] },
  { id: 't11', h: 2, t: 'Xem đồng hồ', teach: [
    { h: 'Kim ngắn chỉ giờ, kim dài chỉ phút', p: '1 ngày = 24 giờ. 1 giờ = 60 phút. Kim dài chỉ số 12 là giờ đúng.', pic: clock(8, 0) },
    { h: 'Kim dài chỉ số 3 là 15 phút', p: 'Đồng hồ chỉ 8 giờ 15 phút.', pic: clock(8, 15) },
    { h: 'Kim dài chỉ số 6 là 30 phút', p: '8 giờ 30 phút còn gọi là 8 giờ rưỡi.', pic: clock(8, 30) }],
    gen: [
      () => { const h = between(1, 12), m = pick([0, 15, 30]), f = (h, m) => `${h} giờ${m ? ` ${m} phút` : ''}`, n = h % 12 + 1; return mcq('Đồng hồ chỉ mấy giờ?', f(h, m), [f(n, m), f(h, (m + 15) % 45), f(h, (m + 30) % 45)], `Kim ngắn cho biết ${h} giờ, kim dài chỉ số ${m / 5 || 12}. Vậy là ${f(h, m)}.`, { pic: clock(h, m) }); },
      () => { const h = between(13, 22); return num(`${h} giờ còn gọi là mấy giờ ${h < 18 ? 'chiều' : h < 22 ? 'tối' : 'đêm'}?`, h - 12, `${h} − 12 = ${h - 12}.`); },
      () => { const a = between(7, 9), b = between(1, 3); return num(`Lớp học bắt đầu lúc ${a} giờ và kết thúc lúc ${a + b} giờ. Lớp học kéo dài mấy giờ?`, b, `${a + b} − ${a} = ${b} (giờ).`); },
      () => pick([num('1 giờ = ? phút', 60, '1 giờ có 60 phút.'), num('1 ngày = ? giờ', 24, '1 ngày có 24 giờ.'), num('Nửa giờ là bao nhiêu phút?', 30, '1 giờ là 60 phút, nửa giờ là 30 phút.')])] },
  { id: 't12', h: 2, t: 'Biểu đồ tranh và khả năng xảy ra', teach: [
    { h: 'Đọc biểu đồ tranh', p: 'Mỗi hình là một quả. Đếm số hình ở từng hàng rồi so sánh.', pic: picto([['Cam', '🍊', 4], ['Táo', '🍎', 6], ['Chuối', '🍌', 3]]) },
    { h: 'Chắc chắn, có thể, không thể', p: 'Hộp chỉ có bóng đỏ. Lấy 1 quả: <b>chắc chắn</b> là bóng đỏ, <b>không thể</b> là bóng xanh. Nếu hộp có cả hai màu thì <b>có thể</b> lấy được bóng đỏ.' }],
    gen: [
      () => { const ks = shuffle([3, 4, 5, 6, 7]).slice(0, 3), rows = [['Mèo', '🐱', ks[0]], ['Chó', '🐶', ks[1]], ['Thỏ', '🐰', ks[2]]], m = Math.max(...ks), r = rows.find(x => x[2] === m), pic = picto(rows); return pick([() => mcq('Con vật nào nhiều nhất?', r[0], rows.map(x => x[0]), `${r[0]} có ${m} con, nhiều nhất.`, { pic }), () => num('Có tất cả bao nhiêu con vật?', ks.reduce((a, b) => a + b), `${ks.join(' + ')} = ${ks.reduce((a, b) => a + b)} (con).`, { pic }), () => { const [a, b] = ks[0] > ks[1] ? [0, 1] : [1, 0]; return num(`Số ${rows[a][0].toLowerCase()} nhiều hơn số ${rows[b][0].toLowerCase()} mấy con?`, ks[a] - ks[b], `${ks[a]} − ${ks[b]} = ${ks[a] - ks[b]} (con).`, { pic }); }])(); },
      () => { const [d, c, a] = pick([['Trong hộp chỉ có 5 quả bóng đỏ. Lấy ra 1 quả, quả đó … là bóng đỏ.', '🔴🔴🔴🔴🔴', 'chắc chắn'], ['Trong hộp chỉ có 5 quả bóng xanh. Lấy ra 1 quả, quả đó … là bóng đỏ.', '🔵🔵🔵🔵🔵', 'không thể'], ['Trong hộp có 3 bóng đỏ và 2 bóng xanh. Lấy ra 1 quả, quả đó … là bóng xanh.', '🔴🔴🔴🔵🔵', 'có thể'], ['Trong túi có 4 kẹo cam và 1 kẹo xanh. Lấy ra 1 cái, cái đó … là kẹo cam.', '🟠🟠🟠🟠🟢', 'có thể'], ['Tung một con xúc xắc có các mặt từ 1 đến 6 chấm. Mặt trên … có 7 chấm.', '🎲', 'không thể']]); return mcq(d, a, ['chắc chắn', 'có thể', 'không thể'], `Từ đúng là “${a}”.`, { pic: `<div class="emo">${c}</div>` }); }] },
  { id: 't13', h: 2, t: 'Giải bài toán có lời văn', teach: [
    { h: 'Ba bước giải toán', p: 'Một: đọc kĩ, tìm xem bài <b>cho biết gì</b> và <b>hỏi gì</b>. Hai: chọn phép tính. Ba: tính, viết lời giải và đáp số.' },
    { h: 'Nhiều hơn thì cộng, ít hơn thì trừ', p: 'Nam có 20 viên bi, Việt có <b>nhiều hơn</b> Nam 5 viên: Việt có 20 + 5 = 25 viên. Nếu Việt có <b>ít hơn</b> Nam 5 viên: Việt có 20 − 5 = 15 viên.' },
    { h: 'Hơn kém nhau bao nhiêu?', p: 'Muốn biết hai số hơn kém nhau bao nhiêu, lấy số lớn trừ số bé.' }],
    gen: [
      () => { const [x, y] = shuffle(TEN), a = between(120, 450), b = between(12, 49); return Math.random() < .5 ? num(`${x} gấp được ${a} ngôi sao. ${y} gấp được nhiều hơn ${x} ${b} ngôi sao. Hỏi ${y} gấp được bao nhiêu ngôi sao?`, a + b, `Nhiều hơn thì cộng: ${a} + ${b} = ${a + b} (ngôi sao).`) : num(`${x} có ${a} nhãn vở. ${y} có ít hơn ${x} ${b} nhãn vở. Hỏi ${y} có bao nhiêu nhãn vở?`, a - b, `Ít hơn thì trừ: ${a} − ${b} = ${a - b} (nhãn vở).`); },
      () => { const a = between(210, 480), b = between(105, 199); return num(`Trường có ${a} học sinh nam và ${b} học sinh nữ. Số học sinh nam hơn số học sinh nữ bao nhiêu bạn?`, a - b, `Lấy số lớn trừ số bé: ${a} − ${b} = ${a - b} (bạn).`); },
      () => { const a = between(150, 400), b = between(110, 300); return num(`Buổi sáng cửa hàng bán ${a} kg gạo, buổi chiều bán ${b} kg gạo. Cả ngày bán được bao nhiêu ki-lô-gam gạo?`, a + b, `${a} + ${b} = ${a + b} (kg).`); },
      () => { const n = between(3, 9), k = pick([2, 5]); return num(`Mỗi hộp có ${k} cái bánh. Hỏi ${n} hộp như thế có bao nhiêu cái bánh?`, k * n, `${k} được lấy ${n} lần: ${k} × ${n} = ${k * n} (cái bánh).`); },
      () => { const a = between(300, 600), b = between(110, 250); return num(`Một trang trại có ${a} con gà, đã bán ${b} con. Hỏi còn lại bao nhiêu con gà?`, a - b, `${a} − ${b} = ${a - b} (con gà).`); }] }
];

/* ---------- TIẾNG VIỆT: [câu hỏi, đáp án, [đáp án sai], giải thích] ---------- */
const DOC1 = { t: 'Cây bàng trước lớp', p: 'Trước cửa lớp em có một cây bàng già. Mùa xuân, những búp lá non xanh mơn mởn nhú ra như ngọn nến. Mùa hè, tán lá xoè rộng như chiếc ô khổng lồ, che mát cho chúng em vui chơi. Mùa thu, lá bàng chuyển sang màu đỏ. Mùa đông, cây rụng hết lá, đứng im lặng trong gió lạnh. Em thường tưới nước cho cây vì em coi cây như một người bạn.' };
const DOC2 = { t: 'Chú vịt con đi lạc', p: 'Buổi sáng, vịt con theo mẹ ra bờ ao. Mải đuổi theo một con chuồn chuồn đỏ, vịt con bị lạc trong bụi cỏ rậm. Vịt con sợ quá, bật khóc. Bác ếch ngồi trên lá sen nghe thấy, liền nhảy đến hỏi thăm. Bác ếch dẫn vịt con men theo bờ ao, vừa đi vừa gọi to. Vịt mẹ nghe tiếng, chạy lại ôm con vào lòng. Vịt con khoanh cánh: “Cháu cảm ơn bác ếch ạ!”. Từ đó, đi đâu vịt con cũng nhớ bám sát mẹ.' };
const DOC3 = { t: 'Bữa sáng của bà', p: 'Chủ nhật, bố mẹ đi vắng, Minh ở nhà với bà. Thấy bà bị đau chân, Minh dậy sớm vo gạo và nhờ bà chỉ cách nấu cháo. Nồi cháo hơi loãng, lại quên bỏ muối. Vậy mà bà ăn hết cả bát và khen ngon. Minh nếm thử rồi ngạc nhiên hỏi: “Sao cháo nhạt thế mà bà khen ngon ạ?”. Bà cười: “Vì trong bát cháo có tình thương của cháu”.' };
const TV = [
  { id: 'v1', h: 1, t: 'Chính tả c/k, g/gh, ng/ngh', teach: [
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
  { id: 'v2', h: 1, t: 'Phân biệt ch/tr và s/x', teach: [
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
  { id: 'v3', h: 1, t: 'Phân biệt r/d/gi và l/n', teach: [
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
  { id: 'v4', h: 1, t: 'Dấu hỏi, dấu ngã và vần khó', teach: [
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
  { id: 'v5', h: 1, t: 'Từ chỉ sự vật, hoạt động, đặc điểm', teach: [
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
  { id: 'v6', h: 1, t: 'Câu giới thiệu, nêu hoạt động, nêu đặc điểm', teach: [
    { h: 'Câu giới thiệu', p: 'Thường có từ <b>là</b>: “Mẹ em <b>là</b> bác sĩ.”' },
    { h: 'Câu nêu hoạt động', p: 'Cho biết ai <b>làm gì</b>: “Bố em <b>tưới cây</b>.”' },
    { h: 'Câu nêu đặc điểm', p: 'Cho biết ai, cái gì <b>thế nào</b>: “Mái tóc bà <b>bạc trắng</b>.”' }],
    bank: [
      ['Câu nào là câu giới thiệu?', 'Bạn Lan là lớp trưởng lớp em.', ['Bạn Lan rất xinh.', 'Bạn Lan đang đọc sách.'], 'Câu giới thiệu có từ “là”.'], ['Câu nào là câu nêu hoạt động?', 'Các bạn đang đá bóng.', ['Quả bóng tròn xoe.', 'Bóng đá là môn thể thao em thích.'], '“Đang đá bóng” cho biết các bạn làm gì.'],
      ['Câu nào là câu nêu đặc điểm?', 'Con đường làng rộng và đẹp.', ['Em đi học trên đường làng.', 'Đây là con đường làng.'], '“Rộng và đẹp” tả con đường thế nào.'], ['Câu “Bố em là thợ xây.” thuộc kiểu câu nào?', 'Câu giới thiệu', ['Câu nêu hoạt động', 'Câu nêu đặc điểm'], 'Có từ “là” để giới thiệu nghề của bố.'],
      ['Câu “Đàn chim hót líu lo trên cành.” thuộc kiểu câu nào?', 'Câu nêu hoạt động', ['Câu giới thiệu', 'Câu nêu đặc điểm'], '“Hót” là hoạt động của đàn chim.'], ['Câu “Hoa hồng thơm ngát.” thuộc kiểu câu nào?', 'Câu nêu đặc điểm', ['Câu giới thiệu', 'Câu nêu hoạt động'], '“Thơm ngát” là đặc điểm của hoa hồng.'],
      ['Chọn từ thích hợp: “Hà Nội … thủ đô của nước ta.”', 'là', ['làm', 'ở', 'có'], 'Câu giới thiệu dùng từ “là”.'],
      { o: 'Mẹ em là cô giáo.' }, { o: 'Cánh đồng lúa chín vàng rực.' }, { o: 'Em giúp bà nhặt rau.' }, { o: 'Đàn gà con chạy theo mẹ.' }, { o: 'Nước biển xanh và mát.' }] },
  { id: 'v7', h: 2, t: 'Dấu chấm, phẩy, chấm hỏi, chấm than', teach: [
    { h: 'Cuối câu dùng dấu gì?', p: 'Kể: dấu chấm <b>.</b> Hỏi: dấu chấm hỏi <b>?</b> Khen, ngạc nhiên, nhờ bảo: dấu chấm than <b>!</b>' },
    { h: 'Dấu phẩy', p: 'Dùng để ngăn cách các từ cùng loại: “Trong vườn có hoa hồng<b>,</b> hoa cúc và hoa huệ.”' }],
    bank: [
      ['Chọn dấu câu: “Hôm nay con học có vui không …”', '?', ['.', '!', ','], 'Đây là câu hỏi.'], ['Chọn dấu câu: “Ôi, bông hoa đẹp quá …”', '!', ['?', ','], 'Câu khen ngợi, bộc lộ cảm xúc.'],
      ['Chọn dấu câu: “Em đang làm bài tập …”', '.', ['?', ','], 'Câu kể kết thúc bằng dấu chấm.'], ['Chọn dấu câu: “Mấy giờ thì tàu chạy hả mẹ …”', '?', ['.', ',', '!'], 'Câu dùng để hỏi.'],
      ['Câu nào đặt dấu phẩy đúng?', 'Em thích cam, táo và nho.', ['Em thích, cam táo và nho.', 'Em, thích cam táo và nho.'], 'Dấu phẩy ngăn cách các loại quả.'], ['Câu nào đặt dấu phẩy đúng?', 'Chim sẻ, chim sâu bay đến vườn.', ['Chim sẻ chim, sâu bay đến vườn.', 'Chim sẻ chim sâu bay, đến vườn.'], 'Dấu phẩy ngăn cách tên hai loài chim.'],
      ['Câu nào viết đúng?', 'Bạn tên là gì?', ['Bạn tên là gì.', 'bạn tên là gì?'], 'Đầu câu viết hoa, cuối câu hỏi có dấu chấm hỏi.'], ['Câu nào viết đúng?', 'Chủ nhật, em về quê.', ['chủ nhật, em về quê.', 'Chủ nhật, em về quê?'], 'Đầu câu viết hoa, câu kể có dấu chấm.'],
      ['Tên riêng nào viết đúng?', 'sông Hồng', ['sông hồng', 'Sông hồng'], 'Tên riêng “Hồng” phải viết hoa.'], ['Tên người nào viết đúng?', 'Nguyễn Thị Hoa', ['Nguyễn thị Hoa', 'nguyễn Thị hoa'], 'Viết hoa chữ cái đầu mỗi tiếng trong tên người.'],
      ['Chọn dấu câu: “Con nhớ mặc áo ấm nhé …”', '!', ['?', ','], 'Lời dặn dò dùng dấu chấm than.'], ['“Trời mưa to … nước ngập cả sân.” Dấu nào điền vào chỗ trống?', ',', ['?', '!'], 'Dấu phẩy ngăn cách hai phần của câu.']] },
  { id: 'v8', h: 2, t: 'Hỏi: khi nào, ở đâu, vì sao, để làm gì', teach: [
    { h: 'Mỗi câu hỏi tìm một điều', p: '<b>Khi nào?</b> hỏi thời gian. <b>Ở đâu?</b> hỏi nơi chốn. <b>Vì sao?</b> hỏi lí do. <b>Để làm gì?</b> hỏi mục đích.' },
    { h: 'Ví dụ', p: '“Mùa hè, em ra biển để tắm mát.” Khi nào? <b>Mùa hè</b>. Ở đâu? <b>Ra biển</b>. Để làm gì? <b>Để tắm mát</b>.' }],
    bank: [
      ['“Mùa xuân, hoa đào nở.” Phần nào trả lời câu hỏi Khi nào?', 'Mùa xuân', ['hoa đào', 'nở'], '“Mùa xuân” chỉ thời gian.'], ['“Đàn trâu gặm cỏ trên đồi.” Phần nào trả lời câu hỏi Ở đâu?', 'trên đồi', ['đàn trâu', 'gặm cỏ'], '“Trên đồi” chỉ nơi chốn.'],
      ['“Em nghỉ học vì bị ốm.” Phần nào trả lời câu hỏi Vì sao?', 'vì bị ốm', ['em', 'nghỉ học'], '“Vì bị ốm” là lí do.'], ['“Chim tha rơm để làm tổ.” Phần nào trả lời câu hỏi Để làm gì?', 'để làm tổ', ['chim', 'tha rơm'], '“Để làm tổ” là mục đích.'],
      ['Chọn câu hỏi đúng cho phần in đậm: “Bé ngủ <b>trong nôi</b>.”', 'Bé ngủ ở đâu?', ['Bé ngủ khi nào?', 'Vì sao bé ngủ?'], '“Trong nôi” chỉ nơi chốn.'], ['Chọn câu hỏi đúng cho phần in đậm: “<b>Buổi tối</b>, cả nhà xem ti vi.”', 'Khi nào cả nhà xem ti vi?', ['Cả nhà xem ti vi ở đâu?', 'Cả nhà xem ti vi để làm gì?'], '“Buổi tối” chỉ thời gian.'],
      ['Chọn câu hỏi đúng cho phần in đậm: “Cây héo <b>vì thiếu nước</b>.”', 'Vì sao cây héo?', ['Cây héo khi nào?', 'Cây héo ở đâu?'], '“Vì thiếu nước” là lí do.'], ['Chọn câu hỏi đúng cho phần in đậm: “Em tập thể dục <b>để khoẻ mạnh</b>.”', 'Em tập thể dục để làm gì?', ['Em tập thể dục khi nào?', 'Em tập thể dục ở đâu?'], '“Để khoẻ mạnh” là mục đích.'],
      ['Câu trả lời nào đúng cho “Khi nào em được nghỉ hè?”', 'Cuối tháng Năm, em được nghỉ hè.', ['Em nghỉ hè ở quê.', 'Em nghỉ hè để vui chơi.'], 'Câu hỏi Khi nào cần trả lời về thời gian.'], ['Câu trả lời nào đúng cho “Cá sống ở đâu?”', 'Cá sống dưới nước.', ['Cá bơi rất nhanh.', 'Cá ăn rong rêu.'], 'Câu hỏi Ở đâu cần trả lời về nơi chốn.'],
      ['Điền từ: “… trời mưa nên chúng em không ra sân chơi.”', 'Vì', ['Để', 'Khi nào'], '“Vì … nên …” nói lí do và kết quả.'], ['Điền từ: “Bé đội mũ … che nắng.”', 'để', ['vì', 'ở'], '“Để che nắng” là mục đích.']] },
  { id: 'v9', h: 2, t: 'Từ ngữ về thiên nhiên, quê hương, nghề nghiệp', teach: [
    { h: 'Bốn mùa và cây cối', p: 'Xuân ấm áp, hạ nắng nóng, thu mát mẻ, đông lạnh giá. Các bộ phận của cây: rễ, thân, cành, lá, hoa, quả.' },
    { h: 'Nghề nghiệp', p: 'Nông dân trồng lúa, bác sĩ khám bệnh, ngư dân đánh cá, thợ may may quần áo.' },
    { h: 'Quê hương', p: 'Cánh đồng, luỹ tre, dòng sông, mái đình… là những từ gợi nhớ quê hương.' }],
    bank: [
      ['Ai là người khám và chữa bệnh?', 'bác sĩ', ['thợ may', 'nông dân', 'phi công'], 'Bác sĩ khám và chữa bệnh.', '🩺'], ['Ai là người làm ra lúa gạo?', 'nông dân', ['ngư dân', 'ca sĩ', 'thợ điện'], 'Nông dân trồng lúa.', '🌾'],
      ['Ai là người đánh bắt cá trên biển?', 'ngư dân', ['nông dân', 'bộ đội', 'thợ mộc'], 'Ngư dân làm nghề đánh cá.', '🎣'], ['Bộ phận nào của cây hút nước từ đất?', 'rễ', ['lá', 'hoa', 'quả'], 'Rễ cây hút nước và chất nuôi cây.'],
      ['Từ nào tả thời tiết mùa đông ở miền Bắc?', 'lạnh giá', ['nóng nực', 'oi bức'], 'Mùa đông ở miền Bắc lạnh giá.', '🧣'], ['Từ nào KHÔNG chỉ cây cối?', 'hòn đá', ['cây tre', 'hoa sen', 'cây lúa'], 'Hòn đá không phải là cây.'],
      ['Từ nào chỉ con vật sống ở biển?', 'cá mập', ['con trâu', 'con sóc', 'con gà'], 'Cá mập sống ở biển.', '🌊'], ['Nhóm nào gồm toàn cây ăn quả?', 'cam, xoài, mít', ['cam, hoa hồng, lúa', 'bàng, phượng, xoài', 'mít, rau cải, sen'], 'Cam, xoài, mít đều cho quả ăn được.'],
      ['Việc nào giúp bảo vệ cây xanh?', 'tưới nước cho cây', ['bẻ cành', 'khắc lên thân cây', 'giẫm lên cỏ'], 'Tưới nước giúp cây lớn.'], ['Điền từ vào câu tục ngữ: “Ăn quả nhớ kẻ … cây”', 'trồng', ['hái', 'bán', 'chặt'], 'Câu tục ngữ nhắc ta biết ơn người trồng cây.'],
      ['Từ nào chỉ tình cảm với quê hương?', 'yêu mến', ['xa lạ', 'chạy nhảy', 'đông đúc'], '“Yêu mến” là từ chỉ tình cảm.'], ['Thủ đô của nước Việt Nam là thành phố nào?', 'Hà Nội', ['Huế', 'Đà Nẵng', 'Cần Thơ'], 'Hà Nội là thủ đô nước ta.']] },
  { id: 'v10', h: 2, t: 'Đọc hiểu', teach: [
    { h: 'Cách làm bài đọc hiểu', p: 'Đọc cả bài một lượt. Đọc câu hỏi. Quay lại bài tìm <b>câu có chứa câu trả lời</b>. Đừng trả lời theo trí nhớ.' },
    { h: DOC1.t, p: DOC1.p }],
    bank: [
      ['Mùa hè, tán lá bàng được so sánh với gì?', 'chiếc ô khổng lồ', ['ngọn nến', 'người bạn'], 'Bài viết: “tán lá xoè rộng như chiếc ô khổng lồ”.', , DOC1], ['Lá bàng chuyển sang màu đỏ vào mùa nào?', 'mùa thu', ['mùa xuân', 'mùa hè', 'mùa đông'], 'Bài viết: “Mùa thu, lá bàng chuyển sang màu đỏ”.', , DOC1],
      ['Vì sao bạn nhỏ thường tưới nước cho cây?', 'Vì bạn coi cây như một người bạn', ['Vì cô giáo nhắc', 'Vì cây sắp đổ'], 'Câu cuối bài nói rõ lí do.', , DOC1], ['Mùa đông, cây bàng thế nào?', 'rụng hết lá', ['nhú búp non', 'xoè tán rộng'], 'Bài viết: “Mùa đông, cây rụng hết lá”.', , DOC1],
      ['Vì sao vịt con bị lạc?', 'Vì mải đuổi theo chuồn chuồn', ['Vì vịt mẹ bỏ đi', 'Vì trời tối'], 'Vịt con mải đuổi theo một con chuồn chuồn đỏ.', , DOC2], ['Ai đã giúp vịt con tìm mẹ?', 'bác ếch', ['con chuồn chuồn', 'bác rùa'], 'Bác ếch dẫn vịt con đi tìm mẹ.', , DOC2],
      ['Gặp lại mẹ, vịt con đã nói gì với bác ếch?', 'Lời cảm ơn', ['Lời xin lỗi', 'Lời chào tạm biệt'], 'Vịt con nói: “Cháu cảm ơn bác ếch ạ!”.', , DOC2], ['Câu chuyện khuyên bé điều gì?', 'Đi chơi phải theo sát người lớn', ['Không nên ra bờ ao có ếch', 'Nên đuổi bắt chuồn chuồn'], 'Vịt con rút ra bài học phải bám sát mẹ.', , DOC2],
      ['Vì sao Minh nấu cháo cho bà?', 'Vì bà bị đau chân', ['Vì Minh đói bụng', 'Vì bố mẹ dặn'], 'Minh thấy bà đau chân nên dậy nấu cháo.', , DOC3], ['Nồi cháo của Minh thế nào?', 'hơi loãng và nhạt', ['đặc và mặn', 'bị cháy'], 'Cháo hơi loãng, lại quên bỏ muối.', , DOC3],
      ['Vì sao bà vẫn khen cháo ngon?', 'Vì có tình thương của cháu', ['Vì cháo có nhiều thịt', 'Vì bà rất đói'], 'Bà nói trong bát cháo có tình thương của cháu.', , DOC3], ['Từ nào nói đúng về bạn Minh?', 'hiếu thảo', ['lười biếng', 'nghịch ngợm'], 'Minh biết quan tâm, chăm sóc bà.', , DOC3]] },
  { id: 'v11', h: 2, t: 'Tập viết đoạn văn 4 đến 5 câu', write: [
    { t: 'Kể về một việc em đã giúp đỡ bố mẹ', hint: ['Đó là việc gì? Em làm khi nào?', 'Em đã làm việc đó như thế nào?', 'Bố mẹ nói gì hoặc cảm thấy thế nào?', 'Em cảm thấy thế nào khi làm xong?'] },
    { t: 'Tả một đồ dùng học tập của em', hint: ['Đồ dùng đó là gì? Ai mua cho em?', 'Nó có hình dáng, màu sắc thế nào?', 'Em dùng nó để làm gì?', 'Em giữ gìn nó ra sao?'] },
    { t: 'Kể về một người em yêu quý', hint: ['Người đó là ai? Bao nhiêu tuổi, làm nghề gì?', 'Người đó có đặc điểm gì dễ nhớ?', 'Người đó chăm sóc, chơi với em thế nào?', 'Tình cảm của em với người đó?'] },
    { t: 'Kể về một buổi đi chơi của em', hint: ['Em đi đâu? Đi cùng ai? Khi nào?', 'Em nhìn thấy những gì?', 'Em đã làm gì ở đó?', 'Em thấy vui thế nào?'] },
    { t: 'Tả một cây em thích', hint: ['Đó là cây gì? Trồng ở đâu?', 'Thân, lá, hoa, quả thế nào?', 'Cây có ích gì?', 'Em chăm sóc cây ra sao?'] }] }
];

/* ---------- TIẾNG ANH: từ [tiếng Anh, nghĩa, hình] ---------- */
const ANH = [
  { id: 'a1', h: 1, t: 'In the kitchen, at the café', vi: 'Trong bếp, ở quán', v: [['juice', 'nước ép', '🧃'], ['jam', 'mứt', ''], ['jelly', 'thạch', ''], ['cake', 'bánh ngọt', '🎂'], ['grapes', 'quả nho', '🍇'], ['table', 'cái bàn', ''], ['milk', 'sữa', '🥛'], ['egg', 'quả trứng', '🥚']],
    s: [['Pass me the jam, please.', 'Làm ơn đưa cho mình lọ mứt.'], ['The cake is on the table.', 'Cái bánh ở trên bàn.'], ['Here you are.', 'Của bạn đây.']],
    bank: [['Bạn đưa đồ cho người khác và nói:', 'Here you are.', ['Good night.', 'How old are you?'], '“Here you are.” nghĩa là “Của bạn đây.”'], ['Chọn từ đúng: “The cake is … the table.”', 'on', ['and', 'you'], '“on the table” nghĩa là trên bàn.']] },
  { id: 'a2', h: 1, t: 'In the village, at the grocery store', vi: 'Ở làng quê, ở cửa hàng', v: [['van', 'xe tải nhỏ', '🚐'], ['village', 'ngôi làng', ''], ['volleyball', 'bóng chuyền', '🏐'], ['yogurt', 'sữa chua', ''], ['yam', 'khoai', '🍠'], ['yo-yo', 'con quay yo-yo', '🪀'], ['banana', 'quả chuối', '🍌'], ['apple', 'quả táo', '🍎']],
    s: [['I want some yogurt.', 'Mình muốn một ít sữa chua.'], ['Can you draw a van?', 'Bạn vẽ được xe tải nhỏ không?'], ['Yes, I can.', 'Có, mình làm được.']],
    bank: [['“Can you draw a van?” Trả lời thế nào là đúng?', 'Yes, I can.', ['Yes, it is.', 'I am seven.'], 'Hỏi “Can you…?” thì trả lời “Yes, I can.” hoặc “No, I can’t.”'], ['Chọn từ đúng: “I want … yogurt.”', 'some', ['on', 'is'], '“some yogurt” nghĩa là một ít sữa chua.']] },
  { id: 'a3', h: 1, t: 'At the zoo, in the playground', vi: 'Ở sở thú, ở sân chơi', v: [['zebra', 'ngựa vằn', '🦓'], ['zoo', 'sở thú', ''], ['lion', 'sư tử', '🦁'], ['monkey', 'con khỉ', '🐒'], ['elephant', 'con voi', '🐘'], ['sliding', 'chơi cầu trượt', ''], ['riding', 'đạp xe, cưỡi', '🚴'], ['driving', 'lái xe', '']],
    s: [['I like the zebra.', 'Mình thích con ngựa vằn.'], ['They are riding bikes.', 'Các bạn ấy đang đạp xe.'], ['What are they doing?', 'Các bạn ấy đang làm gì?']],
    bank: [['“What are they doing?” Trả lời thế nào là đúng?', 'They are riding bikes.', ['It is a zebra.', 'Yes, I can.'], 'Câu hỏi về hoạt động đang làm.'], ['Chọn từ đúng: “I … the zebra.”', 'like', ['am', 'is'], '“I like…” nghĩa là mình thích…']] },
  { id: 'a4', h: 2, t: 'Numbers 11 to 20, my family', vi: 'Số 11 đến 20, gia đình', v: [['eleven', 'số 11', '11'], ['twelve', 'số 12', '12'], ['thirteen', 'số 13', '13'], ['fourteen', 'số 14', '14'], ['fifteen', 'số 15', '15'], ['sixteen', 'số 16', '16'], ['seventeen', 'số 17', '17'], ['eighteen', 'số 18', '18'], ['nineteen', 'số 19', '19'], ['twenty', 'số 20', '20'], ['brother', 'anh hoặc em trai', ''], ['sister', 'chị hoặc em gái', ''], ['grandmother', 'bà', '👵'], ['grandfather', 'ông', '👴']],
    s: [['What number is it?', 'Đây là số mấy?'], ['How old is your brother?', 'Anh trai bạn bao nhiêu tuổi?'], ['My sister is eighteen.', 'Chị mình mười tám tuổi.']],
    bank: [['“What number is it?” (15) Trả lời:', 'It’s fifteen.', ['It’s fifty.', 'It’s five.'], '15 là fifteen.'], ['“How old is your brother?” Trả lời thế nào là đúng?', 'He’s nineteen.', ['She’s my sister.', 'It’s a yo-yo.'], '“How old” hỏi tuổi, brother là nam nên dùng “He”.']] },
  { id: 'a5', h: 2, t: 'At the clothes shop, at the campsite', vi: 'Cửa hàng quần áo, khu cắm trại', v: [['shirt', 'áo sơ mi', '👔'], ['shorts', 'quần soóc', '🩳'], ['shoes', 'đôi giày', '👟'], ['dress', 'váy liền', '👗'], ['hat', 'cái mũ', '👒'], ['tent', 'cái lều', '⛺'], ['blanket', 'cái chăn', ''], ['teapot', 'ấm trà', '🫖']],
    s: [['Where are the shoes?', 'Đôi giày ở đâu?'], ['Over there.', 'Ở đằng kia.'], ['Is he near the tent?', 'Bạn ấy ở gần cái lều à?'], ['No, he isn’t.', 'Không, bạn ấy không ở đó.']],
    bank: [['“Where are the shoes?” Trả lời thế nào là đúng?', 'Over there.', ['Yes, please.', 'I’m fine.'], '“Where” hỏi nơi chốn. “Over there” là ở đằng kia.'], ['Chọn từ đúng: “Where … the shoes?”', 'are', ['is', 'am'], '“shoes” là số nhiều nên dùng “are”.']] }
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
    const d = pick([DOC1, DOC2, DOC3]), k = n >= 15 ? 4 : 2;
    out = shuffle(LESSON.v10.bank.filter(b => b[5] === d)).slice(0, k).map(b => ({ ...fromBank(b), l: 'v10' }));
  }
  const pool = shuffle(Ls.filter(l => l.id !== 'v10'));
  const rest = []; for (let i = 0; rest.length + out.length < n && i < 300; i++) rest.push(...make(pool[i % pool.length].id, 1, seen));
  return [...out, ...rest.sort((a, b) => LESSON[a.l].i - LESSON[b.l].i)];
}
if (typeof module !== 'undefined') module.exports = { make, makeExam, LESSON, SUBJ, docSo, ANH, setVoice: v => HAS_VOICE = v };

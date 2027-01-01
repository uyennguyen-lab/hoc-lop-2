/* TRÒ CHƠI CÁ SẤU LÊN BỜ: cảnh vượt sông. Tệp này chỉ lo hình ảnh và luật chơi;
   câu hỏi, vé, sao và lịch sử do app.js đưa vào (cau) và nhận lại (xong). */
const CaSau = (() => {
  const H = 360, BUOC = 172, BO = 200, DA = 236, MUOI = '#10243f'; // BO: mặt bờ cỏ, DA: mặt tảng đá
  const NV = { nam: { ten: 'Bạn Nam', quan: '#1f6fd6' }, mai: { ten: 'Bạn Mai', quan: '#e0457b' } };
  const nguoi = k => {
    const nu = k === 'mai', da = '#ffd9b3', toc = '#3a2a22';
    return `<g class="ao"><rect x="-33" y="-68" width="20" height="34" rx="8" fill="#ff8a3c"/><rect x="-33" y="-54" width="20" height="6" fill="#d9641a"/></g>
    <g data-p="chan1"><rect x="-13" y="-28" width="10" height="25" rx="4" fill="${da}"/><rect x="-15" y="-7" width="17" height="8" rx="4" fill="#d4401c"/></g><g data-p="chan2"><rect x="3" y="-28" width="10" height="25" rx="4" fill="${da}"/><rect x="2" y="-7" width="17" height="8" rx="4" fill="#d4401c"/></g>
    ${nu ? `<path d="M-15-46h30l7 24h-44z" fill="${NV.mai.quan}"/>` : `<path d="M-16-46h32v23H3l-3-9-3 9h-13z" fill="${NV.nam.quan}"/>`}
    <g data-p="tay1"><path d="M-12-62v25" stroke="${da}" stroke-width="9" stroke-linecap="round"/></g>
    <rect x="-17" y="-70" width="34" height="29" rx="10" fill="#fff"/><path d="M-8-70l8 9 8-9" fill="none" stroke="#9fc4ec" stroke-width="4"/>
    <g data-p="tay2"><path d="M13-62v25" stroke="${da}" stroke-width="9" stroke-linecap="round"/></g>
    ${nu ? `<ellipse cx="-27" cy="-82" rx="9" ry="15" fill="${toc}" transform="rotate(18 -27 -82)"/><circle cx="-22" cy="-93" r="5" fill="#ff5d8f"/>` : ''}
    <circle cx="0" cy="-90" r="24" fill="${da}"/><path d="M-24-88Q-26-118 2-116Q27-113 24-90Q14-104-4-103Q-18-102-24-88z" fill="${toc}"/>
    <path d="M-25-100Q-20-126 4-124Q26-120 25-101z" fill="#ffd23f"/><path d="M12-105h28q3 6-4 7H12z" fill="#f0b400"/>
    <g data-p="mat"><circle cx="4" cy="-87" r="3.800" fill="${MUOI}"/><circle cx="17" cy="-87" r="3.800" fill="${MUOI}"/></g><ellipse cx="-3" cy="-78" rx="5" ry="3" fill="#ff9d8a" opacity=".7"/><path data-p="mieng" d="M5-78Q11-70 17-78" fill="none" stroke="${MUOI}" stroke-width="2.500" stroke-linecap="round"/>`;
  };
  const sau = `<g data-p="duoi"><path d="M-52-6Q-104-16-126-50Q-134 6-54 22z" fill="#5fb845"/><path d="M-84-20l-4-13 13 7zM-106-34l-5-12 13 6z" fill="#3f8f2e"/></g>
    <g data-p="chan"><rect x="-52" y="20" width="18" height="22" rx="8" fill="#4fa538"/><rect x="18" y="20" width="18" height="22" rx="8" fill="#4fa538"/><rect x="-32" y="22" width="18" height="22" rx="8" fill="#5fb845"/><rect x="36" y="22" width="18" height="22" rx="8" fill="#5fb845"/></g>
    <path d="M-52-20l9-15 9 13 9-16 9 15 9-14 9 14z" fill="#3f8f2e"/><ellipse cx="-8" cy="4" rx="64" ry="30" fill="#6cc650"/><ellipse cx="-4" cy="18" rx="50" ry="15" fill="#dcf5b5"/>
    <g><path d="M-16-31Q-34 4-16 36" fill="none" stroke="#ff7fa6" stroke-width="15" stroke-linecap="round"/><path d="M-16-31Q-34 4-16 36" fill="none" stroke="#fff" stroke-width="15" stroke-dasharray="13 15"/></g>
    <g data-p="dau"><g data-p="ham"><rect x="46" y="0" width="66" height="19" rx="9" fill="#58b03f"/><path d="M58 4h46" stroke="#ff8f8f" stroke-width="5" stroke-linecap="round"/></g>
    <ellipse cx="52" cy="-12" rx="32" ry="27" fill="#6cc650"/><rect x="50" y="-20" width="70" height="27" rx="13" fill="#6cc650"/><path d="M84 6l5 9 5-9zM100 6l5 9 5-9z" fill="#fff"/>
    <circle cx="111" cy="-13" r="3" fill="#3f8f2e"/><circle cx="102" cy="-15" r="3" fill="#3f8f2e"/>
    <circle cx="42" cy="-36" r="15" fill="#6cc650"/><circle cx="68" cy="-36" r="15" fill="#6cc650"/><circle cx="43" cy="-37" r="11" fill="#fff"/><circle cx="69" cy="-37" r="11" fill="#fff"/>
    <g data-p="nguoi"><circle cx="46" cy="-36" r="6" fill="${MUOI}"/><circle cx="72" cy="-36" r="6" fill="${MUOI}"/><circle cx="48" cy="-39" r="2.200" fill="#fff"/><circle cx="74" cy="-39" r="2.200" fill="#fff"/></g>
    <ellipse cx="58" cy="-4" rx="9" ry="5" fill="#ff9db0"/></g>`;
  const daSvg = i => [
    `<ellipse cx="0" cy="20" rx="56" ry="15" fill="#2f8fc4" opacity=".55"/><path d="M-52 14Q-50-6-22-8Q4-14 28-7Q52-2 52 14Q40 32 0 32T-52 14z" fill="#8c98a8"/><path d="M-44 6Q-38-6-12-7Q14-11 32-4Q46 0 42 7Q8 16-44 6z" fill="#c3ccd7"/><path d="M-50 15q14 9 30 8" stroke="#6f7c8e" stroke-width="3" fill="none"/>`,
    `<ellipse cx="0" cy="20" rx="60" ry="14" fill="#2f8fc4" opacity=".55"/><rect x="-58" y="-9" width="112" height="33" rx="16" fill="#a86a3a"/><path d="M-40 0h60M-28 12h66" stroke="#7d4a24" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="7.500" rx="12" ry="16" fill="#e9c08f"/><ellipse cx="50" cy="7.500" rx="6" ry="9" fill="none" stroke="#a86a3a" stroke-width="2.500"/><path d="M-34-9q-4-16-16-14q2 12 16 14z" fill="#6cc650"/>`,
    `<ellipse cx="0" cy="14" rx="60" ry="15" fill="#2f8fc4" opacity=".55"/><path d="M-56 6Q-52-9 0-9T56 6Q50 21 0 21T-56 6z" fill="#3da35a"/><path d="M-50 3Q-44-6 0-6T50 3Q40 12 0 12T-50 3z" fill="#5cc477"/><path d="M0 3L-36-2M0 3L34-3M0 3L-16 11M0 3L20 11" stroke="#3da35a" stroke-width="2"/><g transform="translate(-44 -4)"><circle r="5" cy="-9" fill="#ff9dc0"/><circle r="5" cx="-7" cy="-3" fill="#ffb9d2"/><circle r="5" cx="7" cy="-3" fill="#ffb9d2"/><circle r="4" cy="-3" fill="#ffd23f"/></g>`][i % 3];
  const cay = (x, y, s, c = '#4f9e4a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-22" width="10" height="26" fill="#8a5a35"/><circle cy="-44" r="26" fill="${c}"/><circle cx="-18" cy="-32" r="18" fill="${c}"/><circle cx="18" cy="-32" r="18" fill="${c}"/><circle cx="-8" cy="-52" r="9" fill="#fff" opacity=".18"/></g>`;
  const song = (y, w, a, c, o = 1) => { let d = `M-160 ${y}`; for (let x = -160; x < w + 160; x += 80) d += `q20 ${-a} 40 0t40 0`; return `<path d="${d}V${H + 40}H-160z" fill="${c}" opacity="${o}"/>`; };

  function choi({ goc, n, nv = 'nam', ban = '', layCau, am, xong, giam = false, doc = s => s, giay = () => 0, doiThu = null }) {
    const PHAI = BO + 20 + n * BUOC, xDa = i => i === 0 ? 150 : i === n ? PHAI + 95 : 150 + i * BUOC + (i === 1 ? 10 : 0), yDa = i => i === 0 || i === n ? BO + 8 : DA - 6 + (i % 2 ? 6 : -4);
    goc.innerHTML = `<div class="cs-canh"><svg class="cs-svg" role="img" aria-label="Dòng sông có các tảng đá, bạn nhỏ đang vượt sông, cá sấu bơi theo sau"></svg><div class="cs-hud"><span class="cs-tim" role="img"></span><ol class="cs-duong" aria-hidden="true"></ol><span class="cs-sao"></span></div><div class="cs-loi" role="status" aria-live="polite"></div></div><div class="cs-hoi"></div>`;
    const $ = s => goc.querySelector(s), svg = $('.cs-svg'); let W = 900, live = true, t = 0, raf = 0, truoc = 0;
    let buoc = 0, tim = 3, sao = 0, chuoi = 0, dung = 0, hoi = 0, q = null, saiCau = 0, khoa = true; const kq = [], dsSai = [];
    const K = { x: xDa(0), y: yDa(0), r: 0, sx: 1, sy: 1, nhay: 0, tren: false }, C = { x: -600, y: 312, gap: 0, tx: 0, ham: 0, bo: false, mang: false }, cam = { x: 0 }, hat = [], nhun = Array(n + 1).fill(0), viec = [];
    const KC = () => [.13, .15, .24, .33].map(k => Math.min(k * W, [120, 160, 270, 380][[.13, .15, .24, .33].indexOf(k)])); // khoảng cách cá sấu theo số lượt còn lại
    /* Đối thủ đua ở làn phía sau; d.con là thời gian tới cú nhảy kế tiếp, chỉ chạy khi câu hỏi đang mở */
    const xR = i => i === 0 ? 226 : i === n ? PHAI + 168 : xDa(i) + 84, yR = i => i === 0 || i === n ? 190 : 196;
    const D = doiThu && { buoc: 0, x: xR(0), y: yR(0), con: null, r: 0, sy: 1, nhay: 0, nhat: 0 };
    const nhip = () => { const h = D.buoc - buoc; return doiThu.nhip * tong * (h >= 2 ? 1.25 : h <= -2 ? .65 : 1) * (.87 + Math.random() * .26); };
    function thuDua(dt) { if (!D || D.nhat || D.nhay || khoa || !live) return; D.con ??= nhip(); D.con -= dt; if (D.con <= 0) thuNhay(); }
    async function thuNhay() {
      const x0 = D.x, y0 = D.y, i = D.buoc + 1, x1 = xR(i), y1 = yR(i); D.nhay = 1; D.buoc = i; hud();
      if (i === n && buoc < n) { D.nhat = 1; loi(`${doiThu.ten} tới bờ trước rồi! Bé sang nốt để lấy sao nhé.`, 'canh'); am.hong?.(); } else if (i === n - 1 && buoc < n) loi(`${doiThu.ten} chỉ còn một bước nữa, nhanh lên!`, 'canh'); else if (i === buoc + 1) loi(`${doiThu.ten} vừa vượt lên trước!`, 'canh');
      await chay(560, p => { D.x = x0 + (x1 - x0) * p; D.y = y0 + (y1 - y0) * p - (giam ? 24 : 56) * 4 * p * (1 - p); D.r = giam ? 0 : Math.sin(p * Math.PI) * 9; }); D.nhay = 0; D.r = 0; if (i < n) ban1(x1, y1 + 8, 7, ['#fff', '#c9f1ff']); D.con = nhip();
    }
    const than = Array.from({ length: n - 1 }, (_, i) => `<g data-da="${i + 1}">${daSvg(i)}</g>`).join('');
    function dung1() {
      const r = $('.cs-canh').getBoundingClientRect(); W = Math.max(420, H * r.width / Math.max(1, r.height)); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const dai = PHAI + W + 900;
      svg.innerHTML = `<defs><linearGradient id="csTroi" x2="0" y2="1"><stop stop-color="#7fd4ff"/><stop offset="1" stop-color="#e4f8ff"/></linearGradient><linearGradient id="csNuoc" x2="0" y2="1"><stop stop-color="#7fdcf2"/><stop offset="1" stop-color="#2ba3dc"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#csTroi)"/><g transform="translate(${W * .6} 62)"><g data-l="nang"><path d="${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `M${34 * Math.cos(a)} ${34 * Math.sin(a)}L${46 * Math.cos(a)} ${46 * Math.sin(a)}`; }).join('')}" stroke="#ffc21a" stroke-width="6" stroke-linecap="round"/></g><circle r="27" fill="#ffd23f"/><path d="M-9 6Q0 15 9 6" stroke="#c98a00" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-9" cy="-4" r="3" fill="#c98a00"/><circle cx="9" cy="-4" r="3" fill="#c98a00"/></g>
      <g data-l="may" fill="#fff" opacity=".92">${Array.from({ length: Math.ceil(W / 300) + 2 }, (_, i) => `<path transform="translate(${i * 300} ${34 + i % 3 * 22}) scale(${.8 + i % 2 * .35})" d="M0 24a18 18 0 0 1 8-34 26 26 0 0 1 48-4 20 20 0 0 1 20 38z"/>`).join('')}</g>
      <g data-l="doi">${Array.from({ length: Math.ceil(dai / 900) + 1 }, (_, i) => `<path d="M${i * 440 - 200} 150Q${i * 440} 50 ${i * 440 + 260} 150z" fill="${i % 2 ? '#a9dc8c' : '#93cf78'}"/>`).join('')}</g>
      <g data-l="cay"><path d="M-400 138H${dai}V170H-400z" fill="#7cc35f"/>${Array.from({ length: Math.ceil(dai / 190) }, (_, i) => cay(i * 170 - 260 + i % 3 * 24, 144, .62 + i % 3 * .12, i % 2 ? '#4f9e4a' : '#64b455')).join('')}</g>
      <rect y="158" width="${W}" height="${H - 158}" fill="url(#csNuoc)"/><g data-l="song1">${song(176, W, 5, '#fff', .28)}</g><g data-l="song2">${song(214, W, 6, '#49b6e4', .55)}</g>
      <g data-l="dat"><path d="M-1400 150H150Q232 158 238 212Q246 264 214 312L190 400H-1400z" fill="#e8c98a"/><path d="M-1400 142H142Q222 150 230 200Q226 226 196 224Q150 218 110 228T-1400 222z" fill="#6fbf52"/>${cay(-20, 176, 1.15)}${cay(-210, 170, 1)}${cay(-420, 176, 1.2)}<g transform="translate(62 196)"><path d="M0 0v-46" stroke="#8a5a35" stroke-width="7"/><rect x="-44" y="-74" width="88" height="34" rx="6" fill="#ffe9a8" stroke="#8a5a35" stroke-width="4"/><text y="-50" text-anchor="middle" font-size="19" font-weight="700" fill="${MUOI}" font-family="Baloo 2,sans-serif">Bắt đầu</text></g>
      <path d="M${PHAI + 1600} 150H${PHAI + 84}Q${PHAI + 4} 158 ${PHAI - 2} 212Q${PHAI - 8} 264 ${PHAI + 24} 312L${PHAI + 46} 400H${PHAI + 1600}z" fill="#e8c98a"/><path d="M${PHAI + 1600} 142H${PHAI + 92}Q${PHAI + 12} 150 ${PHAI + 4} 200Q${PHAI + 8} 228 ${PHAI + 40} 224Q${PHAI + 90} 218 ${PHAI + 130} 228T${PHAI + 1600} 222z" fill="#6fbf52"/>${cay(PHAI + 420, 176, 1.25)}${cay(PHAI + 620, 172, 1)}
      <g transform="translate(${PHAI + 168} 200)"><path d="M0 4v-112" stroke="#8a5a35" stroke-width="6"/><path data-l="co" d="M3-108h62l-14 18 14 18H3z" fill="#d4401c"/><text x="26" y="-83" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="Baloo 2,sans-serif">ĐÍCH</text></g><svg x="${PHAI + 300}" y="100" width="250" height="122" viewBox="0 0 250 122" data-l="ban">${ban}</svg></g>
      ${doiThu ? `<g data-l="da2">${Array.from({ length: n - 1 }, (_, i) => `<g transform="translate(${xR(i + 1)} ${yR(i + 1) + 5}) scale(.62)">${daSvg(i + 1)}</g>`).join('')}</g><g data-l="thu"><ellipse cy="2" rx="20" ry="5" fill="${MUOI}" opacity=".2"/><g data-p="thuThan">${doiThu.svg}</g></g>` : ''}
      <g data-l="da">${than}<g data-l="muiten" opacity="0"><path d="M-13-16h26L0 4z" fill="#ffd23f" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/></g></g>
      <g data-l="sau">${sau}<g data-p="hop" opacity="0"><rect x="96" y="-44" width="42" height="26" rx="6" fill="#ff8a3c"/><path d="M96-32h42" stroke="#fff" stroke-width="4"/><path d="M108-44q9-12 18 0" fill="none" stroke="#d9641a" stroke-width="4"/></g></g>
      <g data-l="nguoi"><ellipse data-p="bong" cx="2" cy="2" rx="24" ry="6" fill="#10243f" opacity=".2"/><g data-p="than">${nguoi(nv)}</g></g>
      <g data-l="song3">${song(322, W, 7, '#2b9fd8', .8)}</g><g data-l="song4">${song(342, W, 6, '#1f8cc6', .9)}</g><g data-l="hat"></g>`;
      phan = {}; svg.querySelectorAll('[data-l]').forEach(e => phan[e.dataset.l] = e);
      const g = (r, s) => phan[r].querySelector(`[data-p="${s}"]`); ['than', 'chan1', 'chan2', 'tay1', 'tay2', 'mat', 'bong'].forEach(s => phan['n_' + s] = g('nguoi', s)); ['duoi', 'dau', 'ham', 'hop'].forEach(s => phan['s_' + s] = g('sau', s)); phan.mangMat = phan.sau.querySelector('[data-p="nguoi"]');
      phan.ds = [...phan.da.querySelectorAll('[data-da]')]; cam.x = camDich(); if (K.tren) phan.sau.after(phan.nguoi);
    }
    /* Rượt đuổi: khi câu hỏi đang mở, khoảng cách với cá sấu chính là thời gian còn lại */
    let tong = 0, con = 0, lanDinh = 0, tich = 0; const GAN = 74;
    const thanh = () => { const e = $('.cs-dua'); if (e) { const p = tong ? 1 - Math.max(0, con / tong) : 0; e.style.setProperty('--p', p.toFixed(3)); e.classList.toggle('gap', p > .65); } };
    function duoi(dt) {
      if (!tong || khoa) return; const cu = con / tong; con -= dt; const p = con / tong; thanh();
      if (cu > .35 && p <= .35) loi('Cá Sấu sắp tới rồi, nhanh lên!', 'canh');
      if (p < .35) { C.ham = 1; tich += dt; if (tich > Math.max(330, 1000 * p * 2.4)) { tich = 0; am.gap?.(); } }
      if (con <= 0) bat();
    }
    let phan = {}; const camDich = () => Math.max(-W * .25, Math.min(PHAI + 900 - W, K.x - W * .44));
    const ve = (e, s) => e.setAttribute('transform', s);
    const ban1 = (x, y, k, c) => { if (giam) return; for (let i = 0; i < k; i++) hat.push({ x, y, vx: (Math.random() - .5) * 5, vy: -2.5 - Math.random() * 5, c: c[i % c.length], s: 3 + Math.random() * 5, t: 0, d: 50 + Math.random() * 30, g: .28 }); };
    function khung(now) {
      if (!live) return; if (!goc.isConnected) { live = false; return; } raf = requestAnimationFrame(khung);
      const dt = Math.min(50, now - (truoc || now)); truoc = now; t += dt; const f = dt / 16.7;
      for (let i = viec.length - 1; i >= 0; i--) { const v = viec[i]; v.t += dt; const p = Math.min(1, v.t / v.ms); v.f(p); if (p >= 1) { viec.splice(i, 1); v.xong(); } }
      cam.x += (camDich() - cam.x) * Math.min(1, .07 * f);
      duoi(dt); thuDua(dt); if (!live) return;
      if (!C.bo) { const xa = tong ? Math.min(.4 * W, 430) : KC()[tim], p = tong && !khoa ? Math.max(0, con / tong) : 1; C.tx = K.x - (tong ? GAN + Math.max(40, xa - GAN) * p : xa); if (!C.mang && !C.vo) C.x += (C.tx - C.x) * Math.min(1, (tong && !khoa ? .09 : .028) * f); }
      const cx = -cam.x, th = (l, k, v = 0, m = 80) => ve(phan[l], `translate(${-(((cam.x * k + t * v) % m + m) % m)} 0)`);
      ve(phan.nang, `rotate(${t * .012})`); ve(phan.may, `translate(${-((cam.x * .08 + t * .008) % 300 + 300) % 300} 0)`); ve(phan.doi, `translate(${-cam.x * .25} 0)`); ve(phan.cay, `translate(${-cam.x * .55} 0)`);
      th('song1', .7, .010); th('song2', .85, -.014); th('song3', 1, .022); th('song4', 1.1, -.030); ve(phan.dat, `translate(${cx} 0)`); ve(phan.da, `translate(${cx} 0)`); ve(phan.hat, `translate(${cx} 0)`);
      ve(phan.co, `skewY(${Math.sin(t / 260) * 5})`); [...phan.ban.children].forEach((e, i) => e.style.translate = `0 ${-Math.abs(Math.sin(t / (buoc === n ? 170 : 520) + i)) * (buoc === n ? 16 : 4)}px`);
      phan.ds.forEach((e, i) => { nhun[i + 1] *= Math.pow(.9, f); const y = Math.sin(t / 700 + i) * 2 + nhun[i + 1]; ve(e, `translate(${xDa(i + 1)} ${yDa(i + 1) + y})`); });
      if (D) { ve(phan.da2, `translate(${cx} 0)`); const nh = D.nhat ? Math.abs(Math.sin(t / 170)) * 14 : D.buoc && D.buoc < n && !D.nhay ? Math.sin(t / 640) * 2 : 0; ve(phan.thu, `translate(${cx + D.x} ${D.y - nh})`); ve(phan.thu.querySelector('[data-p="thuThan"]'), `rotate(${D.r + (D.choang > 0 ? Math.sin(t / 60) * 10 : 0)}) scale(1 ${1 + Math.sin(t / 300) * .025})`); if (D.choang > 0) D.choang -= dt; }
      const dh = !khoa && buoc < n; phan.muiten.setAttribute('opacity', dh ? 1 : 0); if (dh) ve(phan.muiten, `translate(${xDa(buoc + 1)} ${yDa(buoc + 1) - 40 + Math.sin(t / 200) * 7})`);
      const bob = K.nhay || K.tren || buoc === 0 || buoc === n ? 0 : Math.sin(t / 700 + buoc - 1) * 2 + nhun[buoc], tho = K.nhay ? 0 : Math.sin(t / 330) * .018;
      ve(phan.nguoi, `translate(${cx + K.x} ${K.y + bob})`); ve(phan.n_than, `translate(0 -55) rotate(${K.r}) translate(0 55) scale(${K.sx} ${K.sy + tho})`);
      const a = K.nhay ? 150 : K.vui ? 150 + Math.sin(t / 90) * 22 : Math.sin(t / 420) * 8; ve(phan.n_tay1, `rotate(${a} -12 -62)`); ve(phan.n_tay2, `rotate(${-a} 13 -62)`); ve(phan.n_chan1, K.nhay ? 'rotate(38 -8 -28)' : ''); ve(phan.n_chan2, K.nhay ? 'rotate(-42 8 -28)' : '');
      phan.n_bong.setAttribute('opacity', K.nhay || K.tren ? 0 : .2); ve(phan.n_mat, t % 3400 < 130 ? 'translate(0 -78.300) scale(1 .1)' : '');
      ve(phan.sau, `translate(${cx + C.x} ${C.y + (C.bo ? 0 : Math.sin(t / 460) * 4)}) rotate(${C.bo ? 0 : Math.sin(t / 620) * 2.5})`); ve(phan.s_duoi, `rotate(${Math.sin(t / 210) * 9} -52 6)`); C.ham *= Math.pow(.97, f); ve(phan.s_ham, `rotate(${Math.min(20, C.ham * 20 * Math.abs(Math.sin(t / 110)))} 50 6)`); ve(phan.mangMat, t % 4100 < 140 ? 'translate(0 -32.400) scale(1 .1)' : '');
      for (let i = hat.length - 1; i >= 0; i--) { const h = hat[i]; h.t += f; h.x += h.vx * f; h.y += h.vy * f; h.vy += h.g * f; if (h.t > h.d) hat.splice(i, 1); }
      phan.hat.innerHTML = hat.map(h => `<circle cx="${h.x.toFixed(1)}" cy="${h.y.toFixed(1)}" r="${h.s.toFixed(1)}" fill="${h.c}" opacity="${Math.min(1, 2 - 2 * h.t / h.d).toFixed(2)}"/>`).join('');
    }
    const chay = (ms, f) => new Promise(x => viec.push({ t: 0, ms, f, xong: x })), cho = ms => chay(ms, () => {});
    const loi = (s, k = '') => { const e = $('.cs-loi'); e.className = 'cs-loi ' + k; e.textContent = s; };
    function hud() {
      $('.cs-tim').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 22" width="30" class="${i < tim ? '' : 'mat'}"><path d="M12 21C-6 9 3-3 12 5 21-3 30 9 12 21z"/></svg>`).join(''); $('.cs-tim').setAttribute('aria-label', `Còn ${tim} lượt`);
      $('.cs-duong').innerHTML = Array.from({ length: n }, (_, i) => `<li class="${i < buoc ? 'qua' : i === buoc ? 'day' : ''}">${i + 1 === n ? '⚑' : i + 1}${D && Math.min(D.buoc, n - 1) === i ? `<svg class="doi" viewBox="-34 -92 68 66">${doiThu.svg}</svg>` : ''}</li>`).join(''); $('.cs-sao').innerHTML = `<svg viewBox="0 0 24 24" width="26"><path fill="#ffc21a" stroke="#b87a00" d="M12 2l3 6.600 7 .8-5.200 4.800L18.200 21 12 17.500 5.800 21l1.400-6.800L2 9.400l7-.8z"/></svg><b>${sao}</b><span class="sr">sao</span>`;
    }
    async function nhay(xa) {
      const x0 = K.x, y0 = K.y, i = buoc + 1, x1 = xDa(i), y1 = yDa(i), cao = giam ? 30 : xa ? 112 : 78;
      if (!giam) await chay(130, p => { K.sy = 1 - .2 * p; K.sx = 1 + .14 * p; }); am.nhay(xa); K.nhay = 1; K.sx = .95; K.sy = 1.08; if (buoc) nhun[buoc] = 9;
      await chay(xa ? 880 : 620, p => { K.x = x0 + (x1 - x0) * p; K.y = y0 + (y1 - y0) * p - cao * 4 * p * (1 - p); K.r = xa && !giam ? 360 * (p * p * (3 - 2 * p)) : Math.sin(p * Math.PI) * 8; if (xa && !giam && Math.random() < .5) hat.push({ x: K.x, y: K.y - 50, vx: (Math.random() - .5) * 1.5, vy: -1, c: ['#ffd23f', '#ff8fb0', '#fff'][hat.length % 3], s: 5, t: 0, d: 34, g: .06 }); });
      K.nhay = 0; K.r = 0; buoc = i; if (i < n) { nhun[i] = 14; ban1(x1, y1 + 20, 14, ['#fff', '#c9f1ff', '#7fdcf2']); am.tom(); } hud();
      await chay(190, p => { K.sy = .82 + .18 * p; K.sx = 1.14 - .14 * p; }); K.sx = K.sy = 1;
    }
    /* ----- Hỏi và trả lời ----- */
    function raCau() {
      if (!live) return; hoi++; q = layCau(buoc); saiCau = lanDinh = 0; if (!q) return ket(true);
      $('.cs-hoi').innerHTML = `<div class="cs-de">${q.pic ? `<div class="cs-pic">${q.pic}</div>` : ''}<h2>${q.q}</h2></div><div class="cs-dap n${q.opts.length}">${q.opts.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div><div class="cs-giai" role="status"></div>`; tong = con = giay(q, buoc) * 1000; tich = 0; if (tong) $('.cs-hoi').insertAdjacentHTML('afterbegin', `<div class="cs-dua" aria-hidden="true"><i></i><svg class="sau" viewBox="-75 -62 190 92">${sau}</svg><svg class="be" viewBox="-35 -128 70 64">${nguoi(nv)}</svg></div>`); khoa = false;
      const hon = D && !D.nhat ? buoc - D.buoc : null;
      if (hon !== null && buoc && chuoi < 2 && tim > 1) loi(hon <= -2 ? `${doiThu.ten} dẫn trước ${-hon} bước, đuổi theo nào!` : hon === -1 ? `Chỉ kém ${doiThu.ten} một bước thôi!` : hon === 0 ? `Bé và ${doiThu.ten} đang bằng nhau!` : `Bé dẫn trước ${doiThu.ten} ${hon} bước!`, hon > 0 ? 'vui' : '');
      else loi(buoc === 0 ? 'Trả lời đúng để nhảy sang bước đầu tiên!' : chuoi >= 2 ? 'Đúng thêm câu này là được nhảy xa!' : buoc === n - 1 ? 'Chỉ còn một bước nữa là tới bờ!' : tim === 1 ? 'Còn một lượt thôi, bé nghĩ kĩ nhé!' : '');
    }
    const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
    const giai = (dau, nut) => new Promise(x => { const g = $('.cs-giai'); g.innerHTML = `<p>${dau ? `<b>${dau}</b> ` : ''}${q.why}</p><button class="go">${nut}</button>`; g.scrollIntoView({ block: 'nearest', behavior: giam ? 'auto' : 'smooth' }); g.querySelector('button').onclick = () => { g.innerHTML = ''; x(); }; });
    async function tra(b) {
      if (khoa || !live || b.disabled) return; khoa = true; const o = q.opts[+b.dataset.o], ok = o === q.ans;
      if (ok) {
        b.className = 'ok'; $('.cs-dap').classList.add('xong'); const dau = !saiCau; if (dau) { kq.push([q, 1]); dung++; chuoi++; } else chuoi = 0; const xa = chuoi === 3; if (xa) chuoi = 0; const nhanh = dau && !lanDinh && tong && con / tong > .5; sao += (dau ? 2 : 1) + (xa ? 3 : 0) + (nhanh ? 1 : 0);
        loi(xa ? `Ba câu liền! Nhảy xa nào, thêm ${nhanh ? 4 : 3} sao!` : nhanh ? 'Nhanh quá! Thêm 1 sao!' : ['Đúng rồi, nhảy thôi!', 'Giỏi lắm!', 'Tuyệt vời!'][dung % 3], 'vui'); am.dung(); hud(); if (xa && D && !D.nhat) { D.con = (D.con ?? 0) + tong * .45; D.choang = 1600; ban1(D.x, D.y - 20, 26, ['#fff', '#c9f1ff', '#4db8ff']); loi(`Ba câu liền! Nhảy xa, tạt nước ướt ${doiThu.ten}!`, 'vui'); } await nhay(xa); if (!live) return;
        if (buoc === n) return ket(true); if (!dau) { await giai('Vì sao đúng?', 'Nhảy tiếp'); } else await cho(200); return raCau();
      }
      b.className = 'no'; b.disabled = true; saiCau++; lanDinh++; chuoi = 0; if (D?.con) D.con *= .7; tim--; if (saiCau === 1) { kq.push([q, 0]); dsSai.push(q); } am.sai(); hud(); C.ham = 1; if (buoc && buoc < n) nhun[buoc] = 7;
      chay(420, p => { K.r = giam ? 0 : Math.sin(p * Math.PI * 4) * 7 * (1 - p); }); loi(tim ? 'Chưa đúng. Cá Sấu bơi lại gần hơn rồi!' : 'Ôi, Cá Sấu đuổi kịp rồi!', 'canh'); await cho(tim ? 700 : 500); if (!live) return;
      if (!tim) { lo(); await giai(`Đáp án đúng: ${esc(q.ans)}.`, 'Xem tiếp'); return ket(false); }
      if (lanDinh >= 2) { lo(); await giai(`Đáp án đúng: ${esc(q.ans)}.`, 'Thử câu khác'); if (live) raCau(); return; }
      loi(tim === 1 ? 'Còn một lượt thôi. Bé chọn lại nhé!' : 'Bé nghĩ lại và chọn đáp án khác nhé!'); con = Math.max(con * .8, tong * .5); khoa = false;
    }
    /* Hết giờ: cá sấu chạm vào cặp, mất một lượt rồi lùi lại */
    async function bat() {
      khoa = true; lanDinh++; chuoi = 0; tim--; con = 0; const doi = lanDinh >= 2 || !tim; if (doi && !saiCau) { kq.push([q, 0]); dsSai.push(q); }
      am.sai(); hud(); C.vo = 1; C.ham = 1; const x0 = C.x; ban1(K.x - 30, 300, 18, ['#fff', '#c9f1ff', '#7fdcf2']); loi(tim ? 'Cá Sấu chạm được cặp sách rồi! Bé mất một lượt.' : 'Ôi, Cá Sấu đuổi kịp rồi!', 'canh');
      await chay(620, p => { C.x = x0 + Math.sin(p * Math.PI) * 26; K.r = giam ? 0 : Math.sin(p * Math.PI * 4) * 9 * (1 - p); }); C.vo = 0; await cho(tim ? 900 : 300); if (!live) return;
      if (!tim) { lo(); await giai(`Đáp án đúng: ${esc(q.ans)}.`, 'Xem tiếp'); return ket(false); }
      if (doi) { lo(); await giai(`Đáp án đúng: ${esc(q.ans)}.`, 'Thử câu khác'); if (live) raCau(); return; }
      loi('Cá Sấu lùi lại lấy đà rồi. Bé trả lời nhanh nhé!'); con = tong; tich = 0; khoa = false;
    }
    const lo = () => { $('.cs-dap').classList.add('xong'); goc.querySelectorAll('.cs-dap button')[q.opts.indexOf(q.ans)].className = 'ok'; };
    /* ----- Kết thúc: cá sấu là bạn, không bắt ai cả ----- */
    async function ket(thang) {
      khoa = true; $('.cs-hoi').innerHTML = ''; if (!live) return;
      if (thang) {
        K.vui = 1; am.thang(); if (D) { D.con = 1e9; } loi(D ? D.nhat ? `Bé về nhì, sát nút ${doiThu.ten}!` : `Bé về nhất, thắng ${doiThu.ten} rồi!` : 'Bé đã sang tới bờ bên kia!', 'vui'); ban1(K.x, K.y - 90, 46, ['#ffd23f', '#ff6f91', '#4db8ff', '#6cc650', '#fff']); await cho(900); const kx = K.x; chay(800, p => { K.x = kx + 150 * p; K.y = yDa(n) - Math.abs(Math.sin(p * 9)) * 14; }).then(() => { K.sx = -1; }); C.bo = true; const x0 = C.x, y0 = C.y, x1 = PHAI - 20;
        await chay(900, p => { C.x = x0 + (x1 - x0) * p; C.y = y0 + Math.sin(p * 12) * 3; }); ban1(x1 + 30, 290, 16, ['#fff', '#c9f1ff']); am.tom(); phan.s_hop.setAttribute('opacity', 1); loi('Ơ, Cá Sấu cũng lên bờ kìa!', 'vui');
        await chay(850, p => { C.x = x1 + 40 * p; C.y = y0 + (BO - 12 - y0) * p - 46 * 4 * p * (1 - p); }); loi('“Bạn để quên hộp cơm nè!”', 'vui'); C.ham = 1; ban1(C.x + 90, C.y - 60, 24, ['#ff6f91', '#ffd23f', '#fff']); await chay(2600, p => { C.y = BO - 12 - Math.abs(Math.sin(p * 15)) * 12; K.y = yDa(n) - Math.abs(Math.sin(p * 15 + 1)) * 16; });
      } else {
        const x0 = C.x, x1 = K.x - 4; C.mang = true; loi('Cá Sấu bơi tới gần. Tớ chở bạn về bờ nhé!'); await chay(900, p => { C.x = x0 + (x1 - x0) * p; }); phan.sau.after(phan.nguoi); const kx = K.x, ky = K.y, y1 = C.y - 24; K.nhay = 1; am.nhay();
        await chay(480, p => { K.y = ky + (y1 - ky) * p - 50 * 4 * p * (1 - p); K.x = kx + (x1 - 16 - kx) * p; }); K.nhay = 0; K.tren = true; K.vui = 1; am.tom(); ban1(K.x, C.y, 12, ['#fff', '#c9f1ff']); loi('“Ngồi chắc nhé, tớ đưa bạn về chơi lại!”', 'vui');
        const xa = C.x, dich = Math.max(xDa(0) + 60, xa - W * .75); await chay(2400, p => { const e = p * p * (3 - 2 * p); C.x = xa + (dich - xa) * e; K.x = C.x - 16; K.y = C.y - 24 + Math.sin(p * 20) * 3; });
      }
      if (live) { live = false; cancelAnimationFrame(raf); xong({ thang, nhi: !!D?.nhat, dung, hoi: kq.length, sao, kq, sai: dsSai }); }
    }
    const bam = e => { const b = e.target.closest('[data-o]'); if (b) tra(b); }; goc.addEventListener('click', bam);
    const ro = new ResizeObserver(() => live && dung1()); dung1(); ro.observe($('.cs-canh')); hud(); C.x = K.x - W * .44 - 200; raf = requestAnimationFrame(khung);
    loi(D ? `Đua với ${doiThu.ten}! Ai sang bờ trước thì thắng.` : 'Sang sông thôi! Cá Sấu đang bơi theo đấy.'); cho(D ? 1900 : 900).then(raCau);
    return { huy() { live = false; cancelAnimationFrame(raf); ro.disconnect(); goc.removeEventListener('click', bam); }, tam: () => ({ dung, hoi: kq.length, sao, kq, sai: dsSai, buoc, tim, chuoi, q }) };
  }
  return { choi, NV, nguoi, sau };
})();

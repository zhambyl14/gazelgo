/* Tasu қосымшасының экрандары (логикалық 460×1000) — бренд: сары #FFC61A / қара #101828 / Rubik */
'use strict';
const UI = {};
const D = { bg: '#F4F7FC', alt: '#F6F9FD', border: '#E7ECF4', sec: '#64748B', ter: '#94A3B8', green: '#0EA65B', red: '#E4344A', blue: '#2F7BF6', star: '#F59E0B', dis: '#EBEFF5' };
function brandGrad(ctx, x, y, w, h) { return lg(ctx, x, y, x + w * .6, y + h * 1.4, [[0, '#FFD84D'], [.55, '#FFC61A'], [1, '#FFAE00']]); }
function heroGrad(ctx, x, y, w, h) { return lg(ctx, x, y, x + w, y + h, [[0, '#243449'], [.5, '#162031'], [1, '#101828']]); }
function brandBtn(ctx, cx, cy, w, h, label, size = 22, o = {}) {
  ctx.save(); ctx.translate(cx, cy); const pr = o.press || 0; ctx.scale(1 - pr * .05, 1 - pr * .05);
  shadow(ctx, 22, 'rgba(255,198,26,.42)', 8); fillRR(ctx, -w / 2, -h / 2, w, h, o.r ?? 16, brandGrad(ctx, -w / 2, -h / 2, w, h)); noShadow(ctx);
  ctx.save(); rr(ctx, -w / 2, -h / 2, w, h, o.r ?? 16); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-w / 2, -h / 2, w, h * .42); ctx.restore();
  txt(ctx, label, o.arrow ? -12 : 0, 2, size, C.ink, { w: 900 });
  if (o.arrow) { ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; font(ctx, size, 900); const tw = ctx.measureText(label).width / 2 - 2; ctx.beginPath(); ctx.moveTo(tw, 2); ctx.lineTo(tw + 18, 2); ctx.moveTo(tw + 11, -5); ctx.lineTo(tw + 18, 2); ctx.lineTo(tw + 11, 9); ctx.stroke(); }
  ctx.restore();
}
// Төбеден көрінетін көлік (картадағы белгі)
function topView(ctx, x, y, size, heading, shape = 'car', body = '#FFC61A') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(heading); const s = size / 46; ctx.scale(s, s);
  ctx.fillStyle = 'rgba(16,24,40,.33)'; rr(ctx, -13, -21, 30, 46, 10); ctx.fill();
  const L = shape === 'truck' ? 52 : shape === 'van' ? 44 : 40;
  fillRR(ctx, -14, -L / 2, 28, L, 9, body); rr(ctx, -14, -L / 2, 28, L, 9); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(16,24,40,.35)'; ctx.stroke();
  if (shape === 'truck') { fillRR(ctx, -13, -L / 2 + 2, 26, 14, 5, C.yellow); fillRR(ctx, -11, -L / 2 + 16, 22, 30, 3, '#E7ECF4'); }
  fillRR(ctx, -11, -L / 2 + 6, 22, 9, 4, '#1F2A3D'); fillRR(ctx, -10, L / 2 - 11, 20, 6, 3, '#3C4B66');
  circ(ctx, -9, -L / 2 + 2, 2.6, '#FFF6C2'); circ(ctx, 9, -L / 2 + 2, 2.6, '#FFF6C2'); fillRR(ctx, -12, L / 2 - 3, 6, 3, 1, '#E4344A'); fillRR(ctx, 6, L / 2 - 3, 6, 3, 1, '#E4344A');
  ctx.restore();
}

const KZ_PLATE = (ctx, x, y, s, text = '123 ABC 02') => {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(ctx, 0, 0, 230, 62, 10, '#fff'); fillRR(ctx, 0, 0, 230, 62, 10); ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();
  ctx.save(); rr(ctx, 0, 0, 40, 62, 10); ctx.clip(); ctx.fillStyle = '#1b74d1'; ctx.fillRect(0, 0, 40, 62); ctx.restore();
  circ(ctx, 20, 20, 8, '#FEC50C'); txt(ctx, 'KZ', 20, 46, 14, '#fff', { w: 900 });
  txt(ctx, text, 138, 33, 34, '#111', { w: 800 });
  ctx.restore();
};
const card = (ctx, x, y, w, h, r = 20, fill = '#fff', sh = .14) => { shadow(ctx, 26, `rgba(16,24,40,${sh * .75})`, 10); fillRR(ctx, x, y, w, h, r, fill); shadow(ctx, 4, 'rgba(16,24,40,.05)', 1); fillRR(ctx, x, y, w, h, r, fill); noShadow(ctx); if (fill === '#fff') { rr(ctx, x + .5, y + .5, w - 1, h - 1, r); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(231,236,244,.9)'; ctx.stroke(); } };
const chip = (ctx, x, y, w, h, label, bg, fg, size = 17) => { fillRR(ctx, x, y, w, h, h / 2, bg); txt(ctx, label, x + w / 2, y + h / 2 + 1, size, fg, { w: 800 }); };
function star(ctx, x, y, r, fill) {
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr_ = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function check(ctx, x, y, s, col = '#fff', lw = 6) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s * .5, y); ctx.lineTo(x - s * .1, y + s * .4); ctx.lineTo(x + s * .55, y - s * .4); ctx.stroke(); ctx.restore(); }
UI.status = (ctx, w, dark) => { txt(ctx, '8:38', 56, 31, 19, dark ? '#fff' : C.ink, { w: 700 }); ctx.fillStyle = dark ? '#fff' : C.ink; for (let i = 0; i < 4; i++) fillRR(ctx, w - 118 + i * 9, 40 - i * 4 - 4, 6, 8 + i * 4, 2, dark ? '#fff' : C.ink); fillRR(ctx, w - 62, 22, 34, 17, 5, dark ? '#fff' : C.ink); };
UI.header = (ctx, w, y = 52, o = {}) => {
  card(ctx, 16, y, 168, 58, 20, '#fff', .16);
  if (IMG.icon) { rr(ctx, 26, y + 8, 42, 42, 10); ctx.save(); ctx.clip(); ctx.drawImage(IMG.icon, 26, y + 8, 42, 42); ctx.restore(); }
  txt(ctx, 'Tasu', 80, y + 31, 31, C.ink, { w: 900, a: 'left' });
  if (o.avatar !== false) { card(ctx, w - 118, y + 2, 102, 52, 26, '#fff', .16); circ(ctx, w - 90, y + 28, 22, C.ink); txt(ctx, 'СЕ', w - 90, y + 29, 17, C.yellow, { w: 900 }); }
};

/* ---------- карта ---------- */
const ROUTE = [[-300, 300], [-300, 0], [150, 0], [150, -450], [300, -450]];
function routePoint(p) { // p: 0..1 бойынша нүкте және бағыт
  let L = 0; const segs = []; for (let i = 1; i < ROUTE.length; i++) { const d = Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]); segs.push(d); L += d; }
  let d = clamp(p) * L; for (let i = 0; i < segs.length; i++) { if (d <= segs[i] || i === segs.length - 1) { const f = d / segs[i]; const a = ROUTE[i], b = ROUTE[i + 1]; return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), ang: Math.atan2(b[1] - a[1], b[0] - a[0]), i }; } d -= segs[i]; }
}
UI.map = (ctx, w, h, o = {}) => {
  const cx = o.cx ?? 0, cy = o.cy ?? 0, z = o.zoom ?? 1, oy = o.oy ?? h * .42;
  ctx.save(); ctx.fillStyle = '#F2EFE8'; ctx.fillRect(0, 0, w, h);
  ctx.translate(w / 2, oy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  const R = 1200;
  // парктер, су
  ctx.fillStyle = '#CFE5C0'; fillRR(ctx, 170, 10, 200, 250, 24, '#CFE5C0'); fillRR(ctx, -520, -330, 180, 220, 24, '#CFE5C0'); fillRR(ctx, -150, 160, 220, 120, 24, '#D8E9C8');
  ctx.strokeStyle = '#BBD9EE'; ctx.lineWidth = 60; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-700, 420); ctx.bezierCurveTo(-300, 520, -100, 380, 300, 560); ctx.bezierCurveTo(500, 620, 700, 600, 900, 700); ctx.stroke();
  // блоктар
  ctx.fillStyle = '#E3DDD0'; for (let gx = -R; gx < R; gx += 150) for (let gy = -R; gy < R; gy += 150) { if (rnd(gx * .1 + gy * .13, 4) < .55) fillRR(ctx, gx + 14, gy + 14, 122, 122, 10, rnd(gx + gy, 9) < .25 ? '#DDD6C6' : '#E6E0D3'); }
  // көшелер
  ctx.lineCap = 'butt';
  for (let g = -R; g <= R; g += 150) {
    const major = (Math.abs(g / 150) % 4) === 0, wdt = major ? 26 : 12;
    ctx.strokeStyle = major ? '#F4C95D' : '#fff'; ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(-R, g); ctx.lineTo(R, g); ctx.stroke(); ctx.beginPath(); ctx.moveTo(g, -R); ctx.lineTo(g, R); ctx.stroke();
    if (major) { ctx.strokeStyle = '#fff4cf'; ctx.lineWidth = wdt - 14; ctx.beginPath(); ctx.moveTo(-R, g); ctx.lineTo(R, g); ctx.stroke(); ctx.beginPath(); ctx.moveTo(g, -R); ctx.lineTo(g, R); ctx.stroke(); }
  }
  // диагональ даңғыл
  ctx.strokeStyle = '#F2B74A'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(-R, 600); ctx.lineTo(R, -600); ctx.stroke(); ctx.strokeStyle = '#FFE9B0'; ctx.lineWidth = 16; ctx.stroke();
  // жазбалар
  txt(ctx, 'Самғау', -160, -230, 22, '#8d8a80', { w: 600 }); txt(ctx, 'Тастақ', 260, 130, 22, '#8d8a80', { w: 600 }); txt(ctx, 'Алмалы ауданы', 20, 330, 22, '#9b87b5', { w: 600 }); txt(ctx, 'Жұмысшылар қонысы', -350, -500, 20, '#8d8a80', { w: 600 });
  // маршрут
  if (o.route !== undefined) {
    const p = clamp(o.route); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const pts = [ROUTE[0]]; const end = routePoint(p);
    for (let i = 1; i <= end.i; i++) pts.push(ROUTE[i]); pts.push([end.x, end.y]);
    ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.strokeStyle = C.ink; ctx.lineWidth = 17 / Math.sqrt(z); ctx.stroke(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 10 / Math.sqrt(z); ctx.stroke();
  }
  // А/Б нүктелері
  if (o.pins) {
    const A = ROUTE[0], B = ROUTE[ROUTE.length - 1];
    const pa = E.outBack(clamp((o.pins) / .4)), pb = E.outBack(clamp((o.pins - .25) / .4));
    ctx.save(); ctx.translate(A[0], A[1]); ctx.scale(pa / Math.sqrt(z), pa / Math.sqrt(z)); circ(ctx, 0, 0, 26, '#fff'); circ(ctx, 0, 0, 16, D.green); ctx.restore();
    ctx.save(); ctx.translate(B[0], B[1]); ctx.scale(pb / Math.sqrt(z), pb / Math.sqrt(z)); ctx.translate(0, -26); ctx.beginPath(); ctx.arc(0, 0, 24, Math.PI, 0); ctx.lineTo(0, 30); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); circ(ctx, 0, 0, 9, '#fff'); ctx.restore();
  }
  // клиент пині (жасыл)
  if (o.pinCenter) { ctx.save(); ctx.translate(cx, cy); ctx.scale(1 / Math.sqrt(z), 1 / Math.sqrt(z)); const b = -Math.abs(Math.sin((o.t || 0) * 5)) * 8 * (o.pinBounce ?? 0); ctx.translate(0, -34 + b); ctx.beginPath(); ctx.arc(0, 0, 34, Math.PI, 0); ctx.quadraticCurveTo(34, 24, 0, 52); ctx.quadraticCurveTo(-34, 24, -34, 0); ctx.fillStyle = D.green; ctx.fill(); circ(ctx, 0, 0, 12, '#fff'); ctx.restore(); }
  // көліктер
  (o.vehicles || []).forEach(v => {
    ctx.save(); ctx.translate(v.x, v.y); ctx.scale(1 / Math.sqrt(z) * (v.s || 1), 1 / Math.sqrt(z) * (v.s || 1));
    const shp = v.type === 'tow' || v.type === 'vac' || v.type === 'kamaz' || v.type === 'crane' ? 'truck' : v.type === 'gazelle' || v.type === 'delivery' ? 'van' : 'car';
    const bd = v.type === 'umay' ? '#F472B6' : shp === 'car' ? C.yellow : '#fff';
    ctx.globalAlpha *= .9; circ(ctx, 0, 0, 40, 'rgba(255,198,26,.18)'); ctx.globalAlpha = 1;
    topView(ctx, 0, 0, 54, (v.ang ?? 0) + Math.PI / 2, shp, bd); ctx.restore();
  });
  ctx.restore();
};

/* ---------- көлік таңдау парағы ---------- */
const VEH_TILES = [['taxi', 'Такси'], ['delivery', 'Жеткізу'], ['gazelle', 'Газель'], ['tow', 'Эвакуатор'], ['crane', 'Кран'], ['excavator', 'Экскаватор'], ['kamaz', 'КамАЗ'], ['vac', 'Су сорғыш']];
UI.picker = (ctx, w, h, t, o = {}) => {
  UI.map(ctx, w, h, { cx: -300, cy: 300, zoom: .9, oy: h * .3, pinCenter: true, pinBounce: 1, t });
  UI.status(ctx, w); UI.header(ctx, w);
  const up = E.out3(clamp(t / .5)), sy = lerp(h, h * .545, up);
  ctx.save(); ctx.translate(0, sy);
  card(ctx, 14, 0, w - 28, h - sy + 40, 40, '#fff', .22);
  fillRR(ctx, w / 2 - 26, 10, 52, 6, 3, D.dis); shadow(ctx, 12, 'rgba(255,198,26,.4)', 6); fillRR(ctx, 28, 28, 56, 56, 14, brandGrad(ctx, 28, 28, 56, 56)); noShadow(ctx); fillRR(ctx, 40, 46, 32, 18, 4, C.ink); circ(ctx, 46, 66, 4, C.ink); circ(ctx, 66, 66, 4, C.ink);
  txt(ctx, 'Қандай көлік керек?', 108, 44, 27, C.ink, { w: 900, a: 'left' });
  txt(ctx, 'Картаны жылжытып, нүктені қойыңыз', 108, 76, 15, D.sec, { w: 500, a: 'left' });
  // плиткалар
  ctx.save(); rr(ctx, 14, 98, w - 28, 120, 10); ctx.clip();
  const tw = 112, gap = 10, scr = o.scroll || 0;
  VEH_TILES.forEach((tl, i) => {
    const x = 28 + i * (tw + gap) - scr, sel = o.sel === i, selP = sel ? E.outBack(clamp((t - (o.selT ?? 0)) / .3)) : 0;
    ctx.save(); ctx.translate(x + tw / 2, 160); const sc = 1 + selP * .06; ctx.scale(sc, sc);
    if (sel) shadow(ctx, 16, 'rgba(16,24,40,.28)', 6); fillRR(ctx, -tw / 2, -50, tw, 100, 16, sel ? heroGrad(ctx, -tw / 2, -50, tw, 100) : D.alt); noShadow(ctx); rr(ctx, -tw / 2, -50, tw, 100, 16); ctx.lineWidth = sel ? 3 : 1.5; ctx.strokeStyle = sel ? C.yellow : D.border; ctx.stroke();
    ctx.save(); ctx.translate(0, 8); vehicleIcon(ctx, tl[0], .085, { t }); ctx.restore();
    txt(ctx, tl[1], 0, 38, 15, sel ? '#fff' : C.ink, { w: 800 }); ctx.restore();
  });
  ctx.restore();
  fillRR(ctx, 28, 232, w - 56, 62, 18, D.alt); ctx.lineWidth = 5; ctx.strokeStyle = D.green; circ(ctx, 62, 263, 11); ctx.stroke();
  txt(ctx, o.addr || 'Розыбакиев көшесі, 112', 90, 264, 20, C.ink, { w: 700, a: 'left' });
  fillRR(ctx, 28, 304, w - 56, 62, 18, D.alt); circ(ctx, 62, 335, 9, C.red); txt(ctx, o.addr2 || 'Қайда жеткіземіз?', 90, 336, 20, o.addr2 ? C.ink : D.sec, { w: 700, a: 'left' });
  const pr = o.press || 0; ctx.save(); ctx.translate(w / 2, 424); ctx.scale(1 - pr * .05, 1 - pr * .05);
  ctx.restore(); brandBtn(ctx, w / 2, 424, w - 56, 66, o.btn || 'Газель шақыру', 22, { press: pr });
  ctx.restore();
};

/* ---------- ұсыныстар ---------- */
UI.bids = (ctx, w, h, t, o = {}) => {
  UI.map(ctx, w, h, { cx: -80, cy: 60, zoom: .7, oy: h * .22, route: 1, pins: 1, t });
  UI.status(ctx, w); UI.header(ctx, w);
  ctx.save(); ctx.translate(0, h * .36); card(ctx, 10, 0, w - 20, h, 38, '#F7F8FA', .22);
  txt(ctx, 'Ұсыныстар', 32, 40, 28, C.ink, { w: 900, a: 'left' });
  chip(ctx, w - 168, 22, 134, 36, 'Сіздің баға 8 000 ₸', '#FFF3C4', '#7A5200', 14);
  const offers = [['Ержан', '4.9', '7 мин', '8 000 ₸', '#2F6FD0'], ['Марат', '4.8', '9 мин', '7 500 ₸', '#E85D4E'], ['Данияр', '5.0', '12 мин', '9 000 ₸', D.green]];
  offers.forEach((of, i) => {
    const p = E.outBack(clamp((t - .15 - i * .22) / .45), 1.4), x = lerp(w + 40, 0, p), y = 74 + i * 122;
    const sel = o.sel === i, sp = sel ? E.outBack(clamp((t - o.selT) / .3)) : 0;
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(p * 3);
    ctx.save(); ctx.translate(w / 2, 52); ctx.scale(1 + sp * .035, 1 + sp * .035); ctx.translate(-w / 2, -52);
    card(ctx, 24, 0, w - 48, 104, 24, sel ? '#FFF6D1' : '#fff', .12); if (sel) { rr(ctx, 24, 0, w - 48, 104, 24); ctx.lineWidth = 4; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    circ(ctx, 72, 52, 28, of[4]); txt(ctx, of[0][0], 72, 53, 26, '#fff', { w: 900 });
    txt(ctx, of[0], 112, 34, 22, C.ink, { w: 800, a: 'left' }); star(ctx, 120, 62, 10, D.star); txt(ctx, of[1], 136, 63, 16, D.sec, { w: 700, a: 'left' }); txt(ctx, '· ' + of[2], 176, 63, 16, D.sec, { w: 600, a: 'left' });
    txt(ctx, of[3], w - 150, 34, 25, C.ink, { w: 900, a: 'center' });
    if (sel) { fillRR(ctx, w - 218, 54, 140, 38, 12, heroGrad(ctx, w - 218, 54, 140, 38)); txt(ctx, 'Таңдалды', w - 148, 74, 16, C.yellow, { w: 900 }); } else brandBtn(ctx, w - 148, 73, 140, 38, 'Қабылдау', 16, { r: 12 });
    ctx.restore(); ctx.restore();
  });
  ctx.restore();
};

/* ---------- бақылау ---------- */
UI.track = (ctx, w, h, t, o = {}) => {
  const p = o.progress ?? clamp(t / 6) * .6;
  const rp = routePoint(1 - (1 - p) * 0); // көлік маршрутпен
  const veh = routePoint(p);
  UI.map(ctx, w, h, { cx: veh.x * .5, cy: veh.y * .5 - 40, zoom: o.zoom ?? 1.0, oy: h * .3, route: 1, pins: 1, t, vehicles: [{ x: veh.x, y: veh.y, type: o.type || 'tow', s: 1.15 }] });
  UI.status(ctx, w); UI.header(ctx, w);
  const up = E.out3(clamp(t / .45)); ctx.save(); ctx.translate(0, lerp(h, h * .52, up)); card(ctx, 10, 0, w - 20, h, 38, '#fff', .24);
  chip(ctx, 28, 24, 190, 36, 'Орындаушы жолда', 'rgba(14,166,91,.12)', '#0B8A4C', 16);
  const eta = Math.max(1, Math.round(lerp(o.etaFrom ?? 9, 1, clamp(t / 7))));
  txt(ctx, 'Келуіне дейін', 30, 96, 17, D.sec, { w: 600, a: 'left' }); txt(ctx, eta + ' мин', 30, 144, 58, C.ink, { w: 900, a: 'left' });
  KZ_PLATE(ctx, w - 258, 88, 1.0, '777 TOW 02');
  fillRR(ctx, 28, 196, w - 56, 92, 24, D.alt); circ(ctx, 76, 242, 30, '#2F6FD0'); txt(ctx, 'Е', 76, 243, 28, '#fff', { w: 900 });
  txt(ctx, 'Ержан', 120, 226, 24, C.ink, { w: 900, a: 'left' }); txt(ctx, 'Эвакуатор · сары-қызғылт', 120, 258, 16, D.sec, { w: 600, a: 'left' });
  circ(ctx, w - 142, 242, 28, C.yellow); circ(ctx, w - 78, 242, 28, D.green);
  // чат / қоңырау белгілері
  ctx.save(); ctx.translate(w - 142, 242); ctx.fillStyle = C.ink; rr(ctx, -13, -11, 26, 18, 6); ctx.fill(); ctx.beginPath(); ctx.moveTo(-5, 6); ctx.lineTo(-9, 15); ctx.lineTo(3, 6); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(w - 78, 242); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 11, Math.PI * .1, Math.PI * .75); ctx.stroke(); ctx.restore();
  // чат хабарламасы
  if (o.chat) { const cp = E.outBack(clamp((t - o.chat) / .35)); ctx.save(); ctx.translate(30, 316); ctx.scale(cp, cp); ctx.globalAlpha *= clamp(cp * 3); fillRR(ctx, 0, 0, 270, 58, 22, C.yellow); txt(ctx, 'Қазір жетемін! 👍'.replace(' 👍', ''), 20, 30, 20, C.ink, { w: 800, a: 'left' }); ctx.restore(); }
  ctx.restore();
};

/* ---------- бағалау ---------- */
UI.review = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  const up = E.out3(clamp(t / .4)); ctx.save(); ctx.translate(0, lerp(h * .5, h * .18, up)); card(ctx, 20, 0, w - 40, 640, 40, '#fff', .2);
  circ(ctx, w / 2, 90, 52, '#2F6FD0'); txt(ctx, 'Е', w / 2, 92, 52, '#fff', { w: 900 });
  txt(ctx, o.title || 'Жұмыс аяқталды', w / 2, 188, 32, C.ink, { w: 900 }); txt(ctx, o.sub || 'Орындаушыны бағалаңыз', w / 2, 228, 20, D.sec, { w: 600 });
  for (let i = 0; i < 5; i++) { const p = E.outBack(clamp((t - .5 - i * .12) / .3), 3); star(ctx, w / 2 - 160 + i * 80, 316, 34 * lerp(.6, 1, p), lerpColor('#E3E6EC', C.yellow, clamp(p))); }
  const tags = ['Уақытында', 'Сыпайы', 'Мұқият', 'Жақсы баға'];
  tags.forEach((tg, i) => { const p = E.outBack(clamp((t - 1.1 - i * .1) / .3)); ctx.save(); const cx = i % 2 ? w / 2 + 100 : w / 2 - 100, cy = 410 + Math.floor(i / 2) * 60; ctx.translate(cx, cy); ctx.scale(p, p); chip(ctx, -92, -22, 184, 44, tg, '#FFF3C4', '#7A5200', 18); ctx.restore(); });
  const pr = o.press || 0; ctx.save(); ctx.translate(w / 2, 560); ctx.scale(1 - pr * .05, 1 - pr * .05); ctx.restore(); ctx.save(); brandBtn(ctx, w / 2, 560, 340, 66, 'Жіберу', 23, { press: pr }); ctx.restore();
  ctx.restore();
};
function lerpColor(a, b, t) { return mix(a, b, t); }

/* ---------- орындаушы басты беті ---------- */
UI.exec = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  if (IMG.icon) { rr(ctx, 20, 60, 46, 46, 12); ctx.save(); ctx.clip(); ctx.drawImage(IMG.icon, 20, 60, 46, 46); ctx.restore(); }
  txt(ctx, 'Tasu', 78, 84, 34, C.ink, { w: 900, a: 'left' });
  card(ctx, w - 190, 56, 172, 56, 28, '#fff', .12); fillRR(ctx, w - 176, 70, 30, 26, 6, C.yellow); txt(ctx, (o.bal || '18 500') + ' ₸', w - 100, 84, 21, C.ink, { w: 900 });
  // ауысым карточкасы
  card(ctx, 18, 132, w - 36, 118, 28, '#fff', .12);
  const on = o.shift ?? 1, tp = E.outBack(clamp(on), 1.5);
  fillRR(ctx, 36, 152, 66, 66, 20, '#FFF3C4'); ctx.save(); ctx.translate(69, 185); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 4, 17, -Math.PI * .3, Math.PI * 1.3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 2); ctx.stroke(); ctx.restore();
  txt(ctx, o.shiftLabel || 'Ауысым', 120, 172, 24, C.ink, { w: 900, a: 'left' }); txt(ctx, o.shiftSub || (on > .5 ? 'Күндізгі · желіде' : 'Желіден тыс'), 120, 206, 16, on > .5 ? '#0B8A4C' : D.sec, { w: 700, a: 'left' });
  // қосқыш
  fillRR(ctx, w - 112, 168, 74, 40, 20, lerpColor('#D0D5DD', D.green, on)); circ(ctx, lerp(w - 92, w - 58, tp), 188, 15, '#fff');
  return;
};
UI.execFeed = (ctx, w, h, t, o = {}) => {
  UI.exec(ctx, w, h, t, o);
  // лента
  txt(ctx, 'Жаңа заказдар', 32, 292, 24, C.ink, { w: 900, a: 'left' });
  const items = o.items || [['Абай даңғылы → Алатау ауд.', '12 км', '6 500 ₸'], ['Райымбек → Сайран', '9 км', '5 000 ₸']];
  items.forEach((it, i) => {
    const p = E.outBack(clamp((t - (o.t0 ?? .3) - i * .25) / .45), 1.8), y = 324 + i * 150;
    ctx.save(); ctx.translate(lerp(w, 0, p), y); const hl = o.hl === i ? E.outBack(clamp((t - o.hlT) / .3)) : 0; ctx.translate(w / 2, 62); ctx.scale(1 + hl * .03, 1 + hl * .03); ctx.translate(-w / 2, -62);
    card(ctx, 18, 0, w - 36, 130, 26, '#fff', .14); if (o.hl === i) { rr(ctx, 18, 0, w - 36, 130, 26); ctx.lineWidth = 4; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    circ(ctx, 52, 38, 9, D.green); ctx.fillStyle = '#d0d5dd'; ctx.fillRect(50.5, 50, 3, 20); circ(ctx, 52, 82, 9, C.red);
    txt(ctx, it[0].split(' → ')[0], 74, 38, 18, C.ink, { w: 700, a: 'left' }); txt(ctx, it[0].split(' → ')[1], 74, 82, 18, C.ink, { w: 700, a: 'left' });
    txt(ctx, it[2], w - 44, 34, 26, C.ink, { w: 900, a: 'right' }); txt(ctx, it[1], w - 44, 66, 16, D.sec, { w: 600, a: 'right' });
    brandBtn(ctx, w - 189, 100, 98, 36, 'Келісу', 16, { r: 12 }); fillRR(ctx, w - 132, 82, 98, 36, 12, D.alt); txt(ctx, 'Өз бағам', w - 83, 101, 15, C.ink, { w: 800 });
    ctx.restore();
  });
  // төменгі навигация
  fillRR(ctx, 0, h - 118, w, 118, 0, '#fff'); fillRR(ctx, 62, h - 98, 120, 52, 26, C.yellow); txt(ctx, 'Басты', 122, h - 72, 17, C.ink, { w: 900 }); txt(ctx, 'Профиль', 330, h - 72, 17, D.sec, { w: 700 });
};
UI.newOrder = (ctx, w, h, t, o = {}) => { // «Жаңа заказ бар!» тосттары
  const p = E.outBack(clamp(t / .4), 2.2); ctx.save(); ctx.translate(w / 2, 150); ctx.scale(p, p); ctx.rotate(Math.sin(t * 38) * .03 * Math.exp(-t * 5));
  shadow(ctx, 30, 'rgba(16,24,40,.4)', 12); fillRR(ctx, -w / 2 + 16, -64, w - 32, 128, 24, heroGrad(ctx, -w / 2 + 16, -64, w - 32, 128)); noShadow(ctx);
  fillRR(ctx, -w / 2 + 34, -44, 74, 74, 16, brandGrad(ctx, -w / 2 + 34, -44, 74, 74)); fillRR(ctx, -w / 2 + 48, -20, 46, 26, 5, C.ink);
  txt(ctx, 'Жаңа заказ бар!', -w / 2 + 126, -22, 26, '#fff', { w: 900, a: 'left' }); txt(ctx, o.route || 'Абай даңғылы → Алатау ауд.', -w / 2 + 126, 14, 17, '#cbd2de', { w: 600, a: 'left' }); txt(ctx, o.price || '6 500 ₸', -w / 2 + 126, 44, 22, C.yellow, { w: 900, a: 'left' });
  ctx.restore();
};

/* ---------- құжаттар ---------- */
UI.docs = (ctx, w, h, t) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  txt(ctx, 'Құжаттар', 28, 92, 32, C.ink, { w: 900, a: 'left' }); txt(ctx, 'Бір рет жүктейсіз — модератор тексереді', 28, 128, 16, D.sec, { w: 600, a: 'left' });
  const docs = [['Жүргізуші куәлігі', '#8fb6d9'], ['Көлік құжаты', '#d9c28f'], ['Көлік суреті', '#9fd0a8']];
  docs.forEach((d, i) => {
    const t0 = .3 + i * .55, up = E.out3(clamp((t - t0) / .35)), ok = E.outBack(clamp((t - t0 - .45) / .3), 2.4), y = 168 + i * 170;
    ctx.save(); ctx.translate(lerp(w, 0, E.outBack(clamp((t - .05 - i * .1) / .4), 1.3)), y); card(ctx, 20, 0, w - 40, 150, 26, '#fff', .12);
    fillRR(ctx, 38, 20, 150, 110, 18, '#E7EAF0'); if (up > 0) { ctx.save(); rr(ctx, 38, 20, 150, 110, 18); ctx.clip(); ctx.fillStyle = d[1]; ctx.fillRect(38, 20 + 110 * (1 - up), 150, 110); ctx.fillStyle = 'rgba(255,255,255,.55)'; fillRR(ctx, 62, 52, 70, 12, 6, 'rgba(255,255,255,.7)'); fillRR(ctx, 62, 76, 100, 10, 5, 'rgba(255,255,255,.55)'); fillRR(ctx, 62, 96, 56, 10, 5, 'rgba(255,255,255,.55)'); ctx.restore(); }
    txt(ctx, d[0], 210, 52, 21, C.ink, { w: 800, a: 'left' });
    if (ok <= 0) txt(ctx, up > .9 ? 'Тексерілуде…' : 'Жүктеу', 210, 92, 16, D.sec, { w: 600, a: 'left' });
    else { ctx.save(); ctx.translate(w - 110, 95); ctx.rotate(-.18); ctx.scale(ok, ok); rr(ctx, -80, -26, 160, 52, 12); ctx.lineWidth = 5; ctx.strokeStyle = D.green; ctx.stroke(); txt(ctx, 'РАСТАЛДЫ', 0, 2, 22, D.green, { w: 900 }); ctx.restore(); }
    ctx.restore();
  });
  const bp = E.outBack(clamp((t - 2.4) / .4)); ctx.save(); ctx.translate(w / 2, 740); ctx.scale(bp, bp); fillRR(ctx, -180, -36, 360, 72, 36, D.green); check(ctx, -110, 0, 40, '#fff', 7); txt(ctx, 'Тіркелу аяқталды', 20, 2, 22, '#fff', { w: 900 }); ctx.restore();
};

/* ---------- табыс / бонус ---------- */
UI.earn = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  txt(ctx, 'Табыс', 28, 92, 34, C.ink, { w: 900, a: 'left' });
  shadow(ctx, 26, 'rgba(16,24,40,.25)', 10); fillRR(ctx, 20, 130, w - 40, 210, 24, heroGrad(ctx, 20, 130, w - 40, 210)); noShadow(ctx);
  const n = Math.round(lerp(0, o.to ?? 18500, E.out3(clamp(t / 1.4))));
  txt(ctx, 'Бүгін', 46, 168, 19, '#aab2c0', { w: 600, a: 'left' }); txt(ctx, String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸', 46, 232, 66, C.yellow, { w: 900, a: 'left' });
  txt(ctx, 'Айлық  248 000 ₸', 46, 292, 19, '#fff', { w: 700, a: 'left' });
  // диаграмма
  card(ctx, 20, 362, w - 40, 250, 30, '#fff', .12);
  const bars = [.35, .5, .42, .7, .55, .85, 1.0]; bars.forEach((b, i) => { const p = E.outBack(clamp((t - .5 - i * .08) / .5), 1.4); fillRR(ctx, 50 + i * 55, 580 - 170 * b * p, 36, 170 * b * p, 10, i === 6 ? C.yellow : '#E7EAF0'); });
  txt(ctx, 'Апта', 46, 394, 18, D.sec, { w: 700, a: 'left' });
  // бонус
  card(ctx, 20, 632, w - 40, 170, 30, '#fff', .12);
  txt(ctx, 'Белсенділік бонусы', 46, 668, 22, C.ink, { w: 900, a: 'left' });
  const bp = clamp((t - 1.2) / 1.1); fillRR(ctx, 46, 700, w - 92, 22, 11, '#EEF0F4'); if (bp > 0) { fillRR(ctx, 46, 700, Math.max(22, (w - 92) * bp), 22, 11, C.yellow); }
  txt(ctx, bp >= 1 ? 'Бонус алынды!' : 'Бонусқа 3 заказ қалды', 46, 756, 18, bp >= 1 ? '#0B8A4C' : D.sec, { w: 800, a: 'left' });
  if (bp >= 1) { const cp = E.outBack(clamp((t - 2.3) / .3), 2.5); ctx.save(); ctx.translate(w - 90, 756); ctx.scale(cp, cp); circ(ctx, 0, 0, 22, D.green); check(ctx, 0, 0, 22, '#fff', 5); ctx.restore(); }
};

/* ---------- жеткізу коды ---------- */
UI.code = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  txt(ctx, 'Алушыдан кодты сұраңыз', w / 2, 130, 28, C.ink, { w: 900 }); txt(ctx, '4 таңбалы жеткізу коды', w / 2, 170, 18, D.sec, { w: 600 });
  const digs = ['4', '7', '1', '9'];
  for (let i = 0; i < 4; i++) { const dp = E.outBack(clamp((t - .4 - i * .28) / .25), 2.4), x = 52 + i * 92; ctx.save(); ctx.translate(x + 36, 280); ctx.scale(lerp(.8, 1, dp), lerp(.8, 1, dp)); fillRR(ctx, -38, -56, 76, 112, 20, '#fff'); rr(ctx, -38, -56, 76, 112, 20); ctx.lineWidth = 4; ctx.strokeStyle = dp > .1 ? C.yellow : '#D0D5DD'; ctx.stroke(); if (dp > 0) txt(ctx, digs[i], 0, 4, 64, C.ink, { w: 900 }); ctx.restore(); }
  const done = clamp((t - 1.9) / .4), bp = E.outBack(done);
  ctx.save(); ctx.translate(w / 2, 450); ctx.scale(1 + (done > 0 ? .0 : 0), 1); fillRR(ctx, -190, -38, 380, 76, 38, done > .5 ? D.green : C.yellow); txt(ctx, done > .5 ? 'Заказ аяқталды' : 'Кодты енгізіп аяқтау', 0, 3, 22, done > .5 ? '#fff' : C.ink, { w: 900 }); ctx.restore();
  if (done > .5) { const cp = E.outBack(clamp((t - 2.15) / .4), 2.5); ctx.save(); ctx.translate(w / 2, 620); ctx.scale(cp, cp); circ(ctx, 0, 0, 62, D.green); check(ctx, 0, 0, 62, '#fff', 12); ctx.restore(); }
};

/* ---------- хабарландырулар тақтасы ---------- */
const BOARD_ITEMS = [['Газель · Алматы', 'Қала ішінде тасимын, жүк алам', '#2F6FD0', 'Нұрлан'], ['Кран · Қапшағай', 'Монтаж, жүк көтеру', '#E85D4E', 'Серік'], ['Экскаватор · Алматы', 'Қазу жұмыстары', D.green, 'Ерлан'], ['Манипулятор · Талдықорған', 'Плита, құбыр тасимын', '#7B3FA0', 'Бақыт']];
UI.board = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  txt(ctx, 'Хабарландырулар', 28, 92, 32, C.ink, { w: 900, a: 'left' });
  // табтар
  fillRR(ctx, 24, 124, w - 48, 54, 27, '#E8EBF0'); const tabX = (o.tab ?? 0) * (w - 48) / 2;
  fillRR(ctx, 28 + tabX, 128, (w - 48) / 2 - 8, 46, 23, C.ink); txt(ctx, 'Қызметтер', 24 + (w - 48) / 4, 152, 19, (o.tab ?? 0) < .5 ? C.yellow : D.sec, { w: 900 }); txt(ctx, 'Жұмыстар', 24 + (w - 48) * .75, 152, 19, (o.tab ?? 0) >= .5 ? C.yellow : D.sec, { w: 900 });
  // сүзгі
  const fl = [['Алматы', o.fCity], ['Газель', o.fVeh], ['Сүзгі', 0]]; let fx = 28; fl.forEach(f => { const wdt = 118; fillRR(ctx, fx, 196, wdt, 42, 21, f[1] ? C.yellow : '#fff'); txt(ctx, f[0], fx + wdt / 2, 218, 17, C.ink, { w: 800 }); fx += wdt + 10; });
  // тізім
  const items = o.items || BOARD_ITEMS; const dy = o.scroll || 0;
  ctx.save(); rr(ctx, 0, 252, w, h - 252 - 118, 0); ctx.clip();
  const fresh = o.fresh;
  const list = fresh ? [{ fresh: true, ...fresh }, ...items.map(x => ({ x }))] : items.map(x => ({ x }));
  list.forEach((it, i) => {
    const y = 262 + i * 136 - dy; const isFresh = it.fresh;
    let p = isFresh ? E.outBack(clamp((t - fresh.t0) / .5), 1.7) : 1; if (!isFresh && fresh) { p = 1; }
    const shiftY = fresh ? E.out3(clamp((t - fresh.t0) / .4)) * 136 : 0; const yy = isFresh ? y : (fresh ? y - 136 + shiftY : y);
    ctx.save(); ctx.translate(isFresh ? lerp(-w, 0, p) : 0, isFresh ? y : yy + 0); ctx.globalAlpha *= isFresh ? clamp(p * 3) : 1;
    const X = isFresh ? it : { title: it.x[0], text: it.x[1], col: it.x[2], who: it.x[3] };
    card(ctx, 18, 0, w - 36, 120, 26, isFresh ? '#FFF8DC' : '#fff', .12); if (isFresh) { rr(ctx, 18, 0, w - 36, 120, 26); ctx.lineWidth = 4; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    circ(ctx, 62, 60, 30, X.col); txt(ctx, X.who[0], 62, 61, 28, '#fff', { w: 900 });
    txt(ctx, X.title, 106, 36, 21, C.ink, { w: 900, a: 'left' }); txt(ctx, X.text, 106, 68, 16, '#475467', { w: 600, a: 'left' });
    chip(ctx, 106, 84, isFresh ? 90 : 84, 26, isFresh ? 'ЖАҢА' : 'Қызмет', isFresh ? C.yellow : '#EEF0F4', C.ink, 13);
    txt(ctx, X.who, w - 40, 40, 17, D.sec, { w: 700, a: 'right' });
    ctx.restore();
  });
  ctx.restore();
  fillRR(ctx, 0, h - 118, w, 118, 0, '#fff');
  const fb = o.fab ?? 1; ctx.save(); ctx.translate(w - 150, h - 150); const fp = E.outBack(clamp(fb)); ctx.scale(fp * (1 - (o.fabPress || 0) * .06), fp * (1 - (o.fabPress || 0) * .06)); brandBtn(ctx, 0, 0, 240, 66, '+ ' + (o.fabText || 'Қызмет беру'), 21, { r: 20 }); ctx.restore();
};
UI.create = (ctx, w, h, t, o = {}) => {
  ctx.fillStyle = D.bg; ctx.fillRect(0, 0, w, h); UI.status(ctx, w);
  txt(ctx, 'Қызмет беру', 28, 92, 32, C.ink, { w: 900, a: 'left' });
  txt(ctx, 'Көлік түрі', 30, 150, 17, D.sec, { w: 700, a: 'left' });
  ['Такси', 'Газель', 'Кран'].forEach((n, i) => { const sel = i === 1; fillRR(ctx, 24 + i * 140, 168, 130, 56, 28, sel ? C.ink : '#fff'); txt(ctx, n, 24 + i * 140 + 65, 197, 19, sel ? C.yellow : C.ink, { w: 800 }); });
  txt(ctx, 'Қала', 30, 262, 17, D.sec, { w: 700, a: 'left' }); fillRR(ctx, 24, 280, w - 48, 56, 18, '#fff'); txt(ctx, 'Алматы', 44, 309, 20, C.ink, { w: 700, a: 'left' });
  txt(ctx, 'Сипаттама', 30, 374, 17, D.sec, { w: 700, a: 'left' }); fillRR(ctx, 24, 392, w - 48, 170, 18, '#fff');
  const full = 'Газель бос, қала ішінде тасимын, тапсырыс қабылдаймын'; const n = Math.floor(clamp((t - .2) / 1.4) * full.length);
  const lines = []; let cur = ''; full.slice(0, n).split(' ').forEach(wd => { if ((cur + ' ' + wd).length > 24) { lines.push(cur); cur = wd; } else cur = (cur ? cur + ' ' : '') + wd; }); lines.push(cur);
  lines.forEach((l, i) => txt(ctx, l, 44, 424 + i * 34, 22, C.ink, { w: 700, a: 'left' }));
  if (n < full.length && Math.floor(t * 3) % 2 === 0) { fillRR(ctx, 44 + (lines[lines.length - 1].length) * 11.4 + 4, 424 + (lines.length - 1) * 34 - 14, 3, 28, 1, C.ink); }
  const pr = o.press || 0; ctx.save(); ctx.translate(w / 2, 650); ctx.scale(1 - pr * .05, 1 - pr * .05); ctx.restore(); brandBtn(ctx, w / 2, 650, w - 48, 70, 'Жариялау', 24, { press: pr });
};

/* ---------- Ұмай / қала торы үшін шағын белгілер ---------- */
UI.pill = (ctx, x, y, label, bg, fg, size = 26) => { font(ctx, size, 900); const wd = ctx.measureText(label).width + size * 1.3; fillRR(ctx, x - wd / 2, y - size * .85, wd, size * 1.7, size * .85, bg); txt(ctx, label, x, y + 1, size, fg, { w: 900 }); };

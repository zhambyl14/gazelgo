/* Tasu promo engine: детерминирленген таймлайн, камера, motion blur, DOF, титр */
'use strict';
const W = 1080, H = 1920, FPS = 60, TAU = Math.PI * 2;
const C = {
  yellow: '#FFC61A', yellowL: '#FFE066', yellowD: '#E8A800', amber: '#FF9E1B',
  ink: '#101828', ink2: '#1D2939', white: '#FFFFFF', paper: '#F5F6F8',
  blue: '#1F4FBF', sky: '#5BB5F0', red: '#E4344A', green: '#0EA65B', pink: '#F08BB4',
  umay: '#E85D9B', navy: '#0B1020', navy2: '#16224A', gray: '#8A8F98',
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const fract = x => x - Math.floor(x);
const rnd = (i, s = 0) => fract(Math.sin(i * 127.1 + s * 311.7 + 17.13) * 43758.5453);
const E = {
  lin: t => t,
  in2: t => t * t, in3: t => t * t * t,
  out2: t => 1 - (1 - t) * (1 - t), out3: t => 1 - Math.pow(1 - t, 3), out4: t => 1 - Math.pow(1 - t, 4),
  io2: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  io3: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outBack: (t, s = 1.70158) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  inBack: (t, s = 1.70158) => (s + 1) * t * t * t - s * t * t,
  outElastic: t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (TAU / 3)) + 1,
  outBounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
  smooth: t => t * t * (3 - 2 * t),
};
// seg: t чәрез [a,b] аралығындағы 0..1 прогресс (easing-пен)
const seg = (t, a, b, f = E.lin) => f(clamp((t - a) / (b - a)));
// шағын серіппе-тербеліс (сәтті «соққы» үшін)
const shake = (t, amp, freq = 28, decay = 6) => t < 0 ? 0 : Math.sin(t * freq) * amp * Math.exp(-t * decay);

/* ---------- ресурстар ---------- */
const IMG = {};
function loadImg(name, src) {
  return new Promise(res => { const i = new Image(); i.onload = () => { IMG[name] = i; res(); }; i.onerror = () => { console.error('img fail', src); res(); }; i.src = src; });
}
async function loadAssets() {
  const f = [
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-Regular.ttf)', { weight: '400' }),
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-Medium.ttf)', { weight: '500' }),
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-SemiBold.ttf)', { weight: '600' }),
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-Bold.ttf)', { weight: '700' }),
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-ExtraBold.ttf)', { weight: '800' }),
    new FontFace('Rubik', 'url(../assets/fonts/Rubik-Black.ttf)', { weight: '900' }),
  ];
  for (const ff of f) { await ff.load(); document.fonts.add(ff); }
  await Promise.all([
    loadImg('logo', '../assets/icon/tasu_logo.png'),
    loadImg('icon', '../assets/icon/icon.png'),
    loadImg('kamaz', '../assets/vehicles/kamaz.png'),
    loadImg('tral', '../assets/vehicles/tral.png'),
    loadImg('manip', '../assets/vehicles/manipulator.png'),
    loadImg('fura', '../assets/vehicles/fura.png'),
    loadImg('zil', '../assets/vehicles/zil.png'),
    loadImg('vysh', '../assets/vehicles/avtovyshka.png'),
    loadImg('assen', '../assets/vehicles/assenizator.png'),
  ]);
}

/* ---------- қосалқы сызу ---------- */
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fillRR(ctx, x, y, w, h, r, fill) { rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
function circ(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } }
function font(ctx, size, weight = 800) { ctx.font = `${weight} ${size}px Rubik, sans-serif`; }
function txt(ctx, s, x, y, size, fill, o = {}) {
  font(ctx, size, o.w || 800);
  ctx.textAlign = o.a || 'center'; ctx.textBaseline = o.b || 'middle';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || size * .16; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); }
  ctx.fillStyle = fill; ctx.fillText(s, x, y);
}
function shadow(ctx, blur, color, oy = 0, ox = 0) { ctx.shadowBlur = blur; ctx.shadowColor = color; ctx.shadowOffsetY = oy; ctx.shadowOffsetX = ox; }
function noShadow(ctx) { ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.shadowOffsetY = 0; ctx.shadowOffsetX = 0; }
function lg(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function rg(ctx, x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function mix(c1, c2, t) {
  const p = c => { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; };
  const a = p(c1), b = p(c2); return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
}
function withAlpha(ctx, a, fn) { ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

/* ---------- scratch-канвастар (DOF / өтулер) ---------- */
const pool = [];
function scratch(i = 0) {
  if (!pool[i]) { const c = document.createElement('canvas'); c.width = W; c.height = H; pool[i] = c; }
  return pool[i];
}
// fn-ды бөлек канвасқа сызып, blur-мен негізгіге қояды (DOF)
function blurred(ctx, px, fn, si = 4) {
  if (px < .4) { fn(ctx); return; }
  const c = scratch(si), g = c.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.globalAlpha = 1; g.filter = 'none';
  fn(g);
  ctx.save(); ctx.filter = `blur(${px.toFixed(1)}px)`; ctx.drawImage(c, 0, 0); ctx.restore();
}

/* ---------- камера ---------- */
// cam = {x,y,z,r}  — әлем орталығы, масштаб, бұрыш. depth d: 0 — шексіз алыс, 1 — негізгі жазықтық, >1 — алдыңғы план
function camBegin(ctx, cam, d = 1, o = {}) {
  ctx.save();
  const z = 1 + ((cam.z || 1) - 1) * Math.max(d, 0.0001) * (o.zk ?? 1);
  ctx.translate(W / 2, H / 2);
  ctx.rotate((cam.r || 0) * (o.rk ?? 1));
  ctx.scale(z, z);
  ctx.translate(-W / 2 - (cam.x || 0) * d, -H / 2 - (cam.y || 0) * d);
}
function camEnd(ctx) { ctx.restore(); }
// әлем нүктесінің экрандағы орны (camBegin-мен бірдей матрица)
function camPoint(cam, d, x, y) {
  const z = 1 + ((cam.z || 1) - 1) * d, r = cam.r || 0;
  const dx = (x - W / 2 - (cam.x || 0) * d) * z, dy = (y - H / 2 - (cam.y || 0) * d) * z;
  return { x: W / 2 + dx * Math.cos(r) - dy * Math.sin(r), y: H / 2 + dx * Math.sin(r) + dy * Math.cos(r), z };
}
function pw(vid, li, wi, fb = 0) { const V = VIDEOS[vid]; const l = V && V.vo && V.vo.lines[li]; return l && l.words[wi] ? l.words[wi].t0 : fb; }

/* ---------- мәтін кинетикасы ---------- */
// әр әріп өз кешігуімен «қонады». style: pop | drop | rise | spin
function kText(ctx, s, cx, cy, size, t, o = {}) {
  const fill = o.fill || C.white, stag = o.stag ?? 0.035, dur = o.dur ?? 0.35, style = o.style || 'pop';
  font(ctx, size, o.w || 900);
  const chars = [...s]; const widths = chars.map(c => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + (o.track || 0) * (chars.length - 1);
  let x = cx - total / 2;
  ctx.save();
  chars.forEach((ch, i) => {
    const p = clamp((t - (o.delay || 0) - i * stag) / dur);
    const w = widths[i];
    if (p > 0 && ch !== ' ') {
      ctx.save();
      ctx.translate(x + w / 2, cy);
      let sc = 1, oy = 0, rot = 0, al = 1;
      if (style === 'pop') { sc = E.outBack(p, 2.4); al = clamp(p * 4); }
      else if (style === 'drop') { oy = -(1 - E.outBounce(p)) * size * 1.6; al = clamp(p * 6); }
      else if (style === 'rise') { oy = (1 - E.out3(p)) * size * .9; al = E.out2(p); }
      else if (style === 'spin') { sc = E.outBack(p, 1.8); rot = (1 - E.out3(p)) * -1.6; al = clamp(p * 4); }
      ctx.globalAlpha *= al; ctx.translate(0, oy); ctx.rotate(rot); ctx.scale(sc, sc);
      font(ctx, size, o.w || 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (o.shadow) { shadow(ctx, o.shadow[0], o.shadow[1], o.shadow[2] || 0); }
      if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || size * .14; ctx.strokeStyle = o.stroke; ctx.strokeText(ch, 0, 0); }
      noShadow(ctx);
      ctx.fillStyle = Array.isArray(fill) ? fill[i % fill.length] : fill; ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    x += w + (o.track || 0);
  });
  ctx.restore();
}
// сөз-сөз кинетикалық титр (сахнаның ішіндегі үлкен сөздер)
function bigWord(ctx, s, cx, cy, size, t, o = {}) {
  const p = clamp(t / (o.dur || 0.28));
  if (p <= 0) return;
  ctx.save(); ctx.translate(cx, cy);
  const sc = E.outBack(p, o.over ?? 2.2) * (o.scale || 1);
  ctx.rotate((o.rot || 0) * (1 - E.out3(p)) + (o.tilt || 0));
  ctx.scale(sc, sc); ctx.globalAlpha *= clamp(p * 5);
  if (o.shadow !== false) shadow(ctx, 0, 'rgba(0,0,0,.55)', size * .07);
  txt(ctx, s, 0, 0, size, o.fill || C.white, { w: o.w || 900, stroke: o.stroke || C.ink, sw: o.sw || size * .2 });
  ctx.restore();
}

/* ---------- бөлшектер ---------- */
function confetti(ctx, t, x, y, n, o = {}) {
  const cols = o.cols || [C.yellow, C.white, C.sky, C.pink, C.green];
  for (let i = 0; i < n; i++) {
    const a = rnd(i, 1) * TAU, sp = (o.speed || 700) * (0.35 + rnd(i, 2)), g = o.g ?? 1400;
    const px = x + Math.cos(a) * sp * t, py = y + Math.sin(a) * sp * t * (o.up ?? 1) + .5 * g * t * t;
    const life = o.life || 1.6; if (t > life || t < 0) continue;
    ctx.save(); ctx.translate(px, py); ctx.rotate(t * (4 + rnd(i, 3) * 8) + i);
    ctx.globalAlpha *= 1 - clamp((t - life * .6) / (life * .4));
    ctx.fillStyle = cols[i % cols.length]; const s = (o.size || 14) * (.6 + rnd(i, 4));
    ctx.fillRect(-s / 2, -s / 4, s, s / 2); ctx.restore();
  }
}
function coinBurst(ctx, t, x, y, n = 14) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (rnd(i, 5) - .5) * 2.2, sp = 700 + rnd(i, 6) * 600, life = 1.4;
    if (t < 0 || t > life) continue;
    const px = x + Math.cos(a) * sp * t, py = y + Math.sin(a) * sp * t + 0.5 * 2200 * t * t;
    ctx.save(); ctx.translate(px, py); ctx.globalAlpha *= 1 - clamp((t - .9) / .5);
    const sx = Math.abs(Math.cos(t * 10 + i)); ctx.scale(Math.max(.15, sx), 1);
    circ(ctx, 0, 0, 24, C.yellow); circ(ctx, 0, 0, 24); ctx.lineWidth = 4; ctx.strokeStyle = C.yellowD; ctx.stroke();
    txt(ctx, '₸', 0, 1, 26, C.yellowD, { w: 900 }); ctx.restore();
  }
}

/* ---------- ортақ эффектілер ---------- */
function vignette(ctx, a = .45) {
  const g = rg(ctx, W / 2, H / 2, H * .35, H * .78, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${a})`]]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function grainOverlay(ctx, f, a = .05) {
  const c = scratch(6), g = c.getContext('2d');
  if (!c._g) { c._g = true; c._noise = []; for (let k = 0; k < 4; k++) { const n = document.createElement('canvas'); n.width = 270; n.height = 480; const ng = n.getContext('2d'); const id = ng.createImageData(270, 480); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255 | 0; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } ng.putImageData(id, 0, 0); c._noise.push(n); } }
  ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay'; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c._noise[f % 4], 0, 0, W, H); ctx.restore();
}
function radialZoomBlur(ctx, src, strength, cx = W / 2, cy = H / 2, n = 8) {
  // strength 0..1: бірнеше масштабталған көшірмені араластырады
  ctx.save();
  for (let i = 0; i < n; i++) {
    const s = 1 + strength * (i / (n - 1)) * .35;
    ctx.globalAlpha = i === 0 ? 1 : 1 / (i + 1);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); ctx.drawImage(src, 0, 0); ctx.restore();
  }
  ctx.restore();
}
function lightSweep(ctx, t, o = {}) { // көлбеу жарқыл жолағы
  const p = clamp(t / (o.dur || .6)); if (p <= 0 || p >= 1) return;
  const x = lerp(-300, W + 300, E.io2(p));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35 * Math.sin(p * Math.PI);
  ctx.transform(1, 0, -.35, 1, 0, 0);
  ctx.fillStyle = lg(ctx, x - 120, 0, x + 120, 0, [[0, 'rgba(255,255,255,0)'], [.5, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
  ctx.fillRect(x - 120, -200, 240, H + 400); ctx.restore();
}

/* ---------- титр (караоке) ---------- */
// VO: [{words:[{t0,t1,w}], start, end}] — әр сөз өз уақытында жарқырайды
function subChunks(line) {
  if (line._ch) return line._ch;
  const ch = []; let cur = [];
  line.words.forEach((w, i) => { cur.push(w); const end = /[.!?,…—»]$/.test(w.w); if (cur.length >= 4 || (end && cur.length >= 2) || i === line.words.length - 1) { ch.push(cur); cur = []; } });
  if (cur.length) ch.push(cur);
  // өте қысқа соңғы бөлікті алдыңғыға қосамыз
  if (ch.length > 1 && ch[ch.length - 1].length === 1 && ch[ch.length - 2].length < 4) { ch[ch.length - 2].push(...ch.pop()); }
  return (line._ch = ch);
}
function drawSubtitles(ctx, t, VO, o = {}) {
  if (!VO) return;
  const line = VO.lines.find(l => t >= l.t0 - 0.05 && t <= l.t1 + 0.3);
  if (!line) return;
  const ch = subChunks(line); let ci = 0;
  for (let i = 0; i < ch.length; i++) if (t >= ch[i][0].t0 - .04) ci = i;
  const words = ch[ci]; const c0 = words[0].t0 - .04, c1 = ch[ci + 1] ? ch[ci + 1][0].t0 - .04 : line.t1 + .3;
  const size = o.size || 76, y0 = o.y || 1500, maxW = W - 140;
  font(ctx, size, 900); const sp = ctx.measureText(' ').width;
  const rows = []; let row = [], rw = 0;
  words.forEach((w, i) => { const ww = ctx.measureText(w.w).width; if (rw + ww > maxW && row.length) { rows.push({ row, rw: rw - sp }); row = []; rw = 0; } row.push({ ...w, ww, i }); rw += ww + sp; });
  rows.push({ row, rw: rw - sp });
  const lh = size * 1.16, totalH = rows.length * lh;
  const pin = E.outBack(clamp((t - c0) / .2), 2.2), pout = 1 - clamp((t - (c1 - .02)) / .06);
  ctx.save(); ctx.globalAlpha *= clamp(pin * 3) * pout; ctx.translate(W / 2, y0); const sc = lerp(.82, 1, pin); ctx.scale(sc, sc);
  rows.forEach((r, ri) => {
    let x = -r.rw / 2; const y = ri * lh - totalH / 2 + lh / 2;
    r.row.forEach(w => {
      const nxt = words[w.i + 1] ? words[w.i + 1].t0 : c1;
      const cur = t >= w.t0 && t < nxt, done = t >= w.t0;
      const pop = cur ? 1 + .12 * Math.sin(clamp((t - w.t0) / .2) * Math.PI) : 1;
      ctx.save(); ctx.translate(x + w.ww / 2, y); ctx.scale(pop, pop); ctx.rotate(cur ? -.02 : 0);
      font(ctx, size, 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = size * .24; ctx.strokeStyle = C.ink; ctx.strokeText(w.w, 0, 0);
      shadow(ctx, 0, 'rgba(0,0,0,.45)', size * .07);
      ctx.fillStyle = cur ? C.yellow : (done ? C.white : 'rgba(255,255,255,.7)'); ctx.fillText(w.w, 0, 0);
      noShadow(ctx); ctx.restore(); x += w.ww + sp;
    });
  });
  ctx.restore();
}

/* ---------- композитор ---------- */
const VIDEOS = {};
let VO_DATA = null;
function sceneAt(V, t) { let i = 0; for (let k = 0; k < V.scenes.length; k++) if (t >= V.scenes[k].s - 1e-6) i = k; return i; }

function drawScene(ctx, V, i, t) {
  const sc = V.scenes[i]; ctx.save();
  sc.draw(ctx, t - sc.s, { t, dur: sc.e - sc.s, V });
  ctx.restore();
}

function drawWorld(ctx, V, t) {
  const i = sceneAt(V, t);
  // келесі сахнаға өту (i+1) немесе алдыңғыдан келу (i)
  let tr = null;
  const nxt = V.scenes[i + 1];
  if (nxt && nxt.tin && t > nxt.s - nxt.tin.d / 2) tr = { a: i, b: i + 1, p: (t - (nxt.s - nxt.tin.d / 2)) / nxt.tin.d, T: nxt.tin };
  const cur = V.scenes[i];
  if (!tr && cur.tin && t < cur.s + cur.tin.d / 2 && i > 0) tr = { a: i - 1, b: i, p: (t - (cur.s - cur.tin.d / 2)) / cur.tin.d, T: cur.tin };
  if (!tr) { drawScene(ctx, V, i, t); return; }
  transition(ctx, V, tr, t);
}

function transition(ctx, V, tr, t) {
  const p = clamp(tr.p), T = tr.T, type = T.type;
  const A = scratch(1), B = scratch(2); const ga = A.getContext('2d'), gb = B.getContext('2d');
  [ga, gb].forEach(g => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.clearRect(0, 0, W, H); });
  const needA = !(type === 'cutfx' && p > .5), needB = !(p < .5 && (type === 'wipe' || type === 'flash' || type === 'cutfx'));
  if (p < 1) drawScene(ga, V, tr.a, t);
  drawScene(gb, V, tr.b, t);
  if (type === 'whip') {
    const e = E.io3(p), dx = e * W * 1.15;
    const blurN = 9, bl = Math.sin(p * Math.PI) * 180;
    ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < blurN; k++) {
      const o = (k / (blurN - 1) - .5) * bl; ctx.globalAlpha = 1 / (k + 1);
      ctx.drawImage(A, -dx + o, 0);
    }
    ctx.globalAlpha = 1;
    for (let k = 0; k < blurN; k++) {
      const o = (k / (blurN - 1) - .5) * bl; ctx.globalAlpha = 1 / (k + 1);
      ctx.drawImage(B, W * 1.15 - dx + o - W * .15, 0);
    }
    ctx.restore();
  } else if (type === 'zoom') {
    // A ішіне «сүңгиміз», B сыртқа ашылады
    const e = E.io3(p);
    if (p < .5) { const q = E.in2(p * 2); ctx.save(); radialZoomBlur(ctx, A, q, T.cx || W / 2, T.cy || H / 2, 7); ctx.restore(); ctx.save(); ctx.globalAlpha = q * q; ctx.fillStyle = T.col || '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    else { const q = E.out2((p - .5) * 2); ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.save(); ctx.translate(W / 2, H / 2); const s = lerp(1.35, 1, q); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.restore(); ctx.save(); ctx.globalAlpha = 1 - q; ctx.fillStyle = T.col || '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  } else if (type === 'wipe') {
    // сары диагональ жолақ: қаптап, ашып өтеді
    const band = ctx; ctx.save();
    ctx.drawImage(p < .5 ? A : B, 0, 0);
    const cover = p < .5 ? E.io3(p * 2) : 1;
    const away = p < .5 ? 0 : E.io3((p - .5) * 2);
    const sk = 360, x0 = -sk + cover * (W + sk * 2) * 1.0, x1 = away * (W + sk * 2) - sk;
    ctx.beginPath();
    if (p < .5) { ctx.moveTo(-sk, 0); ctx.lineTo(x0, 0); ctx.lineTo(x0 - sk, H); ctx.lineTo(-sk, H); }
    else { ctx.moveTo(x1, 0); ctx.lineTo(W + sk, 0); ctx.lineTo(W + sk, H); ctx.lineTo(x1 - sk, H); }
    ctx.closePath(); ctx.fillStyle = T.col || C.yellow; ctx.fill();
    // қара жиек жолақ
    ctx.lineWidth = 26; ctx.strokeStyle = C.ink; ctx.stroke();
    // логотип пин
    const lp = clamp((p - .25) / .5); if (lp > 0 && lp < 1 && IMG.logo && T.logo !== false) {
      const s = Math.sin(lp * Math.PI); ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(.25 + s * .9, .25 + s * .9); ctx.rotate((lp - .5) * .5); ctx.drawImage(IMG.logo, -171 * .8, -210 * .8, 342 * .8, 420 * .8); ctx.restore();
    }
    ctx.restore();
  } else if (type === 'flash') {
    ctx.drawImage(p < .5 ? A : B, 0, 0);
    const a = Math.sin(clamp(p) * Math.PI); ctx.save(); ctx.globalAlpha = Math.pow(a, .7); ctx.fillStyle = T.col || '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore();
  } else if (type === 'drop') {
    const q = E.outBounce(p);
    ctx.drawImage(A, shake(p, 12, 60, 4), 0);
    ctx.save(); ctx.translate(0, -(1 - q) * H); ctx.drawImage(B, 0, 0); ctx.restore();
  } else if (type === 'iris') {
    ctx.drawImage(A, 0, 0); const q = E.io3(p), R = Math.hypot(W, H) * q;
    ctx.save(); ctx.beginPath(); ctx.arc(T.cx ?? W / 2, T.cy ?? H / 2, R, 0, TAU); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(T.cx ?? W / 2, T.cy ?? H / 2, R, 0, TAU); ctx.lineWidth = 18; ctx.strokeStyle = C.yellow; ctx.globalAlpha = 1 - q; ctx.stroke(); ctx.restore();
  } else if (type === 'glitch') {
    ctx.drawImage(p < .5 ? A : B, 0, 0);
    for (let k = 0; k < 6; k++) { const y = rnd(k + Math.floor(t * 30), 3) * H, h = 40 + rnd(k, 4) * 160, dx = (rnd(k + Math.floor(t * 30), 5) - .5) * 160 * Math.sin(p * Math.PI); ctx.drawImage(p < .5 ? B : A, 0, y, W, h, dx, y, W, h); }
  } else { ctx.drawImage(p < .5 ? A : B, 0, 0); }
}

const acc = document.createElement('canvas'); acc.width = W; acc.height = H;
const wk = document.createElement('canvas'); wk.width = W; wk.height = H;

function renderFrame(vid, f, main) {
  const V = VIDEOS[vid]; const t = f / FPS;
  const ga = acc.getContext('2d'), gw = wk.getContext('2d');
  const N = (V.samples ? V.samples(t) : 4), shut = .55;
  ga.setTransform(1, 0, 0, 1, 0, 0); ga.globalAlpha = 1; ga.fillStyle = '#000'; ga.fillRect(0, 0, W, H);
  for (let k = 0; k < N; k++) {
    const tt = Math.max(0, t + ((k + .5) / N - .5) * shut / FPS);
    gw.setTransform(1, 0, 0, 1, 0, 0); gw.globalAlpha = 1; gw.filter = 'none'; gw.clearRect(0, 0, W, H); noShadow(gw);
    drawWorld(gw, V, tt);
    ga.globalAlpha = 1 / (k + 1); ga.drawImage(wk, 0, 0);
  }
  main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = 1; main.drawImage(acc, 0, 0);
  // оверлейлер: логотип/титр/соңғы кадр
  if (V.overlay) V.overlay(main, t, f);
  vignette(main, .28); grainOverlay(main, f, .045);
}

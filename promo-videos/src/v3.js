/* VIDEO 3 — «Кеше түнде қатты жаңбыр жауды…»: таңертең аула су, Тасу арқылы су сорғыш көлік */
'use strict';
(function () {
  const V = { duration: 35, scenes: [] };
  VIDEOS['3'] = V;
  const w = (li, wi, fb) => pw('3', li, wi, fb);
  const YG = 1180; // аула жері
  const NUR = { skin: SKIN[1], shirt: '#E85D4E', pants: '#2b3447', hairCol: '#14100c' };

  function house(ctx, o = {}) {
    const lit = o.lit ?? 0;
    // қабырға
    ctx.fillStyle = o.night ? '#5b5470' : '#F1E3C8'; ctx.fillRect(-60, 560, 560, YG - 560);
    ctx.fillStyle = o.night ? '#3a3350' : '#E0CBA6'; for (let y = 600; y < YG; y += 60) ctx.fillRect(-60, y, 560, 4);
    // шатыр
    ctx.fillStyle = o.night ? '#3b2230' : '#B5452F'; ctx.beginPath(); ctx.moveTo(-110, 580); ctx.lineTo(220, 330); ctx.lineTo(550, 580); ctx.closePath(); ctx.fill();
    // терезе
    fillRR(ctx, 20, 680, 170, 150, 10, lit ? '#FFD27A' : '#9FD3F5'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; rr(ctx, 20, 680, 170, 150, 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(105, 680); ctx.lineTo(105, 830); ctx.stroke();
    if (lit) lampGlow(ctx, 105, 755, 240, 'rgba(255,200,110,.5)', lit);
    // есік
    const op = o.door || 0;
    fillRR(ctx, 290, 880, 150, YG - 880, 6, '#2a1f18');
    ctx.save(); ctx.translate(290, 0); ctx.scale(1 - op * .85, 1); fillRR(ctx, 0, 880, 150, YG - 880, 6, '#7A4B2A'); fillRR(ctx, 18, 900, 114, 120, 6, '#8C5A35'); circ(ctx, 128, 1040, 8, '#F2C14E'); ctx.restore();
    // кіреберіс шамы
    fillRR(ctx, 448, 860, 22, 32, 6, '#333'); if (o.porch) lampGlow(ctx, 459, 880, 200, 'rgba(255,214,120,.8)', o.porch);
  }
  function water(ctx, t, y, o = {}) {
    if (y >= YG + 40) return;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-100, H + 10);
    for (let x = -100; x <= W + 100; x += 20) ctx.lineTo(x, y + Math.sin(x * .02 + t * 3) * 6 + Math.sin(x * .05 - t * 4.3) * 3);
    ctx.lineTo(W + 100, H + 10); ctx.closePath();
    ctx.fillStyle = o.night ? 'rgba(40,70,120,.72)' : 'rgba(92,170,214,.62)'; ctx.fill();
    ctx.clip();
    // шағылыс сызықтары
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
    for (let i = 0; i < 18; i++) { const yy = y + 20 + (i % 6) * 26, x = ((rnd(i, 3) * W + t * 30 * (i % 2 ? 1 : -1)) % (W + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 60 + rnd(i, 4) * 80, yy); ctx.stroke(); }
    ctx.restore();
    // бет сызығы
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -100; x <= W + 100; x += 20) { const yy = y + Math.sin(x * .02 + t * 3) * 6 + Math.sin(x * .05 - t * 4.3) * 3; x === -100 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
  }
  function yard(ctx, t, o = {}) {
    // фон: аспан, көршілер үйі, қоршау
    ctx.fillStyle = lg(ctx, 0, 0, 0, YG, o.night ? [[0, '#05070F'], [1, '#1d2244']] : [[0, '#7CC4F2'], [.8, '#CDEBFF'], [1, '#FFF4D6']]); ctx.fillRect(-300, -300, W + 600, YG + 300);
    if (!o.night) { lampGlow(ctx, 860, 260, 380, 'rgba(255,240,190,.9)'); circ(ctx, 860, 260, 70, '#FFF8DC'); for (let i = 0; i < 4; i++) cloud(ctx, ((rnd(i, 3) * 1400 - t * 14) % 1500 + 1500) % 1500 - 300, 200 + rnd(i, 5) * 260, 1.3 + rnd(i, 6), 'rgba(255,255,255,.9)'); }
    else { for (let i = 0; i < 7; i++) cloud(ctx, ((rnd(i, 3) * 1600 - t * 30) % 1700 + 1700) % 1700 - 300, 120 + rnd(i, 5) * 400, 2 + rnd(i, 6) * 1.5, 'rgba(30,34,62,.9)'); }
    skyline(ctx, 980, 41, 90, 260, o.night ? '#141833' : '#B9D3EA', o.night ? .5 : 0, 80);
    // қоршау
    ctx.fillStyle = o.night ? '#2a2a3a' : '#D9B98A'; for (let x = 470; x < W + 40; x += 46) { ctx.beginPath(); ctx.moveTo(x, YG); ctx.lineTo(x, 1000); ctx.lineTo(x + 17, 984); ctx.lineTo(x + 34, 1000); ctx.lineTo(x + 34, YG); ctx.closePath(); ctx.fill(); }
    ctx.fillRect(470, 1030, W, 14); ctx.fillRect(470, 1110, W, 14);
    // жер
    ctx.fillStyle = o.night ? '#1f2a1f' : '#7FB36A'; ctx.fillRect(-300, YG, W + 600, H);
    ctx.fillStyle = o.night ? '#252019' : '#BFA27A'; ctx.fillRect(-300, YG + 4, W + 600, 30);
  }
  function floaters(ctx, t, wy) { // судағы заттар: үйрек-ойыншық, шәркей
    ctx.save(); ctx.translate(560 + Math.sin(t * .8) * 30, wy - 10 + Math.sin(t * 2.4) * 5); ctx.rotate(Math.sin(t * 1.6) * .12);
    ctx.fillStyle = '#FFD233'; ctx.beginPath(); ctx.ellipse(0, 0, 34, 22, 0, 0, TAU); ctx.fill(); circ(ctx, 24, -22, 16, '#FFD233'); ctx.fillStyle = '#FF8A1E'; ctx.beginPath(); ctx.moveTo(38, -24); ctx.lineTo(54, -20); ctx.lineTo(38, -16); ctx.fill(); circ(ctx, 28, -26, 3, '#111'); ctx.restore();
    ctx.save(); ctx.translate(200 + Math.sin(t * .6 + 2) * 40, wy - 4 + Math.sin(t * 2 + 1) * 4); ctx.rotate(.3 + Math.sin(t) * .1); fillRR(ctx, -36, -8, 72, 18, 9, '#2F6FD0'); fillRR(ctx, -20, -16, 30, 10, 5, '#2F6FD0'); ctx.restore();
  }
  function rainyNight(ctx, t) { }

  /* ========== 0. ТҮН: НӨСЕР (0 – 3.5) ========== */
  V.scenes.push({ s: 0, e: 3.5, draw(ctx, t) {
    const f1 = flash3(t, 0), f2 = flash3(t, 2.25), flash = Math.max(f1, f2);
    const cam = { x: lerp(60, 0, t / 3.5), y: lerp(-40, 0, t / 3.5), z: lerp(1.25, 1.05, E.io2(t / 3.5)) + shake(t, .02, 40, 6) + shake(t - 2.25, .015, 40, 6), r: shake(t, .02, 30, 5) };
    camBegin(ctx, cam, .15); yard(ctx, t, { night: true }); camEnd(ctx);
    camBegin(ctx, cam, 1);
    house(ctx, { night: true, lit: 1, porch: 1 });
    ctx.save(); ctx.translate(780, YG); ctx.scale(1.1, 1.1); sedan(ctx, { color: '#B9C2D0' }); ctx.restore();
    water(ctx, t, lerp(YG + 30, 1090, E.io2(seg(t, .3, 3.5))), { night: true });
    camEnd(ctx);
    rain(ctx, t, 180, 2600, 50, .32 + flash * .3, .3); rain(ctx, t + 2, 60, 3400, 90, .45, .3);
    if (flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(200,220,255,${flash * .8})`; ctx.fillRect(0, 0, W, H); ctx.restore(); boltV(ctx, f1 > 0 ? 300 : 760, f1 > 0 ? 3 : 8, flash); }
    // уақыт жылдамдығы белгісі (су көтерілуі)
    const tp = seg(t, .9, 1.2); if (tp > 0) { ctx.save(); ctx.globalAlpha = tp * (1 - seg(t, 3.1, 3.4)); ctx.translate(540, 260); fillRR(ctx, -170, -50, 340, 100, 50, 'rgba(0,0,0,.45)'); txt(ctx, '02:00 → 06:00', 0, 3, 44, '#fff', { w: 800 }); ctx.restore(); }
  } });
  function flash3(t, t0) { const d = t - t0; if (d < 0 || d > .7) return 0; return d < .06 ? 1 : d < .12 ? .3 : d < .2 ? .85 : Math.exp(-(d - .2) * 7); }
  function boltV(ctx, x0, seed, a) { ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.5); ctx.strokeStyle = '#EAF2FF'; ctx.lineWidth = 7; shadow(ctx, 40, '#9fc4ff'); ctx.beginPath(); let x = x0, y = -20; ctx.moveTo(x, y); for (let i = 0; i < 10; i++) { x += (rnd(i, seed) - .5) * 130; y += 90; ctx.lineTo(x, y); } ctx.stroke(); noShadow(ctx); ctx.restore(); }

  /* ========== 1. ТАҢЕРТЕҢ: ЕСІК → ШАЛП! → АУЛА КӨЛ (3.5 – 7.0) ========== */
  V.scenes.push({ s: 3.5, e: 7.0, tin: { type: 'flash', d: .3, col: '#FFF4D6' }, draw(ctx, lt, S) {
    const t = S.t, doorT = w(0, 6, 4.1), splT = w(0, 7, 4.45) + .1, wideT = w(0, 8, 4.9);
    const wy = 1080;
    if (t < splT) {
      // POV: үйдің ішінен есік ашылады
      yardWide(ctx, t, wy, { z: 1.6, x: 60, y: 120, door: 1, nur: false });
      const op = seg(t, doorT - .2, doorT + .35, E.io3);
      ctx.fillStyle = '#1a120d'; ctx.fillRect(0, 0, W, H);
      ctx.save(); const gw = lerp(40, 760, op); ctx.beginPath(); ctx.rect(540 - gw / 2, 220, gw, 1500); ctx.clip(); yardWide(ctx, t, wy, { z: 1.25, x: 220, y: 40, door: 1, nur: false, pov: true }); ctx.restore();
      ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 40; ctx.strokeRect(540 - 400, 200, 800, 1560);
      // есік панелі (перспектива)
      ctx.save(); ctx.fillStyle = '#7A4B2A'; const px = 540 - gw / 2; ctx.beginPath(); ctx.moveTo(px, 220); ctx.lineTo(px - 260 * op, 160); ctx.lineTo(px - 260 * op, 1820); ctx.lineTo(px, 1720); ctx.closePath(); ctx.fill(); ctx.restore();
    } else if (t < wideT + .1) {
      // жақын план: аяқ суға «ШАЛП!»
      const p = t - splT;
      ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#CDEBFF'], [.45, '#9ED2F0'], [1, '#3E86B8']]); ctx.fillRect(0, 0, W, H);
      water(ctx, t, 1120, {});
      const fy = lerp(300, 1150, E.in2(clamp(p / .12)));
      ctx.save(); ctx.translate(560, fy); fillRR(ctx, -60, -700, 120, 700, 40, '#2b3447'); fillRR(ctx, -90, -40, 200, 80, 36, '#1c1f26'); ctx.restore();
      if (p > .12) { const q = p - .12; for (let i = 0; i < 40; i++) { const a = -Math.PI / 2 + (rnd(i, 5) - .5) * 2.6, sp = 500 + rnd(i, 6) * 900; const x = 560 + Math.cos(a) * sp * q, y = 1120 + Math.sin(a) * sp * q + 1600 * q * q; if (y < 1180) circ(ctx, x, y, 6 + rnd(i, 7) * 12, 'rgba(230,246,255,.95)'); }
        for (let k = 0; k < 3; k++) { const r = (q - k * .08) * 900; if (r > 0) { ctx.save(); ctx.globalAlpha = Math.max(0, 1 - r / 700); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(560, 1130, r, r * .18, 0, 0, TAU); ctx.stroke(); ctx.restore(); } } }
      hookTitle(ctx, 'ШАЛП!', 540, 520, 200, p - .1, { tilt: -.1 });
    } else {
      const k = seg(t, wideT, 7.0, E.io2);
      yardWide(ctx, t, wy, { z: lerp(1.4, 1.12, k), x: lerp(-120, 0, k), y: lerp(40, -110, k), door: 1, nur: true, mood: 'shock' });
      if (t > w(0, 12, 6.4) - .1) bigWord(ctx, 'КӨЛІГІМ!', 760, 500, 110, t - w(0, 12, 6.4) + .1, { fill: '#fff', stroke: '#C2322A', rot: .25, tilt: .06 });
    }
  } });
  function yardWide(ctx, t, wy, o) {
    const cam = { x: o.x || 0, y: o.y || 0, z: o.z || 1 };
    camBegin(ctx, cam, .2); yard(ctx, t, {}); camEnd(ctx);
    camBegin(ctx, cam, 1);
    house(ctx, { door: o.door || 0, lit: 0 });
    ctx.save(); ctx.translate(780, YG); ctx.scale(1.1, 1.1); sedan(ctx, { color: '#B9C2D0', hazard: undefined }); ctx.restore();
    if (o.nur) { const r = person(ctx, 365, YG + 30, .95, { ...NUR, mood: o.mood || 'worry', look: o.look || { x: 1, y: .3 }, blink: (t % 2.6) < .1 ? 1 : 0, la: o.la || { a1: -2.4, a2: 1.6 }, ra: o.ra || { a1: 2.4, a2: -1.6 } }); o.hand = r; }
    if (o.extra) o.extra(ctx);
    water(ctx, t, wy, {});
    if (wy < YG) floaters(ctx, t, wy);
    camEnd(ctx);
    return cam;
  }

  /* ========== 2. ШЕЛЕК → МҮМКІН ЕМЕС → ТАСУ (7.0 – 11.8) ========== */
  V.scenes.push({ s: 7.0, e: 11.8, tin: { type: 'whip', d: .3 }, draw(ctx, lt, S) {
    const t = S.t, xT = w(1, 2, 7.95), tasuT = w(1, 5, 9.86);
    const throwP = (lt % 1.0); const throwing = t < 9.3;
    const z = lerp(1.15, 1.25, seg(lt, 0, 4.8, E.io2));
    const handUp = seg(t, tasuT - .5, tasuT - .1, E.io2);
    const cam = yardWide(ctx, t, 1080, { z, x: -140, y: -60, door: 1, nur: true, mood: t > tasuT - .3 ? 'smirk' : (t > xT ? 'angry' : 'worry'), look: t > tasuT - .3 ? { x: 0, y: -.6 } : { x: -1, y: 0 },
      la: throwing ? { a1: lerp(.3, -2.5, Math.sin(throwP * Math.PI)), a2: lerp(.2, -2.9, Math.sin(throwP * Math.PI)) } : { a1: .3, a2: .2 },
      ra: throwing ? { a1: lerp(-.3, 2.5, Math.sin(throwP * Math.PI)), a2: lerp(-.2, 2.9, Math.sin(throwP * Math.PI)) } : { a1: lerp(-.3, .5, handUp), a2: lerp(-.1, Math.PI - .25, handUp) },
      extra: c => { if (throwing) { const bx = 365, by = YG + 30 - 330 * .95 + lerp(220, -60, Math.sin(throwP * Math.PI)); fillRR(c, bx - 40, by - 30, 80, 70, 12, '#2F9BD0'); c.strokeStyle = '#555'; c.lineWidth = 4; c.beginPath(); c.arc(bx, by - 30, 36, Math.PI, 0); c.stroke();
        if (throwP > .45) { const q = throwP - .45; for (let i = 0; i < 16; i++) circ(c, bx - q * 900 - rnd(i, 3) * 80, by - 60 - q * 500 + q * q * 2400 + rnd(i, 4) * 40, 8 + rnd(i, 5) * 8, 'rgba(120,190,240,.9)'); } } } });
    // «МҮМКІН ЕМЕС» — қызыл X
    const xp = t - xT; if (xp > 0 && t < tasuT - .3) { const p = E.outBack(clamp(xp / .25), 3); ctx.save(); ctx.translate(540, 520); ctx.scale(p, p); ctx.rotate(-.08); ctx.strokeStyle = '#E4344A'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-120, -120); ctx.lineTo(120, 120); ctx.moveTo(120, -120); ctx.lineTo(-120, 120); ctx.stroke(); ctx.restore(); bigWord(ctx, 'МҮМКІН ЕМЕС!', 540, 780, 104, xp - .1, { fill: '#fff', stroke: '#E4344A', rot: -.2 }); }
    // телефон жарығы → ортаға ұшады
    if (t > tasuT - .2) { const hp_ = camPoint(cam, 1, 365 + 70, YG + 30 - 300); const mc = seg(t, 10.9, 11.8, E.io3); const g0 = seg(t, tasuT - .2, tasuT + .1);
      lampGlow(ctx, hp_.x, hp_.y, 260 * (1 - mc), 'rgba(255,214,90,.6)', g0);
      phone(ctx, lerp(hp_.x, 540, mc), lerp(hp_.y, 700, mc), lerp(.16, 1.3, mc), lerp(-.25, 0, mc), (g, pw_, ph) => UI.picker(g, pw_, ph, 1.0, { sel: -1, scroll: 0 }), { glow: .3 * g0 });
      if (t > tasuT && mc < .5) bigWord(ctx, 'ТАСУ!', 760, 420, 130, t - tasuT, { fill: C.yellow, rot: .3, tilt: .08 }); }
  } });

  /* ========== 3. ТАСУ: СУ СОРҒЫШ + ҰСЫНЫСТАР (11.8 – 18.0) ========== */
  V.scenes.push({ s: 11.8, e: 18.0, draw(ctx, lt, S) {
    const t = S.t, selT = w(2, 1, 12.36), pressT = w(2, 3, 13.04) + .3, cardsT0 = w(2, 4, 14.5) - .25, pickT = w(2, 8, 16.7) + .1;
    const sw = seg(t, pressT + .15, pressT + .55, E.io3);
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#5BB5F0'], [.5, '#2F7BF6'], [1, '#1F4FBF']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(lt * .2); ctx.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1700); ctx.lineTo(90, -1700); ctx.closePath(); ctx.fill(); } ctx.restore();
    // фондағы тамшылар
    for (let i = 0; i < 26; i++) { const y = ((rnd(i, 2) * H - lt * (80 + rnd(i, 3) * 120)) % H + H) % H, x = rnd(i, 4) * W; ctx.save(); ctx.globalAlpha = .25; ctx.translate(x, y); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(18, 0, 0, 14); ctx.quadraticCurveTo(-18, 0, 0, -24); ctx.fill(); ctx.restore(); }
    const scroll = lerp(0, 560, seg(t, selT - .5, selT, E.io3));
    const fl = Math.sin(lt * 1.5) * 6;
    phone(ctx, 540, 700 + fl, 1.3, 0, (g, pw_, ph) => {
      if (sw < 1) { g.save(); g.translate(-sw * pw_, 0); UI.picker(g, pw_, ph, 1 + lt, { sel: t >= selT ? 7 : -1, selT: selT - 11.8 + 1, scroll, btn: t >= selT ? 'Су сорғыш шақыру' : 'Көлік таңдаңыз', addr: 'Жетісу ш/а, 14-үй', press: seg(t, pressT, pressT + .1) - seg(t, pressT + .1, pressT + .25) }); g.restore(); }
      if (sw > 0) { g.save(); g.translate((1 - sw) * pw_, 0); UI.bids(g, pw_, ph, t - cardsT0, { sel: t > pickT ? 1 : -1, selT: pickT - cardsT0 }); g.restore(); }
    }, { glow: .25 });
    if (t >= selT) { const p = t - selT; if (p < 1.6) { const e = E.outBack(clamp(p / .45), 1.6), out = seg(p, 1.2, 1.6, E.in2); ctx.save(); ctx.translate(540 + lerp(0, 300, e) + out * 600, lerp(900, 300, e)); ctx.rotate(.1); ctx.scale(.55 * e, .55 * e); shadow(ctx, 30, 'rgba(16,24,40,.35)', 20); vacTruck(ctx, {}); noShadow(ctx); ctx.restore(); } }
    const tp = seg(t, pickT - .05, pickT + .4); if (tp > 0 && tp < 1) { ctx.save(); ctx.globalAlpha = 1 - tp; ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540 + (460 - 148 - 230) * 1.3, 700 + (360 + 74 + 122 + 73 - 500) * 1.3, 24 + tp * 140, 0, TAU); ctx.stroke(); ctx.restore(); }
    if (t > pickT) confetti(ctx, t - pickT, 760, 860, 26, { speed: 650, size: 14, life: 1.3 });
  } });

  /* ========== 4. КӨЛІК КЕЛДІ → СУ ЖОҚ (18.0 – 25.6) ========== */
  V.scenes.push({ s: 18.0, e: 25.6, tin: { type: 'wipe', d: .45, col: '#5BB5F0' }, draw(ctx, lt, S) {
    const t = S.t, arrive = seg(lt, 0, 1.6, E.out3), hoseP = seg(lt, 1.7, 2.3, E.io2), suckP = seg(t, 20.3, 21.9, E.io2);
    const wy = lerp(1080, YG + 60, suckP);
    const k = seg(lt, 0, 7.6, E.io2);
    const tx = lerp(-400, 560, arrive), GYs = 1420, sc = .95;
    const cam = { x: lerp(-40, 20, k), y: lerp(-40, -10, k), z: lerp(1.04, 1.1, k) };
    camBegin(ctx, cam, .2); yard(ctx, t, {}); camEnd(ctx);
    camBegin(ctx, cam, 1);
    house(ctx, { door: 1 });
    ctx.save(); ctx.translate(780, YG); ctx.scale(1.1, 1.1); sedan(ctx, { color: '#B9C2D0' }); ctx.restore();
    const happy = suckP > .95;
    person(ctx, 365, YG + 30, .95, { ...NUR, mood: happy ? 'big' : 'smile', look: { x: -.3, y: .4 }, bob: happy ? -Math.abs(Math.sin(lt * 8)) * 18 : 0, la: happy ? { a1: -2.7, a2: -2.9 } : { a1: .3, a2: .2 }, ra: happy ? { a1: 2.7, a2: 2.9 } : { a1: -.3, a2: -.2 } });
    water(ctx, t, wy, {}); if (wy < YG) floaters(ctx, t, wy);
    if (suckP >= 1) { // жылтыраған таза жер
      for (let i = 0; i < 8; i++) { const p = ((lt * 1.3 + i * .37) % 1.6) / 1.6; const x = 120 + rnd(i, 3) * 840, y = YG + 40 + rnd(i, 4) * 60; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); ctx.translate(x, y); ctx.rotate(p * 2); star(ctx, 0, 0, 22, '#fff'); ctx.restore(); }
    }
    // көше + машина
    ctx.fillStyle = '#3A3F4B'; ctx.fillRect(-300, 1300, W + 600, 160); ctx.fillStyle = '#C9CED8'; ctx.fillRect(-300, 1290, W + 600, 14);
    ctx.save(); ctx.translate(tx, GYs); ctx.scale(sc, sc);
    const hoseEnd = { x: lerp(-330, (300 - tx) / sc, hoseP), y: lerp(-100, (wy + 30 - GYs) / sc, hoseP), bend: 160, endRot: 1.3 };
    vacTruck(ctx, { wheelRot: tx / 44, bounce: arrive < 1 ? 2 * Math.abs(Math.sin(lt * 18)) : 0, hose: hoseP > 0 ? hoseEnd : null, suck: suckP > 0 && suckP < 1 ? lt * 3 : 0, beam: 0 });
    ctx.restore();
    camEnd(ctx);
    // ×10 жылдамдық белгісі
    if (suckP > 0 && suckP < 1) { ctx.save(); ctx.translate(880, 320); fillRR(ctx, -110, -50, 220, 100, 50, 'rgba(16,24,40,.75)'); txt(ctx, '⏩ ×10'.replace('⏩ ', ''), 0, 3, 52, '#fff', { w: 900 }); ctx.restore(); }
    if (suckP >= 1) bigWord(ctx, 'ТАП-ТАЗА!', 540, 520, 130, t - 21.9, { fill: '#fff', stroke: '#1F4FBF', rot: -.25, tilt: -.05 });
    if (t > 21.9) confetti(ctx, t - 21.9, 540, 520, 34, { speed: 850, size: 15, life: 1.5 });
    // «Келді!» белгісі
    if (lt > 1.4 && lt < 2.6) bigWord(ctx, 'КЕЛДІ!', 540, 480, 110, lt - 1.4, { fill: C.yellow, rot: .25, tilt: .05 });
  } });

  /* ========== 5. КӨРШІЛЕР: «ҚАЛАЙ?!» → «ТАСУ БАР!» (25.6 – 30.0) ========== */
  V.scenes.push({ s: 25.6, e: 30.0, tin: { type: 'whip', d: .3 }, draw(ctx, lt, S) {
    const t = S.t, qT = w(4, 1, 26.2), tasuT = w(4, 6, 29.24);
    const cam = { x: lerp(120, 0, seg(lt, 0, 4.4, E.io2)), y: 60, z: lerp(1.35, 1.15, seg(lt, 0, 4.4, E.io2)) };
    camBegin(ctx, cam, .2); yard(ctx, t, {}); camEnd(ctx);
    camBegin(ctx, cam, 1);
    house(ctx, { door: 1 });
    // қоршау үстінен көршілер
    const pop1 = seg(lt, .1, .4, E.outBack), pop2 = seg(lt, .3, .6, E.outBack);
    ctx.save(); ctx.beginPath(); ctx.rect(-300, 0, W + 600, 1030); ctx.clip();
    person(ctx, 700, 1030 + 260 * (1 - pop1) + 200, .9, { skin: SKIN[2], hair: 'long', hairCol: '#3a2412', shirt: '#7B3FA0', lashes: true, mood: 'shock', look: { x: -1, y: .3 }, mouth: Math.sin(lt * 10) });
    person(ctx, 880, 1030 + 260 * (1 - pop2) + 200, .95, { skin: SKIN[0], shirt: '#2E8B4F', hairCol: '#5a4030', mood: 'shock', look: { x: -1, y: .3 }, cap: '#1F4FBF' });
    ctx.restore();
    const showP = seg(t, tasuT - .5, tasuT - .1, E.io2);
    const r = person(ctx, 380, YG + 30, .95, { ...NUR, mood: 'big', look: { x: .6, y: -.2 }, la: { a1: .3, a2: .2 }, ra: { a1: lerp(-.3, 2.2, showP), a2: lerp(-.2, 3.0, showP) } });
    camEnd(ctx);
    // «ҚАЛАЙ?!» сөйлеу көпіршігі
    const qp = seg(t, qT - .1, qT + .2, E.outBack) * (1 - seg(t, tasuT - .7, tasuT - .5)); if (qp > 0) { const pp = camPoint(cam, 1, 760, 760); ctx.save(); ctx.translate(pp.x, pp.y); ctx.scale(qp, qp); shadow(ctx, 20, 'rgba(0,0,0,.3)', 8); fillRR(ctx, -170, -80, 340, 140, 50, '#fff'); noShadow(ctx); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-30, 55); ctx.lineTo(10, 120); ctx.lineTo(40, 55); ctx.fill(); txt(ctx, 'ҚАЛАЙ?!', 0, -8, 74, C.ink, { w: 900 }); ctx.restore(); }
    // Тасу экраны бар телефон
    if (showP > 0) { const pp = camPoint(cam, 1, 380 + 60, YG + 30 - 420); ctx.save(); ctx.translate(pp.x, pp.y); ctx.rotate(-.1); ctx.scale(.38 + showP * .2, .38 + showP * .2); phone(ctx, 0, 0, 1, 0, (g, pw_, ph) => { g.fillStyle = brandGrad(g, 0, 0, pw_, ph); g.fillRect(0, 0, pw_, ph); if (IMG.logo) g.drawImage(IMG.logo, pw_ / 2 - 120, ph / 2 - 200, 240, 295); txt(g, 'Tasu', pw_ / 2, ph / 2 + 160, 80, C.ink, { w: 900 }); }, { glow: .6 * showP }); ctx.restore(); }
    bigWord(ctx, 'МӘСЕЛЕ БАР МА?', 540, 240, 100, t - w(4, 3, 27.64), { fill: '#fff', rot: -.2, tilt: -.04 });
    bigWord(ctx, 'ТАСУ БАР!', 540, 400, 150, t - tasuT, { fill: C.yellow, rot: .25, tilt: -.04 });
    if (t > tasuT) confetti(ctx, t - tasuT, 540, 480, 40, { speed: 900, size: 16, life: 1.6 });
  } });

  V.scenes.push({ s: 30.0, e: 35.0, tin: { type: 'wipe', d: .5 }, draw(ctx, lt) { endCard(ctx, lt, { line1: 'Жүктеп ал!', line2: 'Кез келген көлік — бір қосымшада' }); } });

  V.samples = t => 4;
  V.overlay = (ctx, t) => { if (t < 30.2) drawSubtitles(ctx, t, V.vo, { y: 1580, size: 78 }); };
})();

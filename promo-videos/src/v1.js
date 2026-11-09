/* VIDEO 1 — «Кеше түнде қатты жаңбыр жауды…»: түнгі дала, машина тоқтайды, Тасу эвакуатор жібереді */
'use strict';
(function () {
  const V = { duration: 35, scenes: [] };
  VIDEOS['1'] = V;
  const w = (li, wi, fb) => pw('1', li, wi, fb);
  const GY = 1160;

  /* ---- жылдамдық → жол (D) ---- */
  let Dt = null, stopA = 3.9, stopB = 4.9;
  function D(t) {
    if (!Dt) {
      stopA = w(0, 7, 4.5) - .55; stopB = w(0, 7, 4.5) + .4;
      Dt = []; let d = 0; for (let i = 0; i <= 6 * 240; i++) { const tt = i / 240; Dt.push(d); d += vel(tt) / 240; }
    }
    const i = clamp(t * 240, 0, Dt.length - 1); const a = Math.floor(i); return lerp(Dt[a], Dt[Math.min(a + 1, Dt.length - 1)], i - a);
  }
  function vel(t) { if (t < stopA) return 1150; if (t > stopB) return 0; const p = (t - stopA) / (stopB - stopA); return 1150 * (1 - E.out2(p)) * (1 + .35 * Math.sin(p * 40) * (1 - p)); }

  /* ---- дауылды түн фоны (V1-де екі сахнада қолданылады) ---- */
  function stormSky(ctx, t, flash) {
    ctx.fillStyle = lg(ctx, 0, 0, 0, 1150, [[0, '#05070F'], [.6, '#121A36'], [1, '#2A2450']]); ctx.fillRect(-200, -200, W + 400, 1450);
    // алыс қаланың жарығы көкжиекте
    ctx.fillStyle = rg(ctx, 760, 1040, 10, 520, [[0, 'rgba(255,170,90,.32)'], [1, 'rgba(255,170,90,0)']]); ctx.fillRect(-200, 500, W + 400, 700);
    // қара бұлттар
    for (let i = 0; i < 9; i++) { const x = ((rnd(i, 3) * 1600 - t * (14 + rnd(i, 4) * 20)) % 1700 + 1700) % 1700 - 300, y = 120 + rnd(i, 5) * 520; cloud(ctx, x, y, 2.2 + rnd(i, 6) * 1.8, `rgba(${30 + flash * 120},${34 + flash * 120},${60 + flash * 120},.85)`); }
  }
  function bolt(ctx, x0, y0, len, seed, a) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#EAF2FF'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; shadow(ctx, 40, '#9fc4ff');
    ctx.beginPath(); let x = x0, y = y0; ctx.moveTo(x, y); for (let i = 0; i < 12; i++) { x += (rnd(i, seed) - .5) * 120; y += len / 12; ctx.lineTo(x, y); if (i === 5) { ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y); let bx = x, by = y; for (let k = 0; k < 5; k++) { bx += 30 + rnd(k, seed + 9) * 50; by += 40; ctx.lineTo(bx, by); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y); } }
    ctx.stroke(); noShadow(ctx); ctx.restore();
  }
  function flashAt(t, t0) { const d = t - t0; if (d < 0 || d > .7) return 0; return (d < .06 ? 1 : d < .12 ? .35 : d < .2 ? .9 : Math.exp(-(d - .2) * 7)) ; }
  function steppeLayers(ctx, cam, t, d, flash) {
    camBegin(ctx, cam, .08); stormSky(ctx, t, flash); camEnd(ctx);
    camBegin(ctx, cam, .25); hills(ctx, 1040, 120, mix('#101632', '#4a5a8a', flash * .6), 1.3, d * .04); // алыс төбелер
      for (let i = 0; i < 26; i++) { const x = ((520 + i * 31 - d * .04) % 1400 + 1400) % 1400 - 160; circ(ctx, x, 1036 - rnd(i, 2) * 14, 2 + rnd(i, 3) * 2, `rgba(255,200,120,${.4 + .5 * rnd(i, 4)})`); }
    camEnd(ctx);
    camBegin(ctx, cam, .5); hills(ctx, 1085, 60, mix('#0b0f22', '#3a4570', flash * .5), 4.1, d * .18);
      // электр бағаналары
      for (let k = -1; k < 4; k++) { const x = ((k * 520 - d * .45) % 2080 + 2080) % 2080 - 300; ctx.fillStyle = '#05070d'; ctx.fillRect(x, 820, 10, 270); ctx.fillRect(x - 40, 840, 90, 8); }
      ctx.strokeStyle = 'rgba(5,7,13,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-100, 846); ctx.lineTo(W + 100, 846); ctx.stroke();
    camEnd(ctx);
  }
  function wetRoad(ctx, t, d, flash, haz, beam, carX) {
    ctx.fillStyle = mix('#14161d', '#5a6070', flash * .5); ctx.fillRect(-200, 1080, W + 400, 200);
    ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(-200, 1080, W + 400, 8);
    const off = d % 160; ctx.fillStyle = 'rgba(233,227,200,.8)'; for (let x = -160 - off; x < W + 200; x += 160) ctx.fillRect(x, 1200, 84, 9);
    // шағылыс: фаралар мен апат шамы
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (beam > 0) { ctx.globalAlpha = .35 * beam; ctx.fillStyle = lg(ctx, carX + 260, 0, carX + 800, 0, [[0, 'rgba(255,240,190,.9)'], [1, 'rgba(255,240,190,0)']]); ctx.fillRect(carX + 260, 1170, 600, 40); }
    if (haz > 0) { ctx.globalAlpha = .55 * haz; ctx.fillStyle = 'rgba(255,160,20,1)'; [carX - 285, carX + 285].forEach(x => { ctx.fillStyle = lg(ctx, 0, 1165, 0, 1275, [[0, 'rgba(255,160,20,.9)'], [1, 'rgba(255,160,20,0)']]); ctx.fillRect(x - 16, 1165, 32, 110); }); }
    ctx.restore();
    // жиек
    ctx.fillStyle = '#0a0c11'; ctx.fillRect(-200, 1270, W + 400, 800);
  }
  function grassFG(ctx, d, flash) {
    ctx.fillStyle = mix('#06080c', '#232a3a', flash * .4);
    for (let i = 0; i < 40; i++) { const x = ((i * 70 - d * 1.5) % 2800 + 2800) % 2800 - 200, h = 60 + rnd(i, 3) * 110; ctx.beginPath(); ctx.moveTo(x - 18, 1420); ctx.quadraticCurveTo(x - 4, 1420 - h * .6, x + 10 * Math.sin(i), 1420 - h); ctx.quadraticCurveTo(x + 4, 1420 - h * .5, x + 18, 1420); ctx.fill(); }
    ctx.fillRect(-200, 1415, W + 400, 600);
  }

  /* ========== 1. ТҮН (0 – 6.0) ========== */
  V.scenes.push({ s: 0, e: 6.0, draw(ctx, t) {
    const d = D(t); const tStop = stopB;
    const f1 = flashAt(t, 0), f2 = flashAt(t, tStop - .15), flash = Math.max(f1, f2);
    const zoomIn = E.io2(seg(t, tStop - .3, 5.5));
    const cam = { x: lerp(-30, 40, zoomIn) + shake(t - (tStop - .15), 10, 50, 7) + shake(t, 14, 55, 9), y: lerp(0, 40, zoomIn), z: lerp(1.02, 1.3, zoomIn) + .03 * f2, r: -.03 * E.out3(seg(t, tStop - .2, tStop + .4)) };
    steppeLayers(ctx, cam, t, d, flash);
    // найзағай
    camBegin(ctx, cam, .1); bolt(ctx, 300, -40, 900, 3, f1 > .3 ? 1 : f1 * 2); bolt(ctx, 840, -40, 860, 7, f2 > .3 ? 1 : f2 * 2); camEnd(ctx);
    const moving = t < tStop, haz = t > tStop ? ((Math.floor((t - tStop) * 2.6) % 2) === 0 ? 1 : 0) : 0;
    const beam = t < stopA ? 1 : t < tStop ? (Math.sin(t * 60) > .2 ? .6 : .1) : 0;
    camBegin(ctx, cam, 1);
    wetRoad(ctx, t, d, flash, haz, beam, 420);
    // машина
    ctx.save(); ctx.translate(420, GY); ctx.scale(1.4, 1.4);
    const pitch = t > stopA && t < tStop + .6 ? .035 * Math.sin(seg(t, stopA, tStop + .6) * Math.PI) : 0;
    ctx.translate(-120, -36); ctx.rotate(pitch); ctx.translate(120, 36);
    const carO = { color: '#B9C2D0', wheelRot: d / 50, bounce: moving ? 2.5 * Math.abs(Math.sin(d * .03)) : 0, beam, hazard: t > tStop ? t - tStop : undefined, brake: t > stopA && t < tStop + .3 };
    // ылғал жолдағы шағылыс
    ctx.save(); ctx.scale(1, -1); ctx.globalAlpha = .16; sedan(ctx, { ...carO, beam: 0 }); ctx.restore();
    sedan(ctx, carO);
    // жүргізуші силуэті (әйнек артында) және телефон жарығы
    const glow = seg(t, 5.0, 5.25);
    ctx.save(); ctx.beginPath(); ctx.moveTo(4, -146); ctx.lineTo(46, -146); ctx.quadraticCurveTo(62, -146, 72, -130); ctx.lineTo(96, -102); ctx.lineTo(4, -102); ctx.closePath(); ctx.clip();
    const look = t > tStop ? seg(t, tStop + .2, tStop + .5) : 0;
    circ(ctx, 34 - look * 6, -122, 19, 'rgba(14,18,28,.85)'); fillRR(ctx, 12, -106, 46, 20, 8, 'rgba(14,18,28,.85)');
    if (glow > 0) { ctx.fillStyle = `rgba(255,214,90,${.55 * glow})`; ctx.fillRect(0, -150, 100, 50); }
    ctx.restore();
    if (glow > 0) lampGlow(ctx, 52, -112, 120, 'rgba(255,214,90,.7)', glow * (t < 5.45 ? 1 : 0));
    ctx.restore();
    // «ТЫҚ-ТЫҚ» — қозғалтқыш тұншығады
    ['ТЫҚ!', 'ТЫҚ…', 'ТЫҚ'].forEach((s, i) => { const t0 = stopA + .05 + i * .28; const p = t - t0; if (p > 0 && p < .9) withAlpha(ctx, 1 - clamp((p - .5) / .4), () => bigWord(ctx, s, 700 + i * 50, 930 - i * 70, 64 - i * 8, p, { fill: '#FF6B6B', rot: .3, tilt: -.12 + i * .1 })); });
    camEnd(ctx);
    // жаңбыр (алдыңғы, артқы қабаттар)
    rain(ctx, t, 140, 2300, 46, .28 + flash * .3, .22);
    camBegin(ctx, cam, 1.6); grassFG(ctx, d, flash); camEnd(ctx);
    rain(ctx, t + 3.1, 60, 3200, 80, .45, .22);
    // жарқыл
    if (flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(200,220,255,${flash * .75})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    // «check engine» белгісі тоқтағанда
    const ce = seg(t, stopA + .1, stopA + .3); if (ce > 0 && t < 5.4) { const on = Math.sin(t * 14) > -.2; ctx.save(); ctx.translate(540, 420); ctx.scale(E.outBack(ce, 3), E.outBack(ce, 3)); if (on) { lampGlow(ctx, 0, 0, 210, 'rgba(255,140,20,.8)'); } fillRR(ctx, -120, -70, 240, 140, 36, 'rgba(10,12,18,.75)'); engineIcon(ctx, 0, 0, 1.3, on ? '#FF9E1B' : '#5a3a10'); ctx.restore(); }
    // телефон «ұшып» келеді → келесі сахнамен тікелей жалғасады (match cut)
    const mc = seg(t, 5.4, 6.0, E.io3);
    if (mc > 0) {
      const p0 = camPoint(cam, 1, 420 + 52 * 1.4, GY - 112 * 1.4);
      ctx.save(); ctx.globalAlpha = clamp(mc * 4); phone(ctx, lerp(p0.x, 540, mc), lerp(p0.y, 700, mc), lerp(.05, 1.3, mc), lerp(-.2, 0, mc), (g, pw_, ph) => UI.picker(g, pw_, ph, 1.0, { sel: -1 }), { glow: .35 * mc }); ctx.restore();
    }
  } });
  function engineIcon(ctx, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-50, -14); ctx.lineTo(-30, -14); ctx.lineTo(-30, -26); ctx.lineTo(10, -26); ctx.lineTo(18, -14); ctx.lineTo(40, -14); ctx.lineTo(40, -26); ctx.lineTo(54, -26); ctx.lineTo(54, 26); ctx.lineTo(40, 26); ctx.lineTo(40, 14); ctx.lineTo(24, 30); ctx.lineTo(-30, 30); ctx.lineTo(-30, 14); ctx.lineTo(-50, 14); ctx.closePath(); ctx.stroke();
    ctx.fillRect(-62, -8, 12, 16); txt(ctx, '!', 6, 3, 44, col, { w: 900 }); ctx.restore();
  }

  /* ========== 2. ТАСУ ЭКРАНЫ: көлік таңдау (6.0 – 11.5) ========== */
  const TILE_LABEL = ['Такси шақыру', 'Жеткізу тапсырысы', 'Газель шақыру', 'Эвакуатор шақыру', 'Кран шақыру'];
  V.scenes.push({ s: 6.0, e: 11.5, draw(ctx, lt, S) {
    const t = S.t;
    const keys = [[w(1, 2, 7.5), 2, 0], [w(1, 5, 9.2), 0, 0], [w(1, 7, 9.8), 3, 120], [w(1, 9, 10.6), 4, 250], [w(1, 11, 11.0) - .02, 3, 120]];
    let sel = -1, selT = 0, scroll = 0; keys.forEach(([kt, s, sc], i) => { if (t >= kt) { sel = s; selT = kt - 6; } });
    // scroll — тегіс
    for (let i = 0; i < keys.length; i++) { const p = seg(t, keys[i][0] - .1, keys[i][0] + .25, E.io3); const prev = i ? keys[i - 1][2] : 0; if (t >= keys[i][0] - .1) scroll = lerp(prev, keys[i][2], p); }
    // фон: түн → сары жарылыс
    const burst = seg(lt, .08, .55, E.out3);
    ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.arc(540, 700, 2400 * burst, 0, TAU); ctx.clip();
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#FFE066'], [.5, '#FFC61A'], [1, '#FF9E1B']]); ctx.fillRect(0, 0, W, H);
    // айналмалы сәулелер
    ctx.save(); ctx.translate(540, 700); ctx.rotate(lt * .25); ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1700); ctx.lineTo(90, -1700); ctx.closePath(); ctx.fill(); } ctx.restore();
    // фондағы үлкен сөздер (тереңдік, бұлыңғыр)
    const words = [['TASU', keys[0][0]], ['ТАКСИ', keys[1][0]], ['ЭВАКУАТОР', keys[2][0]], ['КРАН', keys[3][0]]];
    let cur = null; words.forEach(([s, kt]) => { if (t >= kt) cur = [s, kt]; });
    if (cur) blurred(ctx, 3, g => { g.save(); g.translate(540, 1500); g.rotate(-.08); const p = E.outBack(clamp((t - cur[1]) / .3), 2); g.scale(p, p); txt(g, cur[0], 0, 0, cur[0].length > 6 ? 170 : 240, 'rgba(16,24,40,.22)', { w: 900 }); g.restore(); });
    ctx.restore();
    // телефон
    const fl = Math.sin(lt * 1.6) * 8, ry = Math.sin(lt * .9) * .04;
    phone(ctx, 540, 700 + fl, 1.3, ry * .5, (g, pw_, ph) => UI.picker(g, pw_, ph, 1.0 + lt, { sel, selT: selT + 1.0, scroll, btn: sel >= 0 ? TILE_LABEL[sel] : 'Көлік таңдаңыз', press: seg(t, 11.15, 11.25) - seg(t, 11.25, 11.4), addr: 'Алматы–Қапшағай тас жолы' }), { glow: .25 });
    // экраннан «секіріп» шығатын көліктер
    const pops = [['gazelle', keys[0][0], 1], ['taxi', keys[1][0], -1], ['tow', keys[2][0], 1], ['crane', keys[3][0], -1]];
    pops.forEach(([ty, kt, side], i) => { const p = t - kt; if (p < 0 || p > 1.6) return; const e = E.outBack(clamp(p / .45), 1.6), out = seg(p, 1.2, 1.6, E.in2);
      ctx.save(); ctx.translate(540 + side * lerp(80, 330, e) + side * out * 500, lerp(900, 330 + i % 2 * 60, e)); ctx.rotate(side * (.15 - e * .1)); ctx.scale(.55 * e, .55 * e); shadow(ctx, 30, 'rgba(16,24,40,.35)', 20); vehicleIcon(ctx, ty, 1, { t, rot: t * 8 }); noShadow(ctx); ctx.restore(); });
    // басу толқыны
    const tp = seg(t, 11.15, 11.5); if (tp > 0 && tp < 1) { ctx.save(); ctx.globalAlpha = 1 - tp; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 700 + fl + (424 - 500) * 1.3, 30 + tp * 160, 0, TAU); ctx.stroke(); ctx.restore(); }
  } });

  /* ========== 3. БАҒА + ҰСЫНЫСТАР (11.5 – 17.5) ========== */
  V.scenes.push({ s: 11.5, e: 17.5, tin: { type: 'whip', d: .32 }, draw(ctx, lt, S) {
    const t = S.t;
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#243449'], [.5, '#162031'], [1, '#101828']]); ctx.fillRect(0, 0, W, H);
    // фондағы жылжымалы тор және жарқыраған маршрут
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 2; const gy = (lt * 40) % 90; for (let y = -90 + gy; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 540, 760, 50, 800, [[0, 'rgba(255,198,26,.22)'], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
    const ent = seg(lt, 0, .4, E.out3);
    const selT = w(2, 7, 15.7) + .55; // «жібереді» сөзінен кейін таңдайды
    const cardsT0 = w(2, 3, 13.9) - .15;
    phone(ctx, 540, 720 + Math.sin(lt * 1.5) * 6, 1.3, lerp(.08, -.02, ent) + Math.sin(lt) * .01, (g, pw_, ph) => UI.bids(g, pw_, ph, t - cardsT0, { sel: t > selT ? 0 : -1, selT: selT - cardsT0 }), { glow: .2 });
    // баға степпері — «Бағаны өзің қоясың»
    const st = seg(t, w(2, 0, 11.9) - .1, w(2, 0, 11.9) + .25, E.outBack), out = seg(t, cardsT0 - .1, cardsT0 + .3, E.in3);
    if (st > 0 && out < 1) {
      const val = Math.round(lerp(5000, 8000, seg(t, 12.2, 13.3, E.io2)) / 500) * 500;
      ctx.save(); ctx.translate(540, lerp(620, -300, out)); ctx.scale(st, st); ctx.rotate(-.04);
      shadow(ctx, 50, 'rgba(0,0,0,.45)', 24); fillRR(ctx, -400, -150, 800, 300, 40, '#fff'); noShadow(ctx);
      txt(ctx, 'Сіздің бағаңыз', 0, -86, 40, D.sec, { w: 700 });
      txt(ctx, val.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸', 0, 10, 116, C.ink, { w: 900 });
      [-1, 1].forEach(sg => { const pr = sg > 0 && (Math.floor(t * 4) % 2 === 0) && t < 13.3 ? .9 : 1; ctx.save(); ctx.translate(sg * 320, 10); ctx.scale(pr, pr); circ(ctx, 0, 0, 52, sg > 0 ? C.yellow : D.alt); txt(ctx, sg > 0 ? '+' : '−', 0, 4, 64, C.ink, { w: 900 }); ctx.restore(); });
      txt(ctx, 'Ең төменгі баға қашықтыққа байланысты', 0, 100, 26, D.ter, { w: 600 });
      ctx.restore();
    }
    // орындаушылар экранға «ұшып» кіреді
    [['Е', '#2F6FD0', -1, 0], ['М', '#E85D4E', 1, .22], ['Д', '#2E8B4F', -1, .44]].forEach(([l, c, sd, dl], i) => { const p = t - cardsT0 - dl; if (p < 0 || p > .7) return; const e = E.in2(clamp(p / .55)); const x = lerp(540 + sd * 620, 540, e), y = lerp(260 + i * 260, 900 + i * 160, e); ctx.save(); ctx.globalAlpha = 1 - seg(p, .45, .6); ctx.translate(x, y); ctx.scale(1 - e * .5, 1 - e * .5); shadow(ctx, 20, 'rgba(0,0,0,.4)', 8); circ(ctx, 0, 0, 70, c); noShadow(ctx); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke(); txt(ctx, l, 0, 4, 70, '#fff', { w: 900 }); ctx.restore(); });
    // таңдау: түрту
    const tp = seg(t, selT - .05, selT + .4); if (tp > 0 && tp < 1) { ctx.save(); ctx.globalAlpha = 1 - tp; ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540 + (460 - 148 - 230) * 1.3, 720 + (360 + 74 + 73 - 500) * 1.3, 24 + tp * 140, 0, TAU); ctx.stroke(); ctx.restore(); }
    if (t > selT) confetti(ctx, t - selT, 760, 760, 26, { speed: 650, size: 14, life: 1.3 });
  } });

  /* ========== 4. БАҚЫЛАУ: карта + чат (17.5 – 21.5) ========== */
  V.scenes.push({ s: 17.5, e: 22.0, tin: { type: 'flash', d: .26 }, draw(ctx, lt, S) {
    const t = S.t, p = seg(lt, 0, 4.6) * .74 + .1;
    const v = routePoint(p);
    // фон: үлкен карта (қараңғыланған) — телефондағымен бірге жылжиды
    ctx.save(); UI.map(ctx, W, H, { cx: v.x * .6, cy: v.y * .6, zoom: 1.5 + lt * .04, oy: H * .45, route: 1, pins: 1, t, vehicles: [{ x: v.x, y: v.y, type: 'tow', s: 1.3, ang: v.ang }] }); ctx.restore();
    ctx.fillStyle = 'rgba(16,24,40,.55)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const pt = Math.sin(lt * 6) * .5 + .5; ctx.fillStyle = rg(ctx, 540, 700, 20, 700, [[0, `rgba(255,198,26,${.1 + pt * .06})`], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
    const chatT = w(3, 6, 21.3) - 17.5 - .15;
    phone(ctx, 540, 720, lerp(1.22, 1.32, seg(lt, 0, 4, E.io2)), Math.sin(lt * 1.2) * .015, (g, pw_, ph) => UI.track(g, pw_, ph, lt + .3, { progress: p, etaFrom: 7, chat: chatT, type: 'tow' }), { glow: .2 });
    // ETA сағаты экраннан шығып тұрады
    const ep = seg(lt, .3, .7, E.outBack); if (ep > 0) { ctx.save(); ctx.translate(880, 330); ctx.rotate(.12); ctx.scale(ep, ep); shadow(ctx, 30, 'rgba(0,0,0,.4)', 14); fillRR(ctx, -130, -70, 260, 140, 36, heroGrad(ctx, -130, -70, 260, 140)); noShadow(ctx); const eta = Math.max(1, Math.round(lerp(7, 3, seg(lt, .5, 4)))); txt(ctx, eta + ' мин', 0, 6, 64, C.yellow, { w: 900 }); ctx.restore(); }
  } });

  /* ========== 5. ЭВАКУАТОР ЖОЛДА (21.5 – 23.0) ========== */
  V.scenes.push({ s: 22.0, e: 23.3, tin: { type: 'whip', d: .3 }, draw(ctx, lt, S) {
    const d = lt * 1300, cam = { x: Math.sin(lt * 2) * 20, y: 0, z: lerp(1.0, 1.12, lt / 1.5), r: .02 * Math.sin(lt * 3) };
    steppeLayers(ctx, cam, S.t, d + 4000, 0);
    camBegin(ctx, cam, 1); wetRoad(ctx, S.t, d, 0, 0, 1, 520);
    // маяк жарығы ортаға шашырайды
    const on = Math.sin(lt * 14) > 0; if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,150,20,.10)'; ctx.fillRect(-200, 0, W + 400, 1300); ctx.restore(); }
    ctx.save(); ctx.translate(520, GY); ctx.scale(1.3, 1.3); towTruck(ctx, { wheelRot: d / 57, beacon: lt, beam: 1, bounce: 2 * Math.abs(Math.sin(d * .02)) }); ctx.restore();
    camEnd(ctx);
    rain(ctx, S.t, 90, 2300, 46, .22, .5);
    camBegin(ctx, cam, 1.6); grassFG(ctx, d, 0); camEnd(ctx);
    // жылдамдық сызықтары
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { const y = 300 + rnd(i, 4) * 1000, x = ((rnd(i, 5) * W - lt * 3000) % (W + 400) + W + 400) % (W + 400) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore();
    bigWord(ctx, 'КЕЛЕ ЖАТЫР!', 540, 470, 110, lt - .15, { fill: C.yellow, rot: -.25, tilt: -.06 });
  } });

  /* ========== 6. ТИЕУ + БАҒАЛАУ (23.0 – 27.0) ========== */
  V.scenes.push({ s: 23.3, e: 27.0, tin: { type: 'flash', d: .22, col: '#FFB020' }, draw(ctx, lt, S) {
    const t = S.t;
    const revT = w(4, 2, 25.0) - .3, starT = w(4, 3, 25.6);
    const blurAmt = 16 * seg(t, revT, revT + .4, E.io2);
    const cam = { x: lerp(10, 40, seg(lt, 0, 3.7, E.io2)), y: lerp(40, 10, seg(lt, 0, 3.7, E.io2)), z: lerp(.86, .98, seg(lt, 0, 3.7, E.io2)), r: 0 };
    const tilt = seg(lt, .0, .35, E.io2) * (1 - seg(lt, 1.7, 2.0, E.io2));
    const climb = seg(lt, .55, 1.75, E.io2), roll = seg(lt, .3, .55, E.io2);
    blurred(ctx, blurAmt, g => {
      steppeLayers(g, cam, t, 6000, 0);
      camBegin(g, cam, 1); wetRoad(g, t, 0, 0, 1, 0, 230);
      // машина жерде (тиелгенге дейін)
      const carDraw = c => sedan(c, { color: '#B9C2D0', hazard: t, wheelRot: 0 });
      if (climb <= 0) { g.save(); g.translate(lerp(170, 259, roll), GY); carDraw(g); g.restore(); }
      g.save(); g.translate(820, GY); towTruck(g, { tilt, beacon: t, load: climb > 0 ? (c => { c.save(); c.rotate(0); sedan(c, { color: '#B9C2D0', wheelRot: climb * 8 }); c.restore(); }) : null, loadX: -391 * (1 - climb) });
      g.restore();
      // трос
      g.strokeStyle = '#222'; g.lineWidth = 3;
      if (climb > 0 || roll > 0) { const bp = (lx, ly) => { const th = -tilt * .21, c = Math.cos(th), s = Math.sin(th); return { x: 820 + 40 + lx * c - ly * s, y: GY - 92 + lx * s + ly * c }; }; const a = bp(30, -22); const carFront = climb > 0 ? bp(-170 - 391 * (1 - climb) + 200, -8 - 50) : { x: lerp(170, 259, roll) + 205, y: GY - 50 }; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(carFront.x, carFront.y); g.stroke(); }
      // Серік қуанады
      const joy = seg(lt, 1.85, 2.1); person(g, 120, GY + 150, 1.05, { skin: SKIN[1], shirt: '#2A3B5C', pants: '#1c2333', mood: joy > 0 ? 'big' : 'smirk', bob: joy > 0 ? -Math.abs(Math.sin(lt * 9)) * 26 : 0, la: joy > 0 ? { a1: -2.7, a2: -2.9 } : { a1: .3, a2: .1 }, ra: joy > 0 ? { a1: 2.7, a2: 2.9 } : { a1: -.3, a2: -.1 } });
      camEnd(g);
      rain(g, t, 40, 2300, 40, .14, .2); // жаңбыр басылып келеді
    });
    if (blurAmt > .5) { ctx.fillStyle = `rgba(16,24,40,${.35 * blurAmt / 16})`; ctx.fillRect(0, 0, W, H); }
    // бағалау экраны
    const rp = seg(t, revT, revT + .45, E.outBack);
    if (t > revT) phone(ctx, 540, lerp(2800, 760, rp), 1.25, lerp(.15, -.02, rp), (g, pw_, ph) => UI.review(g, pw_, ph, (t - starT) + .55, { title: 'Көлігіңіз жолда', sub: 'Ержанды бағалаңыз', press: seg(t, 26.5, 26.6) - seg(t, 26.6, 26.75) }), { glow: .2 });
    if (t > starT + .55) confetti(ctx, t - starT - .55, 540, 640, 40, { speed: 900, size: 16, life: 1.5 });
  } });

  /* ========== 7. ТАҢ (27.0 – 30.0) ========== */
  V.scenes.push({ s: 27.0, e: 30.0, tin: { type: 'wipe', d: .45, logo: false }, draw(ctx, lt, S) {
    const t = S.t, d = lt * 700;
    const cam = { x: 0, y: lerp(0, -60, lt / 3), z: lerp(1.0, 1.06, lt / 3), r: 0 };
    camBegin(ctx, cam, .08);
    ctx.fillStyle = lg(ctx, 0, 0, 0, 1150, [[0, '#2B3A7A'], [.45, '#C46BA0'], [.75, '#FF9E5E'], [1, '#FFD27A']]); ctx.fillRect(-200, -200, W + 400, 1450);
    const sunY = lerp(1150, 960, E.out2(lt / 3)); ctx.fillStyle = rg(ctx, 760, sunY, 40, 520, [[0, 'rgba(255,240,180,1)'], [.2, 'rgba(255,214,120,.8)'], [1, 'rgba(255,170,90,0)']]); ctx.fillRect(-200, 300, W + 400, 1000); circ(ctx, 760, sunY, 90, '#FFF3C4');
    for (let i = 0; i < 6; i++) cloud(ctx, ((rnd(i, 3) * 1400 - lt * 20) % 1500) - 200, 200 + rnd(i, 5) * 420, 1.4 + rnd(i, 6), 'rgba(255,220,230,.55)');
    camEnd(ctx);
    camBegin(ctx, cam, .3); hills(ctx, 1050, 120, '#6B4A7A', 1.3, d * .05); camEnd(ctx);
    camBegin(ctx, cam, .55); hills(ctx, 1090, 60, '#3D2E55', 4.1, d * .2); camEnd(ctx);
    camBegin(ctx, cam, 1);
    ctx.fillStyle = '#2a2632'; ctx.fillRect(-200, 1080, W + 400, 200); const off = d % 160; ctx.fillStyle = 'rgba(255,230,200,.8)'; for (let x = -160 - off; x < W + 200; x += 160) ctx.fillRect(x, 1200, 84, 9);
    ctx.fillStyle = '#1b1820'; ctx.fillRect(-200, 1270, W + 400, 800);
    const tx = lerp(430, 640, E.io2(lt / 3));
    ctx.save(); ctx.translate(tx, GY); ctx.scale(1.25, 1.25); towTruck(ctx, { wheelRot: d / 57, beacon: lt, bounce: 1.5 * Math.abs(Math.sin(d * .02)), load: c => sedan(c, { color: '#B9C2D0' }) }); ctx.restore();
    camEnd(ctx);
    // жарық шағылысы
    lampGlow(ctx, 760, 980, 600, 'rgba(255,200,120,.25)');
    // слоган сөзбе-сөз
    const ws = [['ТАСУ', w(4, 4, 27.4), C.yellow], ['МӘСЕЛЕ ЕМЕС —', w(4, 5, 27.9), '#fff'], ['ШЕШІМ!', w(4, 7, 28.9), C.yellow]];
    ws.forEach(([s, wt, col], i) => bigWord(ctx, s, 540, 330 + i * 150, i === 2 ? 150 : 104, t - wt, { fill: col, rot: i % 2 ? .2 : -.2, tilt: -.04 }));
    if (t > w(4, 7, 28.9)) confetti(ctx, t - w(4, 7, 28.9), 540, 640, 36, { speed: 800, size: 15, life: 1.4 });
  } });

  /* ========== 8. СОҢҒЫ КАДР (30 – 35) ========== */
  V.scenes.push({ s: 30.0, e: 35.0, tin: { type: 'wipe', d: .5 }, draw(ctx, lt) { endCard(ctx, lt, { line1: 'Жүктеп ал!', line2: 'Такси · Эвакуатор · Жүк · Спецтехника' }); } });

  V.samples = t => 4;
  V.overlay = (ctx, t) => { if (t < 30.2) drawSubtitles(ctx, t, V.vo, { y: t < 6 || (t > 22 && t < 23.3) || t > 27 ? 1520 : 1560, size: 78 }); };
})();

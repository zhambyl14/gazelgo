/* VIDEO 2 — Мадинаның оқиғасы: Тасуға тіркеледі, «Ұмай такси» жүргізушісі болады, алғашқы тапсырыс, табыс */
'use strict';
(function () {
  const V = { duration: 35, scenes: [] };
  VIDEOS['2'] = V;
  const w = (li, wi, fb) => pw('2', li, wi, fb);
  const GY = 1160;
  const MADINA = { skin: SKIN[0], hair: 'long', hairCol: '#2a1810', shirt: C.umay, pants: '#2b3447', lashes: true, blush: true };

  // күндізгі қала (параллакс)
  function cityDay(ctx, cam, t, d, pal = {}) {
    camBegin(ctx, cam, .06);
    ctx.fillStyle = lg(ctx, 0, 0, 0, 1150, pal.sky || [[0, '#5BB5F0'], [.7, '#A9DBFF'], [1, '#FFF1C9']]); ctx.fillRect(-300, -300, W + 600, 1500);
    if (pal.sun !== false) { const sx = pal.sunX ?? 820, sy = pal.sunY ?? 330; ctx.fillStyle = rg(ctx, sx, sy, 20, 420, [[0, 'rgba(255,250,220,1)'], [.25, 'rgba(255,230,150,.6)'], [1, 'rgba(255,230,150,0)']]); ctx.fillRect(sx - 420, sy - 420, 840, 840); circ(ctx, sx, sy, 70, '#FFF8DC'); }
    for (let i = 0; i < 6; i++) cloud(ctx, ((rnd(i, 3) * 1500 - t * 18 - d * .02) % 1600 + 1600) % 1600 - 300, 160 + rnd(i, 5) * 380, 1.2 + rnd(i, 6) * 1.2, pal.cloud || 'rgba(255,255,255,.85)');
    camEnd(ctx);
    camBegin(ctx, cam, .25); skyline(ctx, 1060, 11, 160, 420, pal.far || '#9EC3E6', 0, d * .08); camEnd(ctx);
    camBegin(ctx, cam, .5); skyline(ctx, 1085, 23, 120, 340, pal.near || '#6E8FB8', pal.win ?? 0, d * .25, '255,240,190'); camEnd(ctx);
    camBegin(ctx, cam, .8);
    // ағаштар
    for (let k = -1; k < 8; k++) { const x = ((k * 230 - d * .6) % 2070 + 2070) % 2070 - 200; fillRR(ctx, x - 8, 980, 16, 110, 6, '#6b4a2b'); circ(ctx, x, 960, 62, pal.tree || '#3FA65A'); circ(ctx, x - 34, 990, 44, pal.tree2 || '#2E8B4F'); circ(ctx, x + 36, 992, 46, pal.tree2 || '#2E8B4F'); }
    camEnd(ctx);
    camBegin(ctx, cam, 1);
    ctx.fillStyle = '#C9CED8'; ctx.fillRect(-300, 1060, W + 600, 30); // тротуар
    ctx.fillStyle = pal.road || '#3A3F4B'; ctx.fillRect(-300, 1090, W + 600, 190);
    const off = d % 160; ctx.fillStyle = '#F4F1E4'; for (let x = -160 - off; x < W + 300; x += 160) ctx.fillRect(x, 1196, 84, 9);
    ctx.fillStyle = pal.ground || '#2B303B'; ctx.fillRect(-300, 1280, W + 600, 900);
    camEnd(ctx);
  }
  function roomBG(ctx, t) {
    ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#2B2240'], [1, '#4A2F48']]); ctx.fillRect(0, 0, W, H);
    // терезе: кешкі қала
    ctx.save(); fillRR(ctx, 90, 260, 520, 640, 24, '#1A1F3A'); rr(ctx, 90, 260, 520, 640, 24); ctx.clip();
    ctx.fillStyle = lg(ctx, 0, 260, 0, 900, [[0, '#3B3F8C'], [1, '#E78A6B']]); ctx.fillRect(90, 260, 520, 640);
    skyline(ctx, 900, 5, 80, 300, '#1E1E3F', .9, 300 + t * 6); ctx.restore();
    ctx.strokeStyle = '#5A3E55'; ctx.lineWidth = 18; rr(ctx, 90, 260, 520, 640, 24); ctx.stroke(); ctx.beginPath(); ctx.moveTo(350, 260); ctx.lineTo(350, 900); ctx.stroke();
    // шам
    lampGlow(ctx, 860, 520, 420, 'rgba(255,200,120,.35)'); fillRR(ctx, 800, 460, 120, 90, 20, '#F6C35B'); fillRR(ctx, 852, 550, 16, 380, 6, '#3a2a35');
    ctx.fillStyle = '#3A2737'; ctx.fillRect(0, 1250, W, 700);
  }

  /* ========== 0. ХУК: «ЖАҢА ТАПСЫРЫС!» (0 – 2.0) ========== */
  V.scenes.push({ s: 0, e: 2.0, draw(ctx, t) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, W, H);
    const vib = t < 1.0 ? Math.sin(t * 90) * 10 * (1 - t) : 0;
    const zoom = lerp(.8, 1.35, E.in3(seg(t, 1.0, 2.0)));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const pul = .5 + .5 * Math.sin(t * 12); ctx.fillStyle = rg(ctx, 540, 900, 50, 900, [[0, `rgba(255,198,26,${.35 + .2 * pul})`], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
    // сәулелер
    ctx.save(); ctx.translate(540, 900); ctx.rotate(t * .6); ctx.fillStyle = 'rgba(255,198,26,.10)'; for (let i = 0; i < 18; i++) { ctx.rotate(TAU / 18); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1600); ctx.lineTo(70, -1600); ctx.closePath(); ctx.fill(); } ctx.restore();
    phone(ctx, 540 + vib, 900, zoom * 1.05, Math.sin(t * 70) * .02 * (t < 1 ? 1 : 0), (g, pw_, ph) => { UI.execFeed(g, pw_, ph, 3, { items: [['Абай даңғылы → Достық', '6 км', '2 500 ₸']], t0: -5 }); UI.newOrder(g, pw_, ph, t * 1.2, {}); }, { glow: .5 });
    coinBurst(ctx, t - .25, 540, 700, 18);
    hookTitle(ctx, 'ЖАҢА\nТАПСЫРЫС!', 540, 300, 128, t - .1, { tilt: -.06, pulse: true });
  } });

  /* ========== 1. ТІРКЕЛУ, ҚҰЖАТ (2.0 – 6.0) ========== */
  V.scenes.push({ s: 2.0, e: 6.0, tin: { type: 'zoom', d: .3 }, draw(ctx, lt, S) {
    const t = S.t; roomBG(ctx, lt);
    const cam = { z: lerp(1.0, 1.08, lt / 4) };
    // «БІР АЙ БҰРЫН»
    const fl = seg(lt, 0, .25, E.outBack) * (1 - seg(lt, 1.4, 1.7));
    if (fl > 0) { ctx.save(); ctx.globalAlpha = clamp(fl); ctx.translate(540, 170); ctx.scale(fl, fl); fillRR(ctx, -230, -46, 460, 92, 46, 'rgba(255,255,255,.12)'); txt(ctx, 'БІР АЙ БҰРЫН…', 0, 2, 46, '#fff', { w: 900 }); ctx.restore(); }
    camBegin(ctx, cam, 1);
    const up = seg(lt, .2, .6, E.io2);
    const r = person(ctx, 330, 1560, 2.0, { ...MADINA, mood: lt > 3.2 ? 'big' : 'smile', look: { x: .7, y: -.4 }, blink: (lt % 2.7) < .1 ? 1 : 0, la: { a1: .25, a2: .1 }, ra: { a1: lerp(-.25, .7, up), a2: lerp(-.1, 2.6, up) } });
    camEnd(ctx);
    phone(ctx, 740, 760 + Math.sin(lt * 1.5) * 8, .92, .06, (g, pw_, ph) => UI.docs(g, pw_, ph, lt * .95), { glow: .25 });
    // құжаттар телефонға ұшады
    ['ID', 'ТЕХ', 'ФОТО'].forEach((s, i) => { const p = seg(lt, .4 + i * .55, .9 + i * .55, E.io2); if (p <= 0 || p >= 1) return; const x = lerp(430, 700, p), y = lerp(1100, 560 + i * 160, p) - Math.sin(p * Math.PI) * 220; ctx.save(); ctx.translate(x, y); ctx.rotate((1 - p) * -.6); ctx.scale(1 - p * .5, 1 - p * .5); shadow(ctx, 20, 'rgba(0,0,0,.4)', 10); fillRR(ctx, -80, -54, 160, 108, 16, '#fff'); noShadow(ctx); fillRR(ctx, -64, -36, 50, 60, 8, ['#8fb6d9', '#d9c28f', '#9fd0a8'][i]); txt(ctx, s, 30, -6, 28, C.ink, { w: 900 }); ctx.restore(); });
  } });

  /* ========== 2. РАСТАЛДЫ → ҰМАЙ ТАКСИ (6.0 – 11.6) ========== */
  V.scenes.push({ s: 6.0, e: 11.6, tin: { type: 'flash', d: .24 }, draw(ctx, lt, S) {
    const t = S.t, d = lt * 360;
    const cam = { x: lerp(-60, 60, seg(lt, 0, 5.6, E.io2)), y: 0, z: lerp(1.25, 1.05, seg(lt, 0, 5.6, E.io2)), r: lerp(-.02, .01, seg(lt, 0, 5.6, E.io2)) };
    cityDay(ctx, cam, t, d, { sky: [[0, '#FF9CC8'], [.6, '#FFD1E3'], [1, '#FFF1C9']], far: '#E7A9C6', near: '#C27AA0', tree: '#58B26E', tree2: '#3E9A57' });
    camBegin(ctx, cam, 1);
    const carX = lerp(-300, 540, seg(lt, .9, 2.4, E.out3));
    ctx.save(); ctx.translate(carX, GY); ctx.scale(1.45, 1.45); sedan(ctx, { color: '#F472B6', sign: 'umay', wheelRot: d / 50 + carX / 50, bounce: lt < 2.4 ? 2 * Math.abs(Math.sin(lt * 20)) : 0 });
    // Мадина руль артында
    ctx.save(); ctx.beginPath(); ctx.moveTo(4, -146); ctx.lineTo(46, -146); ctx.quadraticCurveTo(62, -146, 72, -130); ctx.lineTo(96, -102); ctx.lineTo(4, -102); ctx.closePath(); ctx.clip();
    circ(ctx, 40, -120, 18, MADINA.skin); ctx.fillStyle = MADINA.hairCol; ctx.beginPath(); ctx.arc(40, -126, 20, Math.PI, 0); ctx.fill(); ctx.fillRect(20, -126, 8, 26); circ(ctx, 47, -121, 2.5, '#1b1410'); ctx.restore();
    ctx.restore();
    // жолаушылар (ана мен бала) қол бұлғайды
    const wv = Math.sin(lt * 8) * .35;
    person(ctx, 900, GY - 70, .82, { skin: SKIN[2], hair: 'long', hairCol: '#20140d', shirt: '#7B3FA0', pants: '#2b3447', mood: 'smile', lashes: true, ra: { a1: 2.6 + wv, a2: 3.0 + wv } });
    person(ctx, 990, GY - 70, .55, { skin: SKIN[1], shirt: C.yellow, pants: '#2F6FD0', mood: 'big', la: { a1: -2.6 - wv, a2: -3 - wv } });
    camEnd(ctx);
    // «РАСТАЛДЫ» мөрі
    const st = t - w(1, 0, 6.2); if (st > -0.1 && st < 1.6) { const p = E.outBack(clamp(st / .22), 3), out = seg(st, 1.2, 1.6); ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(540, 560); ctx.rotate(-.14); ctx.scale(lerp(2.4, 1, p), lerp(2.4, 1, p)); ctx.lineWidth = 16; ctx.strokeStyle = '#0EA65B'; rr(ctx, -330, -95, 660, 190, 34); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.stroke(); txt(ctx, 'РАСТАЛДЫ ✓'.replace(' ✓', ''), -30, 6, 110, '#0EA65B', { w: 900 }); check(ctx, 250, 0, 80, '#0EA65B', 16); ctx.restore(); }
    // «ҰМАЙ ТАКСИ»
    const ut = w(1, 5, 9.6) - .1; bigWord(ctx, 'ҰМАЙ ТАКСИ', 540, 420, 130, t - ut, { fill: '#fff', stroke: '#B0245E', rot: -.2, tilt: -.05 });
    if (t > ut + .2) { const p = seg(t, ut + .2, ut + .5, E.outBack); ctx.save(); ctx.translate(540, 560); ctx.scale(p, p); UI.pill(ctx, 0, 0, 'Әйел жүргізушілер · әйелдер мен балаларға', 'rgba(255,255,255,.92)', '#B0245E', 30); ctx.restore(); }
    if (t > ut) confetti(ctx, t - ut, 540, 420, 40, { cols: ['#F472B6', '#fff', C.yellow, '#FF8AB8'], speed: 900, size: 16, life: 1.8 });
  } });

  /* ========== 3. АУЫСЫМ + ЖАҢА ТАПСЫРЫС (11.6 – 16.8) ========== */
  V.scenes.push({ s: 11.6, e: 16.8, tin: { type: 'whip', d: .3 }, draw(ctx, lt, S) {
    const t = S.t;
    const cam = { x: 0, y: 0, z: 1.0 };
    blurred(ctx, 10, g => cityDay(g, cam, t, 900 + lt * 30, { sunX: 300, sunY: 500 }));
    ctx.fillStyle = 'rgba(16,24,40,.25)'; ctx.fillRect(0, 0, W, H);
    const onT = w(2, 1, 12.3), ordT = w(2, 3, 13.6), agreeT = w(2, 7, 15.4);
    const shift = seg(t, onT, onT + .3);
    const ent = seg(lt, 0, .45, E.outBack);
    phone(ctx, 540, 740 + Math.sin(lt * 1.4) * 6, 1.28 * lerp(.85, 1, ent), lerp(-.1, 0, ent), (g, pw_, ph) => {
      UI.execFeed(g, pw_, ph, t - ordT, { shift, shiftSub: shift > .5 ? 'Желіде · Ұмай такси' : 'Желіден тыс', items: t > ordT ? [['Абай даңғылы → Достық', '6 км', '2 500 ₸'], ['Сайран → Мега', '9 км', '3 200 ₸']] : [], t0: 0, hl: t > agreeT ? 0 : -1, hlT: agreeT - ordT, bal: '0' });
      if (t > ordT && t < ordT + 1.4) UI.newOrder(g, pw_, ph, t - ordT, { route: 'Абай даңғылы → Достық', price: '2 500 ₸' });
    }, { glow: .25 });
    // күн шығады: ауысым қосылғанда
    if (shift > 0) { const p = seg(t, onT, onT + .5, E.outBack); bigWord(ctx, 'ЖЕЛІДЕ', 870, 300, 90, t - onT, { fill: '#0EA65B', stroke: '#fff', rot: .3, tilt: .1 }); }
    if (t > ordT) coinBurst(ctx, t - ordT, 540, 400, 12);
    const tp = seg(t, agreeT - .05, agreeT + .4); if (tp > 0 && tp < 1) { ctx.save(); ctx.globalAlpha = 1 - tp; ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540 + (460 - 189 - 230) * 1.28, 740 + (324 + 100 - 500) * 1.28, 24 + tp * 150, 0, TAU); ctx.stroke(); ctx.restore(); }
    if (t > agreeT + .2) bigWord(ctx, 'КЕЛІСТІ!', 540, 230, 110, t - agreeT - .2, { fill: C.yellow, rot: -.25, tilt: -.05 });
  } });

  /* ========== 4. САПАР + БЕС ЖҰЛДЫЗ (16.8 – 22.3) ========== */
  V.scenes.push({ s: 16.8, e: 22.3, tin: { type: 'wipe', d: .4, col: '#F472B6', logo: false }, draw(ctx, lt, S) {
    const t = S.t, revT = w(3, 3, 19.6) - .2;
    const drive = 1 - seg(lt, 2.6, 3.4, E.out2) * 1; // соңында тоқтайды
    const d = lt * 900 * (lt < 2.6 ? 1 : 0) + (lt >= 2.6 ? 2.6 * 900 + (1 - Math.pow(1 - clamp((lt - 2.6) / .8), 2)) * 360 : 0);
    const cam = { x: 0, y: 0, z: lerp(1.0, 1.12, seg(lt, 0, 5.5, E.io2)), r: .01 * Math.sin(lt * 2) };
    const blurA = 14 * seg(t, revT, revT + .4, E.io2);
    blurred(ctx, blurA, g => {
      cityDay(g, cam, t, d, {});
      camBegin(g, cam, 1);
      g.save(); g.translate(500, GY); g.scale(1.45, 1.45); const moving = lt < 3.4;
      sedan(g, { color: '#F472B6', sign: 'umay', wheelRot: d / 50, bounce: moving ? 2 * Math.abs(Math.sin(d * .03)) : 0, brake: lt > 2.6 && lt < 3.6 });
      g.save(); g.beginPath(); g.moveTo(-92, -102); g.quadraticCurveTo(-72, -102, -58, -138); g.quadraticCurveTo(-52, -146, -38, -146); g.lineTo(96, -146); g.lineTo(96, -102); g.closePath(); g.clip();
      circ(g, 40, -120, 18, MADINA.skin); g.fillStyle = MADINA.hairCol; g.beginPath(); g.arc(40, -126, 20, Math.PI, 0); g.fill(); circ(g, -40, -118, 17, SKIN[2]); circ(g, -14, -112, 12, SKIN[1]); g.restore();
      g.restore();
      camEnd(g);
      // жылдамдық сызықтары
      if (lt < 2.6) { g.save(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; for (let i = 0; i < 10; i++) { const y = 900 + rnd(i, 4) * 300, x = ((rnd(i, 5) * W - lt * 2600) % (W + 400) + W + 400) % (W + 400) - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y); g.stroke(); } g.restore(); }
    });
    if (blurA > .5) { ctx.fillStyle = `rgba(16,24,40,${.3 * blurA / 14})`; ctx.fillRect(0, 0, W, H); }
    // межеге жетті
    if (lt > 3.3 && t < revT) bigWord(ctx, 'ЖЕТТІК!', 540, 420, 120, lt - 3.3, { fill: '#fff', stroke: '#B0245E', rot: .2, tilt: -.04 });
    if (t > revT) phone(ctx, 540, lerp(2800, 760, seg(t, revT, revT + .45, E.outBack)), 1.25, 0, (g, pw_, ph) => UI.review(g, pw_, ph, t - revT, { title: 'Сапар аяқталды', sub: 'Клиент сізді бағалады' }), { glow: .25 });
    const st = revT + .5; if (t > st + .6) confetti(ctx, t - st - .6, 540, 650, 40, { speed: 900, size: 16, life: 1.5 });
  } });

  /* ========== 5. ТАБЫС + БОНУС (22.3 – 27.0) ========== */
  V.scenes.push({ s: 22.3, e: 27.0, tin: { type: 'zoom', d: .3, col: '#FFC61A' }, draw(ctx, lt, S) {
    const t = S.t;
    ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#3B2B6B'], [.55, '#C9577E'], [1, '#FF9E5E']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = .5; skyline(ctx, 1500, 31, 200, 600, '#2A1E44', .9, 200 + lt * 10); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 540, 760, 50, 800, [[0, 'rgba(255,198,26,.25)'], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
    const bonusT = w(4, 5, 25.3);
    phone(ctx, 540, 740 + Math.sin(lt * 1.3) * 6, 1.28, Math.sin(lt * .8) * .02, (g, pw_, ph) => UI.earn(g, pw_, ph, lt * .9 + (t > bonusT - 1.2 ? 0 : 0), { to: 18500 }), { glow: .3 });
    // сома экраннан «секіреді»
    const sp = seg(lt, .4, .8, E.outBack); if (sp > 0) { ctx.save(); ctx.translate(860, 300); ctx.rotate(.1); ctx.scale(sp, sp); shadow(ctx, 30, 'rgba(0,0,0,.35)', 14); fillRR(ctx, -170, -70, 340, 140, 40, brandGrad(ctx, -170, -70, 340, 140)); noShadow(ctx); txt(ctx, '+2 500 ₸', 0, 4, 64, C.ink, { w: 900 }); ctx.restore(); }
    if (t > bonusT) { coinBurst(ctx, t - bonusT, 540, 1000, 20); bigWord(ctx, 'БОНУС!', 260, 300, 120, t - bonusT, { fill: C.yellow, rot: -.3, tilt: -.1 }); }
  } });

  /* ========== 6. «КӨЛІГІҢ БОЛСА — ТАСУДА ЖҰМЫС БАР!» (27.0 – 30.0) ========== */
  V.scenes.push({ s: 27.0, e: 30.0, tin: { type: 'wipe', d: .4, logo: false }, draw(ctx, lt, S) {
    const t = S.t;
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#FFE066'], [.5, '#FFC61A'], [1, '#FF9E1B']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 960); ctx.rotate(-lt * .2); ctx.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1700); ctx.lineTo(90, -1700); ctx.closePath(); ctx.fill(); } ctx.restore();
    // көліктер шеруі: екі қатар, қарама-қарсы бағытта
    const row1 = ['taxi', 'gazelle', 'umay', 'kamaz'], row2 = ['crane', 'delivery', 'excavator', 'tow'];
    ctx.fillStyle = 'rgba(16,24,40,.85)'; ctx.fillRect(0, 1030, W, 26); ctx.fillRect(0, 1390, W, 26);
    row1.forEach((ty, i) => { const x = ((i * 520 + lt * 700) % 2080) - 400; ctx.save(); ctx.translate(x, 1030); ctx.scale(.62, .62); vehicleIcon(ctx, ty, 1, { t, rot: lt * 14 }); ctx.restore(); });
    row2.forEach((ty, i) => { const x = W - (((i * 520 + lt * 600) % 2080) - 400); ctx.save(); ctx.translate(x, 1390); ctx.scale(-.62, .62); vehicleIcon(ctx, ty, 1, { t, rot: lt * 14, arm: .5 + .3 * Math.sin(lt * 3) }); ctx.restore(); });
    const a = w(5, 0, 27.3), b = w(5, 2, 28.1);
    bigWord(ctx, 'КӨЛІГІҢ БОЛСА —', 540, 420, 96, t - a, { fill: '#fff', rot: -.2, tilt: -.04 });
    bigWord(ctx, 'ТАСУДА', 540, 600, 150, t - b, { fill: C.ink, stroke: '#fff', rot: .2, tilt: -.04 });
    bigWord(ctx, 'ЖҰМЫС БАР!', 540, 760, 130, t - b - .35, { fill: '#fff', rot: -.2, tilt: -.04 });
    if (t > b + .35) confetti(ctx, t - b - .35, 540, 700, 40, { speed: 900, size: 16, life: 1.5 });
  } });

  V.scenes.push({ s: 30.0, e: 35.0, tin: { type: 'wipe', d: .5 }, draw(ctx, lt) { endCard(ctx, lt, { line1: 'Жүктеп ал!', line2: 'Орындаушы болып тіркел — ақша тап' }); } });

  V.samples = t => 4;
  V.overlay = (ctx, t) => { if (t < 30.2) drawSubtitles(ctx, t, V.vo, { y: 1560, size: 78 }); };
})();

/* VIDEO 4 — Бекзаттың газелі бос тұр → Тасудағы хабарландырулар тақтасына қызмет салады → Айгүл көшіп жатыр, табады */
'use strict';
(function () {
  const V = { duration: 35, scenes: [] };
  VIDEOS['4'] = V;
  const w = (li, wi, fb) => pw('4', li, wi, fb);
  const GY = 1180;
  const BEK = { skin: SKIN[2], shirt: '#2F6FD0', pants: '#2b3447', hairCol: '#14100c', cap: '#E8A800' };
  const AIG = { skin: SKIN[0], hair: 'long', hairCol: '#3a2412', shirt: '#7B3FA0', pants: '#2b3447', lashes: true, blush: true };

  function hotDay(ctx, cam, t, d = 0) {
    camBegin(ctx, cam, .06);
    ctx.fillStyle = lg(ctx, 0, 0, 0, 1150, [[0, '#4FB0EA'], [.7, '#BFE4FF'], [1, '#FFE9B8']]); ctx.fillRect(-300, -300, W + 600, 1500);
    lampGlow(ctx, 830, 260, 460, 'rgba(255,240,180,.95)'); circ(ctx, 830, 260, 80, '#FFF8DC');
    camEnd(ctx);
    camBegin(ctx, cam, .25); skyline(ctx, 1060, 61, 140, 380, '#A9C8E4', 0, 60 + d * .1); camEnd(ctx);
    camBegin(ctx, cam, .5); skyline(ctx, 1090, 73, 100, 300, '#7E9CC0', 0, 120 + d * .3); camEnd(ctx);
    camBegin(ctx, cam, 1);
    ctx.fillStyle = '#C9CED8'; ctx.fillRect(-300, 1070, W + 600, 30);
    ctx.fillStyle = '#3A3F4B'; ctx.fillRect(-300, 1100, W + 600, 180); const off = d % 160; ctx.fillStyle = '#F4F1E4'; for (let x = -160 - off; x < W + 300; x += 160) ctx.fillRect(x, 1210, 84, 9);
    ctx.fillStyle = '#2B303B'; ctx.fillRect(-300, 1280, W + 600, 900);
    camEnd(ctx);
  }
  function box(ctx, x, y, s, rot = 0, col = '#C8925A') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(ctx, -60, -100, 120, 100, 6, col); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-60, -100, 120, 16); fillRR(ctx, -8, -100, 16, 100, 2, 'rgba(255,240,200,.6)'); ctx.restore(); }
  function sofa(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(ctx, -150, -120, 300, 80, 24, '#2E8B8B'); fillRR(ctx, -170, -70, 340, 70, 20, '#3AA3A3'); fillRR(ctx, -180, -110, 50, 110, 20, '#2E8B8B'); fillRR(ctx, 130, -110, 50, 110, 20, '#2E8B8B'); ctx.restore(); }
  function tumbleweed(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#A07A4A'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r, r * .6, i * .7, 0, TAU); ctx.stroke(); } ctx.restore(); }
  function bekInCab(ctx, x, y, s, mood, look) { // газель кабинасындағы Бекзат
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.beginPath(); ctx.moveTo(96, -188); ctx.lineTo(164, -188); ctx.quadraticCurveTo(184, -188, 196, -148); ctx.lineTo(222, -104); ctx.lineTo(96, -104); ctx.closePath(); ctx.clip();
    circ(ctx, 150, -138, 24, BEK.skin); ctx.fillStyle = BEK.cap; ctx.beginPath(); ctx.arc(150, -146, 26, Math.PI, 0); ctx.fill(); fillRR(ctx, 150, -152, 34, 8, 4, '#b37f00');
    circ(ctx, 158 + (look || 0) * 3, -138, 3, '#111'); ctx.strokeStyle = '#6a2a1f'; ctx.lineWidth = 3; ctx.beginPath(); if (mood === 'sad') ctx.arc(156, -118, 7, Math.PI + .4, -.4); else ctx.arc(156, -128, 8, .3, Math.PI - .3); ctx.stroke();
    ctx.restore(); ctx.restore();
  }

  /* ========== 0. ХУК «0 ТАПСЫРЫС» → бос газель (0 – 6.0) ========== */
  V.scenes.push({ s: 0, e: 6.0, draw(ctx, t) {
    if (t < 1.0) {
      // экран бүкіл кадрды толтырады: қызыл «0»
      const slam = seg(t, .55, .75, E.in3);
      ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, W, H);
      phone(ctx, 540, lerp(960, 1200, slam), lerp(2.0, 1.6, slam), lerp(0, .25, slam), (g, pw_, ph) => {
        g.fillStyle = D.bg; g.fillRect(0, 0, pw_, ph); UI.status(g, pw_);
        txt(g, 'Тапсырыстар', pw_ / 2, 130, 30, C.ink, { w: 900 });
        const p = E.outBack(clamp(t / .25), 2.5); g.save(); g.translate(pw_ / 2, 470); g.scale(p, p); txt(g, '0', 0, 0, 300, '#E4344A', { w: 900 }); g.restore();
        txt(g, 'Жаңа тапсырыс жоқ', pw_ / 2, 680, 26, D.sec, { w: 700 });
      });
      if (t > .75) { ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - seg(t, .75, .95))})`; ctx.fillRect(0, 0, W, H); bigWord(ctx, 'ТАҚ!', 540, 520, 200, t - .75, { fill: '#fff', stroke: '#E4344A', rot: .3 }); }
      return;
    }
    const lt = t - 1.0, d = 0;
    const cam = { x: lerp(-80, 40, E.io2(seg(lt, 0, 5))), y: lerp(-40, -90, E.io2(seg(lt, 0, 5))), z: lerp(1.25, 1.1, E.io2(seg(lt, 0, 5))) + shake(lt, .03, 40, 7), r: shake(lt, .02, 35, 6) };
    hotDay(ctx, cam, t, d);
    camBegin(ctx, cam, 1);
    ctx.save(); ctx.translate(560, GY); ctx.scale(1.25, 1.25); gazelle(ctx, { plain: true }); ctx.restore();
    bekInCab(ctx, 560, GY, 1.25, 'sad', Math.sin(t * 2) > 0 ? 1 : -1);
    // қаңбақ домалайды (тыныштық әзілі)
    const tw = seg(lt, 1.6, 4.6); if (tw > 0 && tw < 1) tumbleweed(ctx, lerp(-150, 1250, tw), GY + 40 - Math.abs(Math.sin(tw * 18)) * 60, 46, tw * 30);
    // ыстық ауа толқыны
    camEnd(ctx);
    // күнтізбе: 1-2-3 күн сызылады
    const cal = seg(lt, .2, .5, E.outBack); if (cal > 0) { ctx.save(); ctx.translate(540, 360); ctx.scale(cal, cal); shadow(ctx, 30, 'rgba(0,0,0,.3)', 12); fillRR(ctx, -330, -120, 660, 240, 36, '#fff'); noShadow(ctx); fillRR(ctx, -330, -120, 660, 60, 36, '#E4344A'); ctx.fillStyle = '#fff'; txt(ctx, 'ҚЫРКҮЙЕК', 0, -90, 30, '#fff', { w: 900 });
      [1, 2, 3].forEach((n, i) => { const x = -200 + i * 200; txt(ctx, String(12 + i), x, 30, 92, C.ink, { w: 900 }); const k = seg(t, w(0, 1 + i, 2.6 + i * .2) , w(0, 1 + i, 2.6 + i * .2) + .2, E.out3); if (k > 0) { ctx.save(); ctx.strokeStyle = '#E4344A'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 60, -20); ctx.lineTo(x - 60 + 120 * k, -20 + 100 * k); ctx.stroke(); if (k > .5) { ctx.beginPath(); ctx.moveTo(x + 60, -20); ctx.lineTo(x + 60 - 120 * (k - .5) * 2, -20 + 100 * (k - .5) * 2); ctx.stroke(); } ctx.restore(); } });
      ctx.restore(); }
    hookTitle(ctx, '0 ТАПСЫРЫС', 540, 640, 110, lt - .05, { tilt: -.05, fill: '#fff', stroke: '#E4344A' });
  } });

  /* ========== 1. ТАҚТА → ҚЫЗМЕТ БЕРУ → ЖАЗУ (6.0 – 11.4) ========== */
  V.scenes.push({ s: 6.0, e: 11.4, tin: { type: 'zoom', d: .3 }, draw(ctx, lt, S) {
    const t = S.t, boardT = w(1, 3, 7.31), fabT = w(1, 6, 9.1) - .35, pubT = w(1, 7, 9.65) + 1.2;
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#FFE066'], [.5, '#FFC61A'], [1, '#FF9E1B']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(lt * .2); ctx.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1700); ctx.lineTo(90, -1700); ctx.closePath(); ctx.fill(); } ctx.restore();
    // фонда ұшып жүрген хабарландыру карталары
    for (let i = 0; i < 6; i++) { const y = ((rnd(i, 2) * H - lt * (60 + rnd(i, 3) * 60)) % H + H) % H, x = 80 + rnd(i, 4) * 920; ctx.save(); ctx.globalAlpha = .35; ctx.translate(x, y); ctx.rotate((rnd(i, 5) - .5) * .5); fillRR(ctx, -110, -50, 220, 100, 20, '#fff'); circ(ctx, -70, 0, 24, ['#2F6FD0', '#E85D4E', '#2E8B4F'][i % 3]); fillRR(ctx, -36, -18, 120, 14, 7, '#cbd2de'); fillRR(ctx, -36, 6, 90, 12, 6, '#e2e6ee'); ctx.restore(); }
    const sw = seg(t, fabT + .2, fabT + .55, E.io3);
    const ent = seg(lt, 0, .4, E.outBack);
    phone(ctx, 540, 700 + Math.sin(lt * 1.5) * 6, 1.3 * lerp(.85, 1, ent), 0, (g, pw_, ph) => {
      if (sw < 1) { g.save(); g.translate(-sw * pw_, 0); UI.board(g, pw_, ph, lt, { tab: 0, fab: seg(t, boardT, boardT + .3), fabPress: seg(t, fabT, fabT + .1) - seg(t, fabT + .1, fabT + .2) }); g.restore(); }
      if (sw > 0) { g.save(); g.translate((1 - sw) * pw_, 0); UI.create(g, pw_, ph, (t - fabT - .5) * 1.05, { press: seg(t, pubT, pubT + .1) - seg(t, pubT + .1, pubT + .2) }); g.restore(); }
    }, { glow: .25 });
    bigWord(ctx, 'ХАБАРЛАНДЫРУЛАР ТАҚТАСЫ', 540, 1445, 62, t - boardT, { fill: '#fff', rot: -.15, tilt: -.03 });
    [[fabT, 540 + (460 - 150 - 230) * 1.3, 700 + (1000 - 150 - 500) * 1.3], [pubT, 540, 700 + (650 - 500) * 1.3]].forEach(([tt, x, y]) => { const tp = seg(t, tt - .05, tt + .4); if (tp > 0 && tp < 1) { ctx.save(); ctx.globalAlpha = 1 - tp; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, 24 + tp * 150, 0, TAU); ctx.stroke(); ctx.restore(); } });
  } });

  /* ========== 2. ЖАРИЯЛАНДЫ → КҮТУ (11.4 – 15.2) ========== */
  V.scenes.push({ s: 11.4, e: 15.2, draw(ctx, lt, S) {
    const t = S.t, pubT = w(2, 0, 11.5), waitT = w(2, 1, 13.1) - .25;
    if (t < waitT) {
      ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#FFE066'], [.5, '#FFC61A'], [1, '#FF9E1B']]); ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(540, 700); ctx.rotate(lt * .3); ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1700); ctx.lineTo(90, -1700); ctx.closePath(); ctx.fill(); } ctx.restore();
      phone(ctx, 540, 700, 1.3, 0, (g, pw_, ph) => UI.board(g, pw_, ph, lt, { tab: 0, fresh: { t0: pubT - 11.4, title: 'Газель · Алматы', text: 'Газель бос, қала ішінде тасимын', col: '#2F6FD0', who: 'Бекзат' } }), { glow: .3 });
      bigWord(ctx, 'ЖАРИЯЛАНДЫ!', 540, 140, 110, t - pubT - .1, { fill: '#fff', rot: -.2, tilt: -.04 });
      confetti(ctx, t - pubT - .1, 540, 520, 46, { speed: 1000, size: 16, life: 1.6 });
    } else {
      const lt2 = t - waitT;
      const cam = { x: 40, y: -90, z: lerp(1.2, 1.3, seg(lt2, 0, 2.2, E.io2)) };
      hotDay(ctx, cam, t, 0);
      camBegin(ctx, cam, 1);
      ctx.save(); ctx.translate(560, GY); ctx.scale(1.25, 1.25); gazelle(ctx, { plain: true }); ctx.restore();
      bekInCab(ctx, 560, GY, 1.25, 'smile', 0);
      camEnd(ctx);
      // сағат тіл
      const cp = seg(lt2, 0, .3, E.outBack); ctx.save(); ctx.translate(780, 420); ctx.scale(cp, cp); shadow(ctx, 20, 'rgba(0,0,0,.3)', 8); circ(ctx, 0, 0, 110, '#fff'); noShadow(ctx); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.stroke(); ctx.lineCap = 'round';
      const a = lt2 * 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 80, -Math.cos(a) * 80); ctx.stroke(); ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a / 12) * 52, -Math.cos(a / 12) * 52); ctx.stroke(); circ(ctx, 0, 0, 10, C.yellow); ctx.restore();
      bigWord(ctx, 'КҮТЕМІЗ…', 360, 380, 96, lt2 - .2, { fill: '#fff', rot: -.2, tilt: -.06 });
    }
  } });

  /* ========== 3. АЙГҮЛ КӨШІП ЖАТЫР → ТАҚТАДАН ТАБАДЫ → ҚОҢЫРАУ (15.2 – 21.1) ========== */
  V.scenes.push({ s: 15.2, e: 21.1, tin: { type: 'whip', d: .3 }, draw(ctx, lt, S) {
    const t = S.t, findT = w(3, 6, 18.11) - .1, callT = w(3, 9, 19.44) - .1;
    if (t < findT) {
      // бөлме: қораптар, диван — Айгүл басын ұстап тұр
      ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#F4E6D4'], [1, '#E7D2B8']]); ctx.fillRect(0, 0, W, H);
      fillRR(ctx, 640, 300, 320, 380, 16, '#BFE4FF'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; rr(ctx, 640, 300, 320, 380, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(800, 300); ctx.lineTo(800, 680); ctx.stroke();
      ctx.fillStyle = '#C9A97F'; ctx.fillRect(0, 1250, W, 700);
      const cam = { x: 0, y: -60, z: lerp(1.15, 1.05, seg(lt, 0, 3, E.io2)) };
      camBegin(ctx, cam, 1);
      sofa(ctx, 820, 1260, 1.1);
      [[150, 1260, 1.1, 0], [300, 1260, 1.0, .05], [220, 1160, .95, -.06], [420, 1262, .8, 0], [960, 1150, .7, .1]].forEach(([x, y, s, r], i) => box(ctx, x, y, s, r, i % 2 ? '#C8925A' : '#B57F48'));
      const r = person(ctx, 560, 1320, 1.15, { ...AIG, mood: lt > 1.6 ? 'smile' : 'worry', look: { x: lt > 1.6 ? .2 : -.8, y: lt > 1.6 ? .6 : 0 }, blink: (lt % 2.4) < .1 ? 1 : 0, la: lt < 1.6 ? { a1: -2.6, a2: 1.98 } : { a1: .3, a2: .2 }, ra: lt < 1.6 ? { a1: 2.6, a2: -1.98 } : { a1: .5, a2: Math.PI - .25 } });
      camEnd(ctx);
      bigWord(ctx, 'КӨШІП ЖАТЫРМЫН!', 540, 300, 90, t - w(3, 4, 16.47) + .1, { fill: '#fff', stroke: '#7B3FA0', rot: -.2, tilt: -.05 });
    } else if (t < callT) {
      const lt2 = t - findT;
      ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#B98AE0'], [1, '#7B3FA0']]); ctx.fillRect(0, 0, W, H);
      phone(ctx, 540, 720, 1.3, 0, (g, pw_, ph) => UI.board(g, pw_, ph, lt2 + 3, { tab: 0, fCity: 1, fVeh: lt2 > .3 ? 1 : 0, fabText: 'Жұмыс беру', items: [['Газель · Алматы', 'Газель бос, қала ішінде тасимын', '#2F6FD0', 'Бекзат'], ...BOARD_ITEMS.slice(1)] }), { glow: .25 });
      // таңдалған карта жарқырайды
      const hp = seg(lt2, .5, .8, E.outBack); if (hp > 0) { ctx.save(); ctx.translate(540, 720 + (262 + 60 - 500) * 1.3); ctx.scale(hp, hp); ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; rr(ctx, -(460 - 36) * 1.3 / 2, -60 * 1.3, (460 - 36) * 1.3, 120 * 1.3, 30); ctx.stroke(); ctx.restore(); }
      bigWord(ctx, 'ТАПТЫМ!', 540, 160, 110, lt2 - .7, { fill: '#fff', rot: .2, tilt: .04 });
    } else {
      // бөлінген экран: Айгүл ↔ Бекзат
      const lt3 = t - callT;
      const split = seg(lt3, 0, .3, E.io3);
      ctx.fillStyle = lg(ctx, 0, 0, 0, H / 2, [[0, '#B98AE0'], [1, '#7B3FA0']]); ctx.fillRect(0, 0, W, H / 2);
      ctx.fillStyle = lg(ctx, 0, H / 2, 0, H, [[0, '#4FB0EA'], [1, '#2F6FD0']]); ctx.fillRect(0, H / 2, W, H / 2);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H / 2); ctx.clip(); person(ctx, 300, 1140 - 200 * (1 - split), 1.5, { ...AIG, mood: 'big', look: { x: .6, y: 0 }, ra: { a1: .3, a2: Math.PI - .5 } }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, H / 2, W, H / 2); ctx.clip(); person(ctx, 780, 1880 + 200 * (1 - split), 1.3, { ...BEK, mood: 'big', look: { x: -.6, y: 0 }, la: { a1: -.3, a2: -Math.PI + .5 } }); ctx.restore();
      ctx.fillStyle = '#fff'; ctx.fillRect(0, H / 2 - 6, W * split, 12);
      // қоңырау белгісі
      const rg_ = Math.sin(lt3 * 30) * .2; ctx.save(); ctx.translate(780, 560); ctx.rotate(rg_); circ(ctx, 0, 0, 70, '#0EA65B'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 30, Math.PI * .1, Math.PI * .75); ctx.stroke(); ctx.restore();
      bigWord(ctx, 'АЛЛО!', 330, 1180, 110, lt3 - .2, { fill: C.yellow, rot: -.2 });
    }
  } });

  /* ========== 4. КЕЛІСТІК → ТИЕУ → ЖОЛҒА (21.1 – 26.0) ========== */
  V.scenes.push({ s: 21.1, e: 26.0, tin: { type: 'flash', d: .24 }, draw(ctx, lt, S) {
    const t = S.t, goT = w(4, 3, 23.43);
    const dd = t > goT ? Math.pow(t - goT, 2) * 260 : 0;
    const cam = { x: lerp(0, 120, seg(t, goT, 26, E.io2)), y: -70, z: lerp(1.15, 1.08, seg(lt, 0, 4.9, E.io2)) };
    // көп қабатты үй + көше
    camBegin(ctx, cam, .06); ctx.fillStyle = lg(ctx, 0, 0, 0, 1150, [[0, '#4FB0EA'], [1, '#FFE9B8']]); ctx.fillRect(-300, -300, W + 600, 1500); camEnd(ctx);
    camBegin(ctx, cam, .6); ctx.fillStyle = '#E8D8C0'; ctx.fillRect(-200, 300, 620, 800); for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) fillRR(ctx, -160 + c * 140, 350 + r * 105, 90, 70, 6, '#9FD3F5'); fillRR(ctx, 120, 940, 120, 160, 8, '#7A4B2A'); camEnd(ctx);
    camBegin(ctx, cam, 1);
    ctx.fillStyle = '#C9CED8'; ctx.fillRect(-300, 1070, W + 800, 30); ctx.fillStyle = '#3A3F4B'; ctx.fillRect(-300, 1100, W + 800, 180); ctx.fillStyle = '#2B303B'; ctx.fillRect(-300, 1280, W + 800, 900);
    const gx = 620 + dd;
    ctx.save(); ctx.translate(gx, GY); ctx.scale(1.2, 1.2); gazelle(ctx, { plain: true, wheelRot: dd / 48 }); ctx.restore();
    bekInCab(ctx, gx, GY, 1.2, 'smile', 0);
    // заттар газельге ұшып кіреді
    const items = [['b', 0], ['b', .25], ['s', .55], ['b', .9], ['b', 1.1]];
    items.forEach(([k, dl], i) => { const p = seg(t, 21.7 + dl, 22.2 + dl, E.io2); if (t > goT) return; const x = lerp(260, gx - 220 + i * 26, p), y = lerp(1180, 1050, p) - Math.sin(p * Math.PI) * 260; if (p < 1) { if (k === 'b') box(ctx, x, y, .8, p * 3); else sofa(ctx, x, y, .55, p * 1.5); } });
    if (t < goT) person(ctx, 250, GY + 40, .9, { ...AIG, mood: 'big', look: { x: 1, y: 0 }, ra: { a1: 2.5, a2: 2.9 + Math.sin(t * 9) * .3 } });
    camEnd(ctx);
    bigWord(ctx, 'КЕЛІСТІК!', 540, 360, 120, t - w(4, 0, 21.22) - .05, { fill: '#fff', stroke: '#0EA65B', rot: -.25, tilt: -.05 });
    if (t > goT) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { const y = 900 + rnd(i, 4) * 300, x = ((rnd(i, 5) * W - (t - goT) * 2600) % (W + 400) + W + 400) % (W + 400) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 160, y); ctx.stroke(); } ctx.restore(); bigWord(ctx, 'ЖОЛҒА!', 540, 520, 110, t - goT - .2, { fill: C.yellow, rot: .2 }); }
  } });

  /* ========== 5. 5 ЖҰЛДЫЗ + «ҚЫЗМЕТІҢДІ САЛ — ТАПСЫРЫС ӨЗІ КЕЛЕДІ!» (26.0 – 30.0) ========== */
  V.scenes.push({ s: 26.0, e: 30.0, tin: { type: 'wipe', d: .4, logo: false }, draw(ctx, lt, S) {
    const t = S.t;
    ctx.fillStyle = lg(ctx, 0, 0, W, H, [[0, '#243449'], [.5, '#162031'], [1, '#101828']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 540, 900, 50, 900, [[0, 'rgba(255,198,26,.28)'], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
    // тапсырыс саны: 0 → 1 → 5
    const cnt = t < 26.6 ? 0 : t < 27.6 ? 1 : Math.min(7, 1 + Math.floor((t - 27.6) * 4));
    phone(ctx, 540, 960, 1.15, Math.sin(lt) * .02, (g, pw_, ph) => {
      g.fillStyle = D.bg; g.fillRect(0, 0, pw_, ph); UI.status(g, pw_);
      txt(g, 'Тапсырыстар', pw_ / 2, 120, 30, C.ink, { w: 900 });
      const p = cnt > 0 ? 1 + .25 * Math.sin(clamp(((t - 26.6) % 1) / .25) * Math.PI) : 1;
      g.save(); g.translate(pw_ / 2, 330); g.scale(p, p); txt(g, String(cnt), 0, 0, 220, cnt ? '#0EA65B' : '#E4344A', { w: 900 }); g.restore();
      card(g, 24, 520, pw_ - 48, 150, 24); circ(g, 84, 595, 34, '#7B3FA0'); txt(g, 'А', 84, 597, 34, '#fff', { w: 900 }); txt(g, 'Айгүл', 136, 570, 24, C.ink, { w: 900, a: 'left' });
      for (let i = 0; i < 5; i++) { const sp = E.outBack(clamp((t - 26.7 - i * .1) / .25), 3); star(g, 150 + i * 44, 620, 18 * sp, D.star); }
      const pp = E.outBack(clamp((t - 27.3) / .3)); g.save(); g.translate(pw_ / 2, 760); g.scale(pp, pp); fillRR(g, -170, -44, 340, 88, 24, brandGrad(g, -170, -44, 340, 88)); txt(g, '+12 000 ₸', 0, 3, 46, C.ink, { w: 900 }); g.restore();
    }, { glow: .3 });
    bigWord(ctx, 'ҚЫЗМЕТІҢДІ САЛ —', 540, 200, 90, t - w(5, 0, 26.14), { fill: '#fff', rot: -.2, tilt: -.04 });
    bigWord(ctx, 'ТАПСЫРЫС', 540, 330, 120, t - w(5, 2, 27.02), { fill: C.yellow, rot: .2, tilt: -.04 });
    bigWord(ctx, 'ӨЗІ КЕЛЕДІ!', 540, 1640, 110, t - w(5, 3, 27.65), { fill: '#fff', rot: -.2, tilt: -.04 });
    if (t > 26.6) coinBurst(ctx, t - 26.6, 540, 700, 16);
    if (t > w(5, 4, 27.93)) confetti(ctx, t - w(5, 4, 27.93), 540, 600, 40, { speed: 900, size: 16, life: 1.6 });
  } });

  V.scenes.push({ s: 30.0, e: 35.0, tin: { type: 'wipe', d: .5 }, draw(ctx, lt) { endCard(ctx, lt, { line1: 'Жүктеп ал!', line2: 'Хабарландырулар тақтасы — Тасуда' }); } });

  V.samples = t => 4;
  V.overlay = (ctx, t) => { if (t < 30.2 && !(t > 26 && t < 30)) drawSubtitles(ctx, t, V.vo, { y: 1580, size: 78 }); };
})();

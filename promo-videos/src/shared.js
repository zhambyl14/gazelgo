/* Ортақ: соңғы кадр (30–35 с), дүкен батырмалары, оверлей */
'use strict';

function googlePlayBadge(ctx, x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  fillRR(ctx, -190, -56, 380, 112, 24, '#000'); rr(ctx, -190, -56, 380, 112, 24); ctx.lineWidth = 3; ctx.strokeStyle = '#a6a6a6'; ctx.stroke();
  // үшбұрыш белгісі (4 түсті)
  const px = -150, py = -34, sz = 68;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + sz * .55, py + sz * .5); ctx.lineTo(px, py + sz); ctx.closePath(); ctx.fillStyle = '#00D4FF'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + sz * .82, py + sz * .31); ctx.lineTo(px + sz * .55, py + sz * .5); ctx.closePath(); ctx.fillStyle = '#00F076'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(px, py + sz); ctx.lineTo(px + sz * .82, py + sz * .69); ctx.lineTo(px + sz * .55, py + sz * .5); ctx.closePath(); ctx.fillStyle = '#FF3A44'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(px + sz * .82, py + sz * .31); ctx.lineTo(px + sz, py + sz * .5); ctx.lineTo(px + sz * .82, py + sz * .69); ctx.lineTo(px + sz * .55, py + sz * .5); ctx.closePath(); ctx.fillStyle = '#FFD500'; ctx.fill();
  txt(ctx, 'GET IT ON', -62, -24, 19, '#fff', { w: 500, a: 'left' }); txt(ctx, 'Google Play', -62, 12, 40, '#fff', { w: 600, a: 'left' });
  ctx.restore();
}
function appStoreBadge(ctx, x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  fillRR(ctx, -190, -56, 380, 112, 24, '#000'); rr(ctx, -190, -56, 380, 112, 24); ctx.lineWidth = 3; ctx.strokeStyle = '#a6a6a6'; ctx.stroke();
  // алма белгісі (жеңілдетілген)
  ctx.save(); ctx.translate(-134, 2); ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.bezierCurveTo(-14, -34, -38, -22, -34, 6); ctx.bezierCurveTo(-31, 30, -14, 44, -2, 40); ctx.bezierCurveTo(4, 38, 8, 38, 14, 40); ctx.bezierCurveTo(26, 42, 40, 26, 42, 6); ctx.bezierCurveTo(30, 0, 28, -22, 40, -28); ctx.bezierCurveTo(32, -38, 14, -36, 6, -30); ctx.bezierCurveTo(4, -28, 2, -27, 0, -26); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4, -32); ctx.bezierCurveTo(4, -46, 14, -54, 26, -54); ctx.bezierCurveTo(26, -42, 18, -32, 4, -32); ctx.fill();
  ctx.restore();
  txt(ctx, 'Download on the', -80, -24, 19, '#fff', { w: 500, a: 'left' }); txt(ctx, 'App Store', -80, 12, 50, '#fff', { w: 600, a: 'left' });
  ctx.restore();
}

// Соңғы кадр: t — 0..5 с. Фон: қара→сары диагональ, пин-логотип, мәтін, екі дүкен батырмасы
function endCard(ctx, t, o = {}) {
  const bgp = E.io3(clamp(t / .5));
  ctx.save();
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
  // сары диагональ «қозғалыс»
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.12 + Math.sin(t * .8) * .01); const gw = W * 1.7 * bgp;
  ctx.fillStyle = C.yellow; ctx.fillRect(-gw / 2, -H * .26, gw, H * .52); ctx.restore();
  // жылжитын жолақтар
  ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = '#000'; for (let i = 0; i < 9; i++) { const x = ((i * 190 + t * 140) % (W + 300)) - 150; ctx.save(); ctx.translate(x, H / 2); ctx.rotate(-.12); ctx.fillRect(-18, -H * .26, 36, H * .52); ctx.restore(); } ctx.restore();
  // логотип
  const lp = E.outElastic(clamp((t - .15) / .8)), ly = H * .36 + Math.sin(t * 2.2) * 8;
  if (IMG.logo) { ctx.save(); ctx.translate(W / 2, ly); ctx.scale(lp * 1.0, lp * 1.0); shadow(ctx, 40, 'rgba(0,0,0,.35)', 18); ctx.drawImage(IMG.logo, -171 * .78, -210 * .78, 342 * .78, 420 * .78); noShadow(ctx); ctx.restore(); }
  kText(ctx, 'Tasu', W / 2, H * .49, 150, t, { delay: .5, fill: C.ink, style: 'pop', w: 900, stag: .05 });
  // мәтін
  const tp = E.outBack(clamp((t - .9) / .5), 2); ctx.save(); ctx.translate(W / 2, H * .585); ctx.scale(tp, tp); ctx.globalAlpha *= clamp(tp * 3);
  txt(ctx, o.line1 || 'Жүктеп ал!', 0, 0, 96, C.white, { w: 900, stroke: C.ink, sw: 20 }); ctx.restore();
  txt(ctx, o.line2 || '', W / 2, H * .64, 40, 'rgba(255,255,255,.9)', { w: 700 });
  // дүкен батырмалары
  const b1 = E.outBack(clamp((t - 1.3) / .45), 2), b2 = E.outBack(clamp((t - 1.55) / .45), 2);
  const pulse = 1 + Math.sin(t * 5) * .018;
  googlePlayBadge(ctx, W / 2, H * .72, 1.18 * b1 * pulse, clamp(b1 * 2));
  appStoreBadge(ctx, W / 2, H * .72 + 150, 1.18 * b2 * pulse, clamp(b2 * 2));
  // «жарқ» үлгісі
  lightSweep(ctx, t - 1.9, { dur: .7 });
  // стрелка төмен: жүктеу
  const ap = clamp((t - 2.2) / .3); if (ap > 0) { ctx.save(); ctx.globalAlpha *= ap; ctx.translate(W / 2, H * .72 + 330); const ay = Math.sin(t * 6) * 10; ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-26, -8 + ay); ctx.lineTo(0, 18 + ay); ctx.lineTo(26, -8 + ay); ctx.stroke(); ctx.restore(); }
  confetti(ctx, t - .35, W / 2, ly, 46, { speed: 900, size: 16, life: 2 });
  ctx.restore();
}

// Бастапқы хук титры (ірі, сахнада)
function hookTitle(ctx, s, cx, cy, size, t, o = {}) {
  ctx.save(); ctx.translate(cx, cy);
  const p = clamp(t / (o.dur || .22)), sc = E.outBack(p, o.over || 3) * (1 + (o.pulse ? Math.sin(t * 10) * .02 : 0));
  ctx.rotate(o.tilt || 0); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(p * 6);
  const lines = s.split('\n'); lines.forEach((ln, i) => {
    const y = (i - (lines.length - 1) / 2) * size * 1.06;
    font(ctx, size, 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = size * .26; ctx.strokeStyle = o.stroke || C.ink; ctx.strokeText(ln, 0, y + size * .06);
    shadow(ctx, 0, 'rgba(0,0,0,.5)', size * .08); ctx.fillStyle = o.fill || C.yellow; ctx.fillText(ln, 0, y); noShadow(ctx);
  });
  ctx.restore();
}

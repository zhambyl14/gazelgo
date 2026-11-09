/* Көліктер, кейіпкерлер, фондар, телефон — барлығы векторлы (canvas) */
'use strict';

/* ================= КӨЛІКТЕР (профиль, оңға қарайды; ground y=0) ================= */
function wheel(ctx, x, y, r, rot) {
  ctx.save(); ctx.translate(x, y);
  circ(ctx, 0, 0, r, '#14171c');
  circ(ctx, 0, 0, r * .66, '#cfd4dc');
  circ(ctx, 0, 0, r * .58, '#9aa2ae');
  ctx.rotate(rot);
  ctx.strokeStyle = '#e9edf2'; ctx.lineWidth = r * .1; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .14, Math.sin(a) * r * .14); ctx.lineTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); ctx.stroke(); }
  circ(ctx, 0, 0, r * .14, '#4a5260');
  ctx.restore();
}
function groundShadow(ctx, w, a = .35) {
  ctx.save(); ctx.translate(0, 4); ctx.scale(1, .13); circ(ctx, 0, 0, w, `rgba(0,0,0,${a})`); ctx.restore();
}
function glassGrad(ctx, y0, y1) { return lg(ctx, 0, y0, 0, y1, [[0, '#BFE3FF'], [1, '#6FA7D8']]); }
function lampGlow(ctx, x, y, r, col, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
  ctx.fillStyle = rg(ctx, x, y, 0, r, [[0, col], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
function headBeam(ctx, x, y, len, spread, a) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
  const g = lg(ctx, x, 0, x + len, 0, [[0, 'rgba(255,244,200,.55)'], [1, 'rgba(255,244,200,0)']]);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x + len, y - spread); ctx.lineTo(x + len, y + spread * .35); ctx.lineTo(x, y + 8); ctx.closePath(); ctx.fill(); ctx.restore();
}

// Жеңіл көлік: sedan / taxi / umay
function carBody(ctx, o) {
  const col = o.color || '#C9CED8', dark = mix(col, '#000000', .28);
  // корпус
  ctx.beginPath();
  ctx.moveTo(-200, -30);
  ctx.lineTo(-202, -70); ctx.quadraticCurveTo(-200, -88, -170, -92);
  ctx.lineTo(-118, -96); ctx.quadraticCurveTo(-92, -100, -66, -142); ctx.quadraticCurveTo(-58, -154, -40, -154);
  ctx.lineTo(48, -154); ctx.quadraticCurveTo(70, -154, 84, -134); ctx.lineTo(112, -100);
  ctx.quadraticCurveTo(150, -96, 184, -86); ctx.quadraticCurveTo(204, -80, 204, -60); ctx.lineTo(204, -30);
  ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -154, 0, -30, [[0, mix(col, '#ffffff', .18)], [.55, col], [1, dark]]); ctx.fill();
  // бүйір сызығы
  ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-198, -58); ctx.lineTo(200, -58); ctx.stroke();
  // әйнек
  ctx.save(); ctx.translate(0, 0);
  ctx.beginPath(); ctx.moveTo(-92, -102); ctx.quadraticCurveTo(-72, -102, -58, -138); ctx.quadraticCurveTo(-52, -146, -38, -146);
  ctx.lineTo(-6, -146); ctx.lineTo(-6, -102); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -146, -100); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4, -146); ctx.lineTo(46, -146); ctx.quadraticCurveTo(62, -146, 72, -130); ctx.lineTo(96, -102); ctx.lineTo(4, -102); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -146, -100); ctx.fill();
  ctx.restore();
  // есік тұтқасы
  fillRR(ctx, -32, -86, 28, 6, 3, 'rgba(0,0,0,.35)'); fillRR(ctx, 60, -86, 22, 6, 3, 'rgba(0,0,0,.35)');
  // бамперлер
  fillRR(ctx, 188, -50, 22, 26, 8, '#2b2f36'); fillRR(ctx, -210, -50, 20, 26, 8, '#2b2f36');
}
function sedan(ctx, o = {}) {
  groundShadow(ctx, 230);
  ctx.save();
  if (o.bounce) ctx.translate(0, -Math.abs(o.bounce));
  const wr = o.wheelRot || 0;
  carBody(ctx, o);
  if (o.sign === 'taxi') { fillRR(ctx, -26, -178, 56, 24, 6, C.yellow); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#111' : '#fff'; ctx.fillRect(-26 + i * 9.3, -192, 9.3, 7); } fillRR(ctx, -22, -174, 48, 14, 4, C.ink); txt(ctx, 'TAXI', 2, -167, 11, C.yellow, { w: 900 }); }
  if (o.sign === 'umay') { fillRR(ctx, -24, -176, 52, 22, 8, C.umay); txt(ctx, '♥', 2, -165, 18, '#fff', { w: 900 }); }
  // доңғалақ орны
  ctx.fillStyle = '#0d0f13'; circ(ctx, -122, -36, 44); ctx.fill(); circ(ctx, 124, -36, 44); ctx.fill();
  ctx.restore();
  wheel(ctx, -122, -36 - (o.bounce ? Math.abs(o.bounce) * .2 : 0), 36, wr); wheel(ctx, 124, -36 - (o.bounce ? Math.abs(o.bounce) * .2 : 0), 36, wr);
  // шамдар
  if (o.beam) { headBeam(ctx, 200, -66, 420, 110, o.beam); lampGlow(ctx, 198, -68, 70, 'rgba(255,240,180,.9)', o.beam); }
  circ(ctx, 196, -68, 8, o.beam ? '#FFF6C8' : '#E8EEF5');
  circ(ctx, -198, -70, 7, o.brake ? '#ff3030' : '#a21c1c'); if (o.brake) lampGlow(ctx, -200, -70, 60, 'rgba(255,40,40,.9)');
  if (o.hazard !== undefined) { // апаттық жарық
    const on = (Math.floor(o.hazard * 2.6) % 2) === 0;
    if (on) { lampGlow(ctx, 202, -62, 90, 'rgba(255,170,20,.95)'); lampGlow(ctx, -204, -66, 90, 'rgba(255,170,20,.95)'); circ(ctx, 200, -60, 6, '#ffb020'); circ(ctx, -202, -64, 6, '#ffb020'); }
  }
  // қақпақ ашық + түтін
  if (o.hood) {
    ctx.save(); ctx.translate(120, -100); ctx.rotate(-o.hood * 1.05);
    fillRR(ctx, 0, -9, 88, 14, 6, mix(o.color || '#C9CED8', '#000', .15)); ctx.restore();
  }
}

// Газель (V4)
function gazelle(ctx, o = {}) {
  groundShadow(ctx, 300);
  const wr = o.wheelRot || 0, bob = o.bounce ? -Math.abs(o.bounce) : 0;
  ctx.save(); ctx.translate(0, bob);
  const body = o.color || '#F4F1EA';
  // жүк бөлімі (тент)
  ctx.beginPath(); ctx.moveTo(-270, -34); ctx.lineTo(-270, -214); ctx.quadraticCurveTo(-270, -232, -252, -232); ctx.lineTo(70, -232); ctx.lineTo(70, -34); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -232, 0, -34, [[0, '#fff'], [.5, body], [1, mix(body, '#000', .2)]]); ctx.fill();
  // тент қабырғасы
  ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = 3; for (let x = -240; x < 60; x += 46) { ctx.beginPath(); ctx.moveTo(x, -226); ctx.lineTo(x, -42); ctx.stroke(); }
  // жолақ + Tasu
  if (!o.plain) { ctx.fillStyle = C.yellow; ctx.fillRect(-270, -92, 340, 34); ctx.fillStyle = C.ink; ctx.fillRect(-270, -60, 340, 6);
  if (IMG.logo) ctx.drawImage(IMG.logo, -190, -190, 74, 91);
  txt(ctx, 'Tasu', -100, -152, 52, C.ink, { w: 900, a: 'left' }); } else { ctx.fillStyle = '#2F6FD0'; ctx.fillRect(-270, -92, 340, 20); }
  // кабина
  ctx.beginPath(); ctx.moveTo(76, -34); ctx.lineTo(76, -176); ctx.quadraticCurveTo(80, -200, 106, -204); ctx.lineTo(166, -204);
  ctx.quadraticCurveTo(196, -202, 214, -150); ctx.lineTo(244, -100); ctx.quadraticCurveTo(262, -92, 262, -70); ctx.lineTo(262, -34); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -204, 0, -34, [[0, '#fff'], [.6, '#EDEFF3'], [1, '#B8BEC9']]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(96, -188); ctx.lineTo(164, -188); ctx.quadraticCurveTo(184, -188, 196, -148); ctx.lineTo(222, -104); ctx.lineTo(96, -104); ctx.closePath();
  ctx.fillStyle = glassGrad(ctx, -188, -100); ctx.fill();
  fillRR(ctx, 106, -92, 30, 7, 3, 'rgba(0,0,0,.35)');
  fillRR(ctx, 248, -58, 24, 26, 8, '#2b2f36'); fillRR(ctx, -280, -52, 22, 20, 7, '#2b2f36');
  ctx.fillStyle = '#0d0f13'; circ(ctx, -170, -38, 48); ctx.fill(); circ(ctx, 170, -38, 48); ctx.fill();
  ctx.restore();
  wheel(ctx, -170, -38 + bob * .2, 40, wr); wheel(ctx, 170, -38 + bob * .2, 40, wr);
  if (o.beam) { headBeam(ctx, 256, -72, 440, 120, o.beam); lampGlow(ctx, 254, -72, 70, 'rgba(255,240,180,.9)', o.beam); }
  circ(ctx, 252, -72, 9, '#FFF3C8'); circ(ctx, -274, -72, 7, '#a21c1c');
}

// Эвакуатор: cab + тіркеме платформа; o.tilt 0..1; o.slide 0..1; o.beacon (сек); load — платформадағы заттың сызу функциясы
function towTruck(ctx, o = {}) {
  groundShadow(ctx, 360);
  const wr = o.wheelRot || 0, bob = o.bounce ? -Math.abs(o.bounce) : 0;
  ctx.save(); ctx.translate(0, bob);
  const col = o.color || '#F28C1E';
  // шасси
  fillRR(ctx, -330, -66, 600, 22, 8, '#2a2f38');
  // платформа (еңкейеді)
  ctx.save(); ctx.translate(40, -92); ctx.rotate(-(o.tilt || 0) * .21); ctx.translate(-(o.slide || 0) * 70, 0);
  fillRR(ctx, -370, 0, 420, 22, 6, '#3b414c');
  fillRR(ctx, -372, -8, 424, 14, 5, '#8E96A3');
  ctx.fillStyle = C.yellow; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-364 + i * 52, -8); ctx.lineTo(-346 + i * 52, -8); ctx.lineTo(-358 + i * 52, 6); ctx.lineTo(-376 + i * 52, 6); ctx.closePath(); ctx.fill(); }
  if (o.load) { ctx.save(); ctx.translate(-170 + (o.loadX || 0), -8); o.load(ctx); ctx.restore(); }
  // борт тірегі
  fillRR(ctx, 40, -40, 12, 44, 5, '#2a2f38');
  ctx.restore();
  // кабина
  ctx.beginPath(); ctx.moveTo(60, -62); ctx.lineTo(60, -222); ctx.quadraticCurveTo(62, -246, 90, -250); ctx.lineTo(176, -250);
  ctx.quadraticCurveTo(206, -248, 222, -196); ctx.lineTo(244, -130); ctx.quadraticCurveTo(272, -124, 272, -96); ctx.lineTo(272, -62); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -250, 0, -62, [[0, mix(col, '#fff', .25)], [.5, col], [1, mix(col, '#000', .3)]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(80, -232); ctx.lineTo(172, -232); ctx.quadraticCurveTo(194, -232, 206, -192); ctx.lineTo(226, -136); ctx.lineTo(80, -136); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -232, -136); ctx.fill();
  fillRR(ctx, 92, -120, 34, 8, 4, 'rgba(0,0,0,.3)');
  ctx.fillStyle = C.ink; ctx.fillRect(60, -104, 214, 8);
  fillRR(ctx, 262, -82, 26, 30, 8, '#2b2f36');
  // маяк
  fillRR(ctx, 110, -262, 70, 12, 4, '#222'); const on = Math.sin((o.beacon || 0) * 14) > 0;
  fillRR(ctx, 120, -276, 50, 16, 7, on ? '#ffb020' : '#8a5a10');
  ctx.restore && 0;
  ctx.restore();
  if (o.beacon !== undefined) { const on2 = Math.sin(o.beacon * 14) > 0; if (on2) lampGlow(ctx, 145, -270 + bob, 150, 'rgba(255,170,20,.85)'); }
  // доңғалақтар
  [-250, -130, 150].forEach((x, i) => { ctx.fillStyle = '#0d0f13'; ctx.beginPath(); ctx.arc(x, -42 + bob, 52, Math.PI, 0); ctx.fill(); });
  [-250, -130, 150].forEach(x => wheel(ctx, x, -42 + bob * .2, 44, wr));
  if (o.beam) { headBeam(ctx, 282, -78, 460, 120, o.beam); lampGlow(ctx, 280, -76, 80, 'rgba(255,240,180,.9)', o.beam); }
  circ(ctx, 278, -76, 10, '#FFF3C8');
}

// Су сорғыш машина (ассенизатор); o.hose: {x,y} (жергілікті), o.suck (сек) — сорылу анимациясы
function vacTruck(ctx, o = {}) {
  groundShadow(ctx, 360);
  const wr = o.wheelRot || 0, bob = o.bounce ? -Math.abs(o.bounce) : 0;
  ctx.save(); ctx.translate(0, bob);
  fillRR(ctx, -330, -66, 600, 22, 8, '#2a2f38');
  // цистерна
  const tank = lg(ctx, 0, -230, 0, -70, [[0, '#ffffff'], [.35, '#D9E8F7'], [1, '#6F8FB5']]);
  rr(ctx, -330, -226, 360, 152, 76); ctx.fillStyle = tank; ctx.fill();
  ctx.save(); rr(ctx, -330, -226, 360, 152, 76); ctx.clip();
  ctx.fillStyle = C.blue; ctx.fillRect(-340, -150, 380, 26); ctx.fillStyle = C.yellow; ctx.fillRect(-340, -124, 380, 8);
  ctx.restore();
  txt(ctx, 'Tasu', -150, -188, 46, C.blue, { w: 900 });
  fillRR(ctx, -170, -238, 60, 16, 6, '#5d6978'); // люк
  // кабина
  const col = '#2F6FD0';
  ctx.beginPath(); ctx.moveTo(60, -62); ctx.lineTo(60, -214); ctx.quadraticCurveTo(62, -238, 90, -242); ctx.lineTo(176, -242);
  ctx.quadraticCurveTo(206, -240, 222, -190); ctx.lineTo(244, -128); ctx.quadraticCurveTo(272, -122, 272, -94); ctx.lineTo(272, -62); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -242, 0, -62, [[0, mix(col, '#fff', .25)], [.5, col], [1, mix(col, '#000', .3)]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(80, -224); ctx.lineTo(172, -224); ctx.quadraticCurveTo(194, -224, 206, -186); ctx.lineTo(226, -134); ctx.lineTo(80, -134); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -224, -134); ctx.fill();
  fillRR(ctx, 92, -118, 34, 8, 4, 'rgba(0,0,0,.3)'); fillRR(ctx, 262, -80, 26, 30, 8, '#2b2f36');
  ctx.restore();
  [-250, -130, 150].forEach(x => { ctx.fillStyle = '#0d0f13'; ctx.beginPath(); ctx.arc(x, -42 + bob, 52, Math.PI, 0); ctx.fill(); });
  [-250, -130, 150].forEach(x => wheel(ctx, x, -42 + bob * .2, 44, wr));
  // шланг
  if (o.hose) {
    const sx = -318, sy = -120 + bob, ex = o.hose.x, ey = o.hose.y;
    const cx1 = sx - 90, cy1 = sy + 30, cx2 = ex + (o.hose.bend ?? 140), cy2 = ey - 160;
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#1a1e25'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey); ctx.stroke();
    ctx.strokeStyle = '#3a414d'; ctx.lineWidth = 22; ctx.stroke();
    // сорылу жолақтары
    ctx.strokeStyle = 'rgba(120,200,255,.85)'; ctx.lineWidth = 10; ctx.setLineDash([22, 34]); ctx.lineDashOffset = ((o.suck || 0) * 260) % 56; ctx.stroke(); ctx.setLineDash([]);
    // құбыр ұшы
    ctx.translate(ex, ey); ctx.rotate(o.hose.endRot ?? 1.2); fillRR(ctx, -16, -6, 48, 34, 8, '#8E96A3'); fillRR(ctx, 24, -2, 14, 26, 5, '#5d6978');
    ctx.restore();
  }
  if (o.beam) { headBeam(ctx, 282, -78, 460, 120, o.beam); lampGlow(ctx, 280, -76, 80, 'rgba(255,240,180,.9)', o.beam); }
  circ(ctx, 278, -76, 10, '#FFF3C8');
}

// Шағын көлік «иконкасы» (картадағы/торлардағы)
function vehicleIcon(ctx, type, s, o = {}) {
  ctx.save(); ctx.scale(s, s);
  const bw = 0;
  if (type === 'taxi') sedan(ctx, { color: C.yellow, sign: 'taxi', wheelRot: o.rot || 0 });
  else if (type === 'umay') sedan(ctx, { color: C.umay, sign: 'umay', wheelRot: o.rot || 0 });
  else if (type === 'delivery') { sedan(ctx, { color: '#e9edf2', wheelRot: o.rot || 0 }); ctx.save(); ctx.translate(-20, -178); fillRR(ctx, -40, -34, 90, 52, 10, C.yellow); fillRR(ctx, -40, -34, 90, 52, 10); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.fillStyle = C.ink; ctx.fillRect(-4, -34, 8, 52); ctx.restore(); }
  else if (type === 'gazelle') gazelle(ctx, { wheelRot: o.rot || 0 });
  else if (type === 'tow') towTruck(ctx, { wheelRot: o.rot || 0, beacon: o.t || 0, load: o.load });
  else if (type === 'vac') vacTruck(ctx, { wheelRot: o.rot || 0 });
  else if (type === 'kamaz') kamaz(ctx, { wheelRot: o.rot || 0 });
  else if (type === 'crane') crane(ctx, { wheelRot: o.rot || 0, boom: o.boom ?? .6 });
  else if (type === 'excavator') excavator(ctx, { arm: o.arm ?? .5, t: o.t || 0 });
  ctx.restore();
}

function kamaz(ctx, o = {}) {
  groundShadow(ctx, 330);
  const wr = o.wheelRot || 0, col = '#E8A800';
  fillRR(ctx, -320, -64, 600, 22, 8, '#2a2f38');
  // кузов
  ctx.beginPath(); ctx.moveTo(-320, -76); ctx.lineTo(-320, -210); ctx.lineTo(40, -210); ctx.lineTo(40, -76); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -210, 0, -76, [[0, '#6F7A8C'], [1, '#434B59']]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 5; for (let x = -290; x < 40; x += 52) { ctx.beginPath(); ctx.moveTo(x, -202); ctx.lineTo(x, -84); ctx.stroke(); }
  // кабина
  ctx.beginPath(); ctx.moveTo(58, -64); ctx.lineTo(58, -216); ctx.quadraticCurveTo(60, -246, 92, -250); ctx.lineTo(178, -250); ctx.quadraticCurveTo(206, -248, 222, -190); ctx.lineTo(246, -126); ctx.quadraticCurveTo(278, -122, 278, -94); ctx.lineTo(278, -64); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -250, 0, -64, [[0, mix(col, '#fff', .3)], [.5, col], [1, mix(col, '#000', .3)]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(78, -230); ctx.lineTo(172, -230); ctx.quadraticCurveTo(194, -230, 206, -190); ctx.lineTo(228, -134); ctx.lineTo(78, -134); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -230, -134); ctx.fill();
  [-250, -150, 150].forEach(x => { ctx.fillStyle = '#0d0f13'; ctx.beginPath(); ctx.arc(x, -42, 52, Math.PI, 0); ctx.fill(); });
  [-250, -150, 150].forEach(x => wheel(ctx, x, -42, 44, wr));
}
function crane(ctx, o = {}) {
  groundShadow(ctx, 330);
  const wr = o.wheelRot || 0, col = '#E8A800';
  fillRR(ctx, -320, -64, 600, 24, 8, '#2a2f38'); fillRR(ctx, -300, -108, 330, 48, 8, '#4b5361');
  ctx.beginPath(); ctx.moveTo(58, -64); ctx.lineTo(58, -200); ctx.quadraticCurveTo(60, -226, 92, -230); ctx.lineTo(170, -230); ctx.quadraticCurveTo(200, -228, 214, -180); ctx.lineTo(240, -120); ctx.quadraticCurveTo(278, -116, 278, -90); ctx.lineTo(278, -64); ctx.closePath();
  ctx.fillStyle = lg(ctx, 0, -230, 0, -64, [[0, mix(col, '#fff', .3)], [.5, col], [1, mix(col, '#000', .3)]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(78, -212); ctx.lineTo(166, -212); ctx.quadraticCurveTo(188, -212, 200, -176); ctx.lineTo(220, -128); ctx.lineTo(78, -128); ctx.closePath(); ctx.fillStyle = glassGrad(ctx, -212, -128); ctx.fill();
  // стрела
  ctx.save(); ctx.translate(-180, -120); ctx.rotate(-o.boom * 1.1 - .1);
  fillRR(ctx, -20, -16, 440, 32, 8, col); fillRR(ctx, -20, -16, 440, 32, 8); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke();
  fillRR(ctx, 120, -9, 320, 18, 6, '#c68a00');
  ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(430, 0); ctx.lineTo(430, 140); ctx.stroke(); fillRR(ctx, 416, 140, 28, 26, 6, '#222');
  ctx.restore();
  [-250, -150, 150].forEach(x => { ctx.fillStyle = '#0d0f13'; ctx.beginPath(); ctx.arc(x, -42, 52, Math.PI, 0); ctx.fill(); });
  [-250, -150, 150].forEach(x => wheel(ctx, x, -42, 44, wr));
}
function excavator(ctx, o = {}) {
  groundShadow(ctx, 260);
  const col = '#F2B01E';
  // гусеница
  fillRR(ctx, -190, -64, 380, 64, 32, '#1c1f26'); ctx.strokeStyle = '#3a404b'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const x = -170 + i * 31 + ((o.t || 0) * 60 % 31); if (x < 170) { ctx.beginPath(); ctx.moveTo(x, -62); ctx.lineTo(x, -2); ctx.stroke(); } }
  [-140, 0, 140].forEach(x => circ(ctx, x, -32, 22, '#555d6b'));
  // платформа және кабина
  fillRR(ctx, -170, -112, 330, 52, 10, col); fillRR(ctx, -170, -112, 140, 124, 10, col);
  fillRR(ctx, -150, -176, 130, 88, 12, col); fillRR(ctx, -134, -164, 96, 62, 8, glassGrad(ctx, -164, -100));
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.stroke();
  // жебе (arm)
  ctx.save(); ctx.translate(60, -100);
  ctx.rotate(-.55 - o.arm * .3); fillRR(ctx, 0, -18, 230, 36, 12, col); ctx.translate(222, 0);
  ctx.rotate(.95 + o.arm * .5); fillRR(ctx, -10, -14, 190, 28, 12, '#d89a10'); ctx.translate(180, 0);
  ctx.rotate(.9); ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(70, 4); ctx.lineTo(60, 44); ctx.lineTo(-20, 22); ctx.closePath(); ctx.fillStyle = '#7a828f'; ctx.fill();
  ctx.restore();
}

/* ================= КЕЙІПКЕРЛЕР (алдынан, табан y=0) ================= */
const SKIN = ['#F1C7A0', '#E0A877', '#C98B5E', '#8D5A3B'];
function limb(ctx, x0, y0, x1, y1, w, col) {
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
function arm2(ctx, sx, sy, ang1, ang2, l1, l2, w, sleeve, skin) {
  const ex = sx + Math.sin(ang1) * l1, ey = sy + Math.cos(ang1) * l1;
  const hx = ex + Math.sin(ang2) * l2, hy = ey + Math.cos(ang2) * l2;
  limb(ctx, sx, sy, ex, ey, w, sleeve); limb(ctx, ex, ey, hx, hy, w * .9, skin); circ(ctx, hx, hy, w * .62, skin);
  return { x: hx, y: hy };
}
// o: skin, hair, hairCol, shirt, pants, mood, look{x,y}, blink(0..1), la:{a1,a2}, ra:{a1,a2}, sit, lean, phone, cap, lashes
function person(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const skin = o.skin || SKIN[1], shirt = o.shirt || C.blue, pants = o.pants || '#2b3447', hairc = o.hairCol || '#1b1410';
  const sit = o.sit || 0, bob = o.bob || 0;
  ctx.translate(0, bob);
  // аяқтар
  if (!sit) { limb(ctx, -20, -126, -22, -16, 34, pants); limb(ctx, 20, -126, 22, -16, 34, pants); fillRR(ctx, -44, -18, 44, 18, 9, '#171a20'); fillRR(ctx, 0, -18, 44, 18, 9, '#171a20'); }
  else { limb(ctx, -20, -126, -30, -118, 34, pants); limb(ctx, 20, -126, 30, -118, 34, pants); limb(ctx, -30, -118, -28, -34, 30, pants); limb(ctx, 30, -118, 32, -34, 30, pants); fillRR(ctx, -50, -36, 44, 18, 9, '#171a20'); fillRR(ctx, 8, -36, 44, 18, 9, '#171a20'); }
  ctx.save(); ctx.rotate((o.lean || 0));
  // дене
  ctx.beginPath(); ctx.moveTo(-50, -236); ctx.quadraticCurveTo(-58, -170, -46, -122); ctx.lineTo(46, -122); ctx.quadraticCurveTo(58, -170, 50, -236); ctx.quadraticCurveTo(0, -250, -50, -236); ctx.closePath();
  ctx.fillStyle = lg(ctx, -50, -240, 50, -120, [[0, mix(shirt, '#fff', .15)], [1, mix(shirt, '#000', .18)]]); ctx.fill();
  if (o.vest) { ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(-34, -240); ctx.lineTo(-10, -240); ctx.lineTo(-12, -124); ctx.lineTo(-44, -124); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(34, -240); ctx.lineTo(10, -240); ctx.lineTo(12, -124); ctx.lineTo(44, -124); ctx.closePath(); ctx.fill(); }
  // мойын және бас
  fillRR(ctx, -12, -262, 24, 28, 8, skin);
  const hy = -306;
  // шаш (артқы)
  if (o.hair === 'long') { rr(ctx, -56, hy - 30, 112, 130, 50); ctx.fillStyle = hairc; ctx.fill(); }
  // құлақ
  circ(ctx, -50, hy + 4, 11, skin); circ(ctx, 50, hy + 4, 11, skin);
  // бет
  ctx.beginPath(); ctx.ellipse(0, hy, 50, 54, 0, 0, TAU); ctx.fillStyle = lg(ctx, 0, hy - 54, 0, hy + 54, [[0, mix(skin, '#fff', .1)], [1, mix(skin, '#000', .1)]]); ctx.fill();
  // шаш
  if (o.hair === 'long') { ctx.beginPath(); ctx.moveTo(-54, hy + 6); ctx.quadraticCurveTo(-60, hy - 60, 0, hy - 60); ctx.quadraticCurveTo(60, hy - 60, 54, hy + 6); ctx.quadraticCurveTo(30, hy - 24, 0, hy - 30); ctx.quadraticCurveTo(-30, hy - 24, -54, hy + 6); ctx.fillStyle = hairc; ctx.fill(); }
  else if (o.hair !== 'none') { ctx.beginPath(); ctx.moveTo(-52, hy - 6); ctx.quadraticCurveTo(-56, hy - 62, 0, hy - 60); ctx.quadraticCurveTo(56, hy - 62, 52, hy - 6); ctx.quadraticCurveTo(34, hy - 30, 0, hy - 34); ctx.quadraticCurveTo(-34, hy - 30, -52, hy - 6); ctx.fillStyle = hairc; ctx.fill(); }
  if (o.cap) { ctx.beginPath(); ctx.moveTo(-54, hy - 14); ctx.quadraticCurveTo(-56, hy - 70, 0, hy - 68); ctx.quadraticCurveTo(56, hy - 70, 54, hy - 14); ctx.closePath(); ctx.fillStyle = o.cap; ctx.fill(); fillRR(ctx, -4, hy - 24, 76, 12, 6, mix(o.cap, '#000', .2)); }
  // көз
  const lk = o.look || { x: 0, y: 0 }, bl = o.blink || 0, mood = o.mood || 'smile';
  const eyeH = (mood === 'shock' ? 20 : mood === 'sleepy' ? 7 : 15) * (1 - bl * .92);
  [-19, 19].forEach(ex => {
    ctx.beginPath(); ctx.ellipse(ex, hy - 2, 11, eyeH, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
    if (eyeH > 3) { circ(ctx, ex + lk.x * 4, hy - 2 + lk.y * 4, mood === 'shock' ? 4.2 : 6, '#1b1410'); circ(ctx, ex + lk.x * 4 + 2, hy - 4 + lk.y * 4, 1.8, '#fff'); }
    if (o.lashes) { ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex + (ex < 0 ? -10 : 10), hy - 9); ctx.lineTo(ex + (ex < 0 ? -15 : 15), hy - 15); ctx.stroke(); }
  });
  // қас
  ctx.strokeStyle = hairc; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const bw = mood === 'worry' ? [-.35, .35] : mood === 'angry' ? [.4, -.4] : mood === 'shock' ? [-.15, .15] : [0, 0];
  const byy = mood === 'shock' ? -34 : -26;
  ctx.beginPath(); ctx.moveTo(-31, hy + byy + bw[0] * 14); ctx.lineTo(-8, hy + byy - bw[0] * 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(31, hy + byy + bw[1] * -14); ctx.lineTo(8, hy + byy - bw[1] * -14); ctx.stroke();
  // ауыз
  ctx.strokeStyle = '#6a2a1f'; ctx.lineWidth = 4.5; ctx.fillStyle = '#6a2a1f';
  const my = hy + 28, mo = o.mouth ?? 0;
  if (mood === 'smile') { ctx.beginPath(); ctx.arc(0, my - 8, 20, .25, Math.PI - .25); ctx.stroke(); }
  else if (mood === 'big') { ctx.beginPath(); ctx.moveTo(-22, my - 8); ctx.quadraticCurveTo(0, my + 26, 22, my - 8); ctx.closePath(); ctx.fillStyle = '#5a1d14'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-16, my - 8, 32, 6); }
  else if (mood === 'worry') { ctx.beginPath(); ctx.arc(0, my + 10, 15, Math.PI + .3, -.3); ctx.stroke(); }
  else if (mood === 'shock') { ctx.beginPath(); ctx.ellipse(0, my + 2, 12, 16 + mo * 4, 0, 0, TAU); ctx.fill(); }
  else if (mood === 'smirk') { ctx.beginPath(); ctx.moveTo(-14, my); ctx.quadraticCurveTo(6, my + 10, 22, my - 6); ctx.stroke(); }
  else if (mood === 'angry') { ctx.beginPath(); ctx.moveTo(-16, my + 6); ctx.lineTo(16, my + 6); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-12, my); ctx.lineTo(12, my); ctx.stroke(); }
  if (o.blush) { circ(ctx, -34, hy + 18, 9, 'rgba(255,90,90,.25)'); circ(ctx, 34, hy + 18, 9, 'rgba(255,90,90,.25)'); }
  // қолдар
  const la = o.la || { a1: .25, a2: .1 }, ra = o.ra || { a1: -.25, a2: -.1 };
  const lh = arm2(ctx, -52, -228, la.a1, la.a2, 62, 58, 28, shirt, skin);
  const rh = arm2(ctx, 52, -228, ra.a1, ra.a2, 62, 58, 28, shirt, skin);
  ctx.restore();
  ctx.restore();
  return { lh, rh };
}

/* ================= ТЕЛЕФОН ================= */
const PW = 460, PH = 1000; // экранның логикалық өлшемі
function phone(ctx, cx, cy, s, rot, draw, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot || 0); ctx.scale(s, s);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 0, 0, 100, 760, [[0, `rgba(255,198,26,${o.glow})`], [1, 'rgba(255,198,26,0)']]); ctx.fillRect(-800, -900, 1600, 1800); ctx.restore(); }
  shadow(ctx, 60 * s, 'rgba(0,0,0,.45)', 30 * s);
  fillRR(ctx, -PW / 2 - 16, -PH / 2 - 16, PW + 32, PH + 32, 74, '#0b0d12'); noShadow(ctx);
  fillRR(ctx, -PW / 2 - 16, -PH / 2 - 16, PW + 32, PH + 32, 74); ctx.lineWidth = 3; ctx.strokeStyle = '#3b414d'; ctx.stroke();
  fillRR(ctx, PW / 2 + 14, -170, 6, 90, 3, '#262a33');
  ctx.save(); rr(ctx, -PW / 2, -PH / 2, PW, PH, 58); ctx.clip(); ctx.translate(-PW / 2, -PH / 2);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH);
  draw(ctx, PW, PH);
  // құрсау (dynamic island)
  fillRR(ctx, PW / 2 - 52, 16, 104, 30, 15, '#05070a');
  // жылтыр
  ctx.globalAlpha = .08; ctx.fillStyle = lg(ctx, 0, 0, PW, PH * .6, [[0, '#fff'], [.5, 'rgba(255,255,255,0)']]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(PW * .8, 0); ctx.lineTo(0, PH * .55); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* ================= ФОНДАР ================= */
function skyNight(ctx, t = 0) {
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, '#070B1A'], [.55, '#14204A'], [1, '#2A2F5E']]); ctx.fillRect(0, 0, W, H);
}
function stars(ctx, t, n = 90, yMax = H * .5) {
  for (let i = 0; i < n; i++) { const x = rnd(i, 1) * W, y = rnd(i, 2) * yMax, r = .8 + rnd(i, 3) * 2.2, tw = .5 + .5 * Math.sin(t * (1.5 + rnd(i, 4) * 3) + i); ctx.globalAlpha = .35 + tw * .65; circ(ctx, x, y, r, '#fff'); } ctx.globalAlpha = 1;
}
const _skyL = {};
function skylineLayout(seed, n = 600) {
  if (_skyL[seed]) return _skyL[seed];
  const arr = []; let x = -40;
  for (let i = 0; i < n; i++) { const w = 70 + rnd(i, seed) * 110; arr.push({ i, x, w, hh: rnd(i, seed + 1) }); x += w + 4 + rnd(i, seed + 2) * 12; }
  return (_skyL[seed] = arr);
}
// scroll — бүкіл қабат ығысуы (px); құрылыстар индексі бойынша тұрақты
function skyline(ctx, base, seed, minH, maxH, col, win = 0, scroll = 0, wcol = '255,214,120') {
  const L = skylineLayout(seed);
  for (const b of L) {
    const x = b.x - scroll; if (x > W + 30) break; if (x + b.w < -30) continue;
    const h = minH + b.hh * (maxH - minH);
    ctx.fillStyle = col; ctx.fillRect(x, base - h, b.w, h + 600);
    if (win) for (let wy = base - h + 22, r = 0; wy < base - 16; wy += 34, r++) for (let wx = 12, c = 0; wx < b.w - 16; wx += 26, c++) {
      const rr_ = rnd(b.i * 97 + r * 13 + c, seed + 7); if (rr_ < .38) { ctx.fillStyle = `rgba(${wcol},${win * (.45 + .55 * rnd(b.i + r * 5 + c * 3, seed + 5))})`; ctx.fillRect(x + wx, wy, 11, 16); }
    }
  }
}
function hills(ctx, base, amp, col, seed, off = 0) {
  ctx.beginPath(); ctx.moveTo(-10, H); for (let x = -10; x <= W + 10; x += 20) { const y = base - amp * (.5 + .5 * Math.sin((x + off) * .004 + seed) * Math.cos((x + off) * .0017 + seed * 2)); ctx.lineTo(x, y); } ctx.lineTo(W + 10, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
function road(ctx, y, h, t, speed = 0, col = '#23262e') {
  ctx.fillStyle = col; ctx.fillRect(-50, y, W + 100, h);
  ctx.fillStyle = lg(ctx, 0, y, 0, y + 30, [[0, 'rgba(255,255,255,.14)'], [1, 'rgba(255,255,255,0)']]); ctx.fillRect(-50, y, W + 100, 30);
  const off = (t * speed) % 140; ctx.fillStyle = '#e9e3c8';
  for (let x = -140 - off; x < W + 140; x += 140) ctx.fillRect(x, y + h * .55, 76, 10);
  ctx.fillStyle = '#b9b9b9'; ctx.fillRect(-50, y - 14, W + 100, 14);
}
function streetLamp(ctx, x, y, s, on = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(ctx, -7, -420, 14, 420, 5, '#2a2f3a'); ctx.beginPath(); ctx.moveTo(0, -420); ctx.quadraticCurveTo(0, -460, 60, -460); ctx.lineWidth = 12; ctx.strokeStyle = '#2a2f3a'; ctx.stroke();
  fillRR(ctx, 40, -466, 54, 16, 8, '#40495a');
  if (on) { lampGlow(ctx, 68, -450, 240, 'rgba(255,214,120,.8)', on); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= .35 * on; ctx.fillStyle = lg(ctx, 0, -450, 0, 0, [[0, 'rgba(255,214,120,.9)'], [1, 'rgba(255,214,120,0)']]); ctx.beginPath(); ctx.moveTo(52, -450); ctx.lineTo(84, -450); ctx.lineTo(180, 0); ctx.lineTo(-44, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function rain(ctx, t, n, speed = 1800, len = 40, a = .35, wind = .25) {
  ctx.save(); ctx.strokeStyle = `rgba(200,225,255,${a})`; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x0 = rnd(i, 7) * (W + 400) - 200, ph = rnd(i, 8); const y = ((t * speed * (.7 + rnd(i, 9) * .6) + ph * (H + 200)) % (H + 200)) - 100; const x = x0 + (y) * wind * -1 + 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * wind, y + len); ctx.stroke(); }
  ctx.restore();
}
function cloud(ctx, x, y, s, col = 'rgba(255,255,255,.9)') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 50, 0, TAU); ctx.arc(60, -16, 62, 0, TAU); ctx.arc(130, 0, 46, 0, TAU); ctx.rect(0, 0, 130, 46); ctx.fill(); ctx.restore();
}

// Diegetic HUD, all drawn on the hud canvas in 1280x800 stage space:
// chase instruments + the seed-or-save decision, wooden cockpit dash
// with brass gauges and a taped cell chart, the dawn ledger board, and
// the debrief recorder with pick-1-of-3 refits.
import { DAWNS, FIELDS, CREW, REFITS, RAIN_CELLS, MEDALS, DRY_DAYS } from '../campaign/10-dawns-36-fields.js';

const INK = '#fff6e6', DIM = '#cdbfa4', GOLD = '#f2b83a', TEAL = '#37e0c8',
  RED = '#ff7a5c', GREEN = '#8fe388', PANEL = 'rgba(24,30,34,0.86)',
  PANEL2 = 'rgba(34,42,46,0.88)', LINE = 'rgba(255,220,170,0.35)';

function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function panel(g, x, y, w, h, fill = PANEL) {
  rr(g, x, y, w, h, 14); g.fillStyle = fill; g.fill();
  g.strokeStyle = LINE; g.lineWidth = 1.6; g.stroke();
}
function txt(g, s, x, y, size, color = INK, weight = 700, align = 'left', font = 'system-ui, sans-serif') {
  g.fillStyle = color; g.font = `${weight} ${size}px ${font}`;
  g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y);
}
function chip(g, s, x, y, bg, fg = '#17201c') {
  g.font = '800 15px system-ui, sans-serif';
  const w = g.measureText(s).width + 22;
  rr(g, x, y, w, 26, 8); g.fillStyle = bg; g.fill();
  txt(g, s, x + w / 2, y + 19, 15, fg, 800, 'center');
  return w;
}
function bar(g, x, y, w, frac, color) {
  rr(g, x, y, w, 9, 4); g.fillStyle = 'rgba(255,255,255,0.16)'; g.fill();
  rr(g, x, y, Math.max(9, w * Math.min(1, frac)), 9, 4); g.fillStyle = color; g.fill();
}

export function drawChaseHud(g, s) {
  g.clearRect(0, 0, 1280, 800);
  // Title block, top centre, clear of the cloud tower.
  g.shadowColor = 'rgba(30,40,60,0.65)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
  txt(g, 'CLOUD SHEPHERD', 640, 46, 40, INK, 900, 'center');
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  rr(g, 318, 52, 644, 28, 14); g.fillStyle = 'rgba(24,30,34,0.72)'; g.fill();
  txt(g, 'DAWN 7 OF 10 · CELL A REBUILT OVERNIGHT · 41 DRY DAYS',
    640, 72, 16.5, '#ffe1ae', 800, 'center');
  // Heading tape.
  panel(g, 470, 84, 340, 42);
  
  for (let i = -4; i <= 4; i++) {
    const x = 640 + i * 34;
    g.strokeStyle = DIM; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, 118); g.lineTo(x, i === 0 ? 104 : 111); g.stroke();
    if (i !== 0 && Math.abs(i) % 2 === 0) txt(g, String(((s.hdg + i * 10) % 360 + 360) % 360).padStart(3, '0'), x, 100, 12, DIM, 700, 'center');
  }
  rr(g, 606, 88, 68, 34, 6); g.strokeStyle = GOLD; g.lineWidth = 2.4; g.stroke();
  txt(g, String(s.hdg).padStart(3, '0'), 640, 114, 25, INK, 900, 'center');
  txt(g, 'CRS 038', 758, 112, 15, TEAL, 800);

  // Left: speed + the decision that is the whole game.
  panel(g, 18, 92, 252, 118);
  txt(g, 'SPEED', 36, 122, 16, DIM, 800);
  chip(g, 'SEED BAND', 152, 100, GREEN);
  txt(g, String(s.speed), 34, 186, 62, INK, 900);
  txt(g, 'KT', 132, 186, 24, DIM, 800);
  txt(g, 'REF 62 · SEED 78–92 · STALL 54', 36, 202, 13.5, DIM, 700);

  panel(g, 18, 224, 318, 196);
  txt(g, 'CELL A IS RIPE', 36, 254, 21, RED, 900);
  txt(g, `${s.decisionSec} s`, 318, 254, 19, INK, 800, 'right');
  rr(g, 32, 266, 290, 62, 10); g.fillStyle = 'rgba(55,224,200,0.14)'; g.fill();
  g.strokeStyle = TEAL; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.arc(58, 297, 15, 0, 7); g.fillStyle = GREEN; g.fill();
  txt(g, '1', 58, 304, 18, '#17201c', 900, 'center');
  txt(g, 'SEED IT NOW', 84, 294, 20, INK, 900);
  txt(g, 'AUTO 8 s', 310, 294, 13, GOLD, 800, 'right');
  txt(g, 'Rain on Vallo Wheat + Canal Bottom', 84, 316, 14, DIM, 600);
  rr(g, 32, 338, 290, 62, 10); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fill();
  g.strokeStyle = LINE; g.lineWidth = 1.6; g.stroke();
  g.beginPath(); g.arc(58, 369, 15, 0, 7); g.fillStyle = GOLD; g.fill();
  txt(g, '2', 58, 376, 18, '#17201c', 900, 'center');
  txt(g, 'SAVE THE SALT', 84, 366, 20, INK, 900);
  txt(g, 'Cell drifts to the pans · Petar rings dry again', 84, 388, 14, DIM, 600);

  // Right: altitude + hopper/airframe.
  panel(g, 1010, 92, 252, 118);
  txt(g, 'ALTITUDE', 1028, 122, 16, DIM, 800);
  txt(g, '↑ 640 FPM', 1244, 122, 16, GREEN, 800, 'right');
  txt(g, s.alt.toLocaleString('en-US'), 1026, 186, 54, INK, 900);
  txt(g, 'FT', 1206, 186, 24, DIM, 800);
  txt(g, 'BASE 3,100 · TOP 5,900 · AGL 2,840', 1028, 202, 13, DIM, 700);

  panel(g, 944, 224, 318, 196);
  txt(g, 'HOPPER + WING', 962, 254, 19, GOLD, 900);
  txt(g, 'STITCH HOLDS', 1244, 254, 13.5, GREEN, 800, 'right');
  // Little biplane diagram, spray plume under the boom.
  g.strokeStyle = GOLD; g.lineWidth = 5;
  g.beginPath(); g.moveTo(1010, 292); g.lineTo(1196, 292); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(1026, 322); g.lineTo(1180, 322); g.stroke();
  g.strokeStyle = RED; g.lineWidth = 7;
  g.beginPath(); g.moveTo(1103, 282); g.lineTo(1103, 340); g.stroke();
  txt(g, 'INES · SALT 84 KG', 1103, 312, 13, INK, 800, 'center');
  g.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 26; i++) {
    const px = 1030 + (i * 61) % 150, py = 332 + (i * 37) % 26;
    g.beginPath(); g.arc(px, py, 2.1, 0, 7); g.fill();
  }
  txt(g, 'SEED 84 kg · CELL A NEEDS 18 kg', 962, 386, 15.5, INK, 800);
  txt(g, 'FUEL 41 kg · BINGO 17 · STRIP +24', 962, 408, 15.5, DIM, 700);

  // Bottom corners + mini dash strip + footer rules.
  panel(g, 18, 646, 216, 96);
  txt(g, 'THROTTLE', 36, 674, 15, DIM, 800);
  txt(g, `${s.throttle}%`, 34, 720, 42, INK, 900);
  txt(g, '1,740 RPM', 140, 720, 16, DIM, 700);
  bar(g, 36, 728, 180, s.throttle / 100, TEAL);

  panel(g, 1046, 646, 216, 96);
  txt(g, 'WIND', 1064, 674, 15, DIM, 800);
  txt(g, 'NE 6 KT', 1062, 720, 38, INK, 900);
  txt(g, 'DRIFT NE · RAIN FALLS SW', 1064, 736, 12, DIM, 700);

  // Mini dashboard strip, centre bottom: six brass dials.
  rr(g, 400, 668, 480, 74, 16);
  const wood = g.createLinearGradient(0, 668, 0, 742);
  wood.addColorStop(0, '#7a4e2c'); wood.addColorStop(1, '#5a3820');
  g.fillStyle = wood; g.fill(); g.strokeStyle = '#3c2614'; g.lineWidth = 2; g.stroke();
  const dials = [['KT', s.speed, 160], ['ALT', s.alt / 100, 60], ['HDG', s.hdg, 360],
    ['RPM', 17.4, 30], ['SALT', 84, 120], ['VARIO', 6.4, 15]];
  dials.forEach(([label, val, max], i) => {
    const cx = 448 + i * 78, cy = 705;
    g.beginPath(); g.arc(cx, cy, 29, 0, 7); g.fillStyle = '#f6ecd8'; g.fill();
    g.strokeStyle = '#c9973a'; g.lineWidth = 4; g.stroke();
    const a = -2.35 + (val / max) * 4.7;
    g.strokeStyle = '#b83a2e'; g.lineWidth = 3.4;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 21, cy + Math.sin(a) * 21); g.stroke();
    txt(g, label, cx, cy + 24, 10.5, '#5a4632', 800, 'center');
  });

  g.fillStyle = 'rgba(16,20,22,0.92)'; g.fillRect(0, 756, 1280, 44);
  txt(g, '10 DAWNS · 36 FIELDS · 7 RAIN CELLS · 5 CREW · 31 REFITS · 47 MEDALS · 41 DRY DAYS',
    640, 776, 16, '#ffe1ae', 900, 'center');
  txt(g, '1/2 CHOOSE   W/S PITCH   A/D ROLL   Q/E RUDDER   SHIFT/CTRL THROTTLE   SPACE SEED   V FLAPS   C VIEW   M LEDGER',
    640, 794, 13.5, DIM, 700, 'center');
}

function gauge(g, cx, cy, r, label, frac, sub) {
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = '#f6ecd8'; g.fill();
  g.strokeStyle = '#c9973a'; g.lineWidth = 5; g.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = -2.35 + i * 0.47;
    g.strokeStyle = '#5a4632'; g.lineWidth = i % 5 === 0 ? 3 : 1.6;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * (r - 9), cy + Math.sin(a) * (r - 9));
    g.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
    g.stroke();
  }
  const a = -2.35 + Math.max(0, Math.min(1, frac)) * 4.7;
  g.strokeStyle = '#b83a2e'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * (r - 13), cy + Math.sin(a) * (r - 13)); g.stroke();
  g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fillStyle = '#33302c'; g.fill();
  txt(g, label, cx, cy + r - 12, 13, '#5a4632', 800, 'center');
  if (sub) txt(g, sub, cx, cy + r + 20, 14, INK, 800, 'center');
}

export function drawCockpitHud(g, s) {
  g.clearRect(0, 0, 1280, 800);
  // Windshield frame + pillars.
  g.fillStyle = '#22201e';
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(1280, 0); g.lineTo(1280, 452); g.lineTo(1218, 452);
  g.lineTo(1150, 66); g.lineTo(130, 66); g.lineTo(62, 452); g.lineTo(0, 452);
  g.closePath(); g.fill();
  panel(g, 330, 14, 620, 46, 'rgba(20,26,30,0.92)');
  txt(g, 'SHORT FINAL · VESSA STRIP 04 · 68 KT · SALT LOW, CELL SEEDED', 640, 45, 21, INK, 900, 'center');

  // Cracked glass, lower right — Tomas calls it the second chart.
  const cx = 1015, cy = 205;
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.7;
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * Math.PI * 2 + 0.4, len = 62 + (i % 3) * 34;
    g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len * 0.78); g.stroke();
  }
  for (const r of [34, 62, 92]) {
    g.beginPath(); g.arc(cx, cy, r, 0.3, 5.4); g.stroke();
  }
  g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fillStyle = '#ffffff'; g.fill();

  // Taped cell chart on the glass, left: Petar's handwriting.
  g.save(); g.translate(238, 252); g.rotate(-0.07);
  g.fillStyle = '#f2e6c8'; g.fillRect(-86, -104, 172, 208);
  g.fillStyle = 'rgba(240,220,170,0.85)'; g.fillRect(-40, -118, 80, 26);
  txt(g, 'CELL A — SEED', 0, -72, 17, '#4a3826', 900, 'center');
  txt(g, 'WEST OF THE TOWER', 0, -50, 14, '#4a3826', 800, 'center');
  g.strokeStyle = '#8a6a44'; g.lineWidth = 2;
  g.beginPath(); g.arc(0, 8, 42, 0, 7); g.stroke();
  g.beginPath(); g.arc(-16, -12, 24, 0, 7); g.stroke();
  g.strokeStyle = '#b83a2e'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-58, 52); g.lineTo(-24, 18); g.lineTo(6, 30); g.stroke();
  txt(g, 'rain falls SW →', 0, 78, 14, '#b83a2e', 800, 'center');
  txt(g, '— P.', 52, 98, 15, '#4a3826', 800, 'center');
  g.restore();

  // Wooden dash, lower half.
  const wood = g.createLinearGradient(0, 452, 0, 800);
  wood.addColorStop(0, '#8a5a34'); wood.addColorStop(0.5, '#74482a'); wood.addColorStop(1, '#5a3820');
  g.fillStyle = wood; g.fillRect(0, 452, 1280, 348);
  g.strokeStyle = 'rgba(60,38,20,0.55)'; g.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    g.beginPath(); g.moveTo(0, 492 + i * 46);
    for (let x = 0; x <= 1280; x += 80) g.lineTo(x, 492 + i * 46 + Math.sin(x / 140 + i) * 4);
    g.stroke();
  }
  txt(g, 'MAKE IT RAIN ON THE RIGHT FIELD', 26, 486, 16, '#ffdf9e', 900);
  gauge(g, 250, 566, 66, 'KNOTS', s.speed / 160);
  gauge(g, 392, 566, 66, 'ALT ×100', s.alt / 6000);
  gauge(g, 534, 566, 66, 'HEADING', s.hdg / 360);
  gauge(g, 250, 712, 56, 'RPM ×100', 0.58);
  gauge(g, 392, 712, 56, 'VARIO', 0.71);
  gauge(g, 534, 712, 56, 'SALT kg', 0.7, '84 kg');

  // Warning lamps.
  panel(g, 706, 492, 300, 128, 'rgba(24,30,34,0.9)');
  txt(g, 'WARNING', 856, 520, 16, DIM, 800, 'center');
  const lamps = [['SEED', GOLD, '#17201c'], ['STITCH', RED, '#fff'], ['FUEL', '#4a5258', DIM],
    ['HAIL', '#4a5258', DIM], ['GEAR', GOLD, '#17201c'], ['STALL', '#4a5258', DIM]];
  lamps.forEach(([label, bg, fg], i) => {
    const x = 724 + (i % 3) * 94, y = 532 + Math.floor(i / 3) * 42;
    rr(g, x, y, 84, 34, 8); g.fillStyle = bg; g.fill();
    txt(g, label, x + 42, y + 23, 15, fg, 900, 'center');
  });
  gauge(g, 772, 712, 48, 'FUEL L', 0.42, '21 kg');
  gauge(g, 902, 712, 48, 'FUEL R', 0.5, '20 kg');

  // Throttle + seed lever quadrant.
  panel(g, 1040, 492, 214, 288, 'rgba(24,30,34,0.9)');
  txt(g, 'THROTTLE', 1092, 524, 15, DIM, 800, 'center');
  txt(g, 'SEED GATE', 1196, 524, 15, DIM, 800, 'center');
  for (const [x, frac, label] of [[1092, 0.46, '46%'], [1196, 0.82, 'OPEN']]) {
    rr(g, x - 6, 544, 12, 168, 6); g.fillStyle = '#14181c'; g.fill();
    g.beginPath(); g.arc(x, 544 + (1 - frac) * 168, 19, 0, 7);
    g.fillStyle = '#f2e6c8'; g.fill(); g.strokeStyle = '#8a6a44'; g.lineWidth = 3; g.stroke();
    txt(g, label, x, 742, 17, INK, 900, 'center');
  }
  chip(g, 'SEEDED ✓', 1102, 748 - 0, GREEN);

  // Hands on the stick.
  g.strokeStyle = '#33302c'; g.lineWidth = 15; g.lineCap = 'round';
  g.beginPath(); g.moveTo(662, 800); g.lineTo(662, 716); g.stroke();
  for (const hx of [624, 700]) {
    g.fillStyle = '#c98a5e';
    rr(g, hx - 26, 700, 52, 66, 22); g.fill();
    g.strokeStyle = 'rgba(90,50,30,0.6)'; g.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      g.beginPath(); g.moveTo(hx - 22, 722 + i * 15); g.lineTo(hx + 22, 722 + i * 15); g.stroke();
    }
  }
  txt(g, 'INES VALLO · DAWN 7', 662, 792, 14, '#ffdf9e', 800, 'center');
}

export function drawLedger(g, s) {
  g.clearRect(0, 0, 1280, 800);
  const bg = g.createLinearGradient(0, 0, 0, 800);
  bg.addColorStop(0, '#17323e'); bg.addColorStop(1, '#0f2530');
  g.fillStyle = bg; g.fillRect(0, 0, 1280, 800);

  txt(g, 'VESSA VALLEY · THE DRY LEDGER', 44, 52, 17, GOLD, 900);
  txt(g, 'CLOUD SHEPHERD', 42, 106, 56, INK, 900);
  txt(g, 'DAWN 7 OF 10 · 3 DAWNS LEFT', 1236, 66, 24, INK, 900, 'right');
  txt(g, `${DRY_DAYS} DRY DAYS · ${FIELDS.length} FIELDS · ${RAIN_CELLS.length} CELLS · CREW ${CREW.length}`,
    1236, 96, 16, DIM, 800, 'right');

  // Dawn list: six rows, dawn 7 lit.
  DAWNS.slice(1, 7).forEach((d, i) => {
    const y = 132 + i * 74, active = d.n === 7;
    rr(g, 42, y, 650, 64, 12);
    g.fillStyle = active ? 'rgba(242,184,58,0.16)' : 'rgba(255,255,255,0.05)'; g.fill();
    g.strokeStyle = active ? GOLD : LINE; g.lineWidth = active ? 2.6 : 1.4; g.stroke();
    g.beginPath(); g.arc(78, y + 32, 17, 0, 7);
    g.fillStyle = d.n < 7 ? GREEN : active ? GOLD : '#4a5a62'; g.fill();
    txt(g, d.n < 7 ? '✓' : String(d.n), 78, y + 39, 17, '#17201c', 900, 'center');
    txt(g, d.name.toUpperCase(), 108, y + 30, 21, INK, 900);
    txt(g, `${d.cell} · for ${d.fields.join(' + ')}`, 108, y + 53, 14.5, DIM, 600);
    chip(g, d.threat.toUpperCase(), 566, y + 19, active ? GOLD : '#33505c', active ? '#17201c' : DIM);
  });
  txt(g, 'DAWN 7 · CELL A RETURNS TALLER · PAR 05:40 · SALT 84 kg', 44, 596, 19, INK, 900);
  txt(g, 'Ana flags Upper Vessa driest. Petar: seed west — rain falls SW.',
    44, 624, 16, DIM, 600);
  chip(g, '▶ FLY DAWN 7', 44, 644, GOLD);
  chip(g, 'BARN · REFITS 18/31', 218, 644, '#33505c', INK);
  chip(g, `MEDALS ${MEDALS}`, 448, 644, '#33505c', INK);
  txt(g, '10 DAWNS · 36 FIELDS · 7 RAIN CELLS · 5 CREW · 31 REFITS', 44, 706, 15, DIM, 800);

  // Patchwork map of the valley, right.
  panel(g, 724, 132, 514, 300, 'rgba(20,40,50,0.9)');
  txt(g, 'VALLEY MAP · WHO IS DRY', 744, 162, 16, GOLD, 900);
  const quiltCols = ['#e8b84b', '#5da244', '#3f7d4e', '#d9a62e', '#6a9a4a', '#d8c06a', '#c9a86a'];
  let qi = 0;
  for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 7; gx++) {
    g.fillStyle = quiltCols[(qi * 3 + gy) % quiltCols.length];
    g.fillRect(744 + gx * 68, 176 + gy * 44, 64, 40);
    qi++;
  }
  g.strokeStyle = '#4a9ab0'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.moveTo(744, 392); g.bezierCurveTo(880, 320, 1010, 300, 1218, 196); g.stroke();
  // Rain cells on the map.
  for (const [mx, my, label] of [[900, 226, 'A'], [1080, 196, 'B'], [800, 300, 'C']]) {
    g.fillStyle = 'rgba(255,255,255,0.92)';
    for (const [ox, oy, r] of [[0, 0, 26], [-24, 8, 18], [24, 8, 19], [0, -16, 20]]) {
      g.beginPath(); g.arc(mx + ox, my + oy, r, 0, 7); g.fill();
    }
    txt(g, label, mx, my + 6, 17, '#33505c', 900, 'center');
  }
  g.strokeStyle = RED; g.lineWidth = 4;
  g.beginPath(); g.moveTo(1010, 330); g.lineTo(1042, 362); g.moveTo(1042, 330); g.lineTo(1010, 362); g.stroke();
  txt(g, 'Upper Vessa — driest', 1052, 352, 14.5, INK, 800);
  txt(g, '✈ strip', 770, 420, 14.5, INK, 800);

  // Crew strip.
  panel(g, 724, 448, 514, 148, 'rgba(20,40,50,0.9)');
  txt(g, 'THE CREW OF FIVE', 744, 478, 16, GOLD, 900);
  CREW.forEach((c, i) => {
    const y = 504 + i * 19;
    txt(g, c.name, 744, y, 15.5, INK, 800);
    txt(g, c.role, 900, y, 14.5, DIM, 600);
  });

  panel(g, 724, 612, 514, 92, 'rgba(20,40,50,0.9)');
  txt(g, 'WEATHER · DAWN 7', 744, 640, 16, GOLD, 900);
  txt(g, 'Wind NE 6 kt · Cell A base 3,100 top 5,900 · drift NE', 744, 666, 15.5, INK, 700);
  txt(g, 'Seed west, rain SW · hail in the anvil after 06:20', 744, 690, 15.5, DIM, 600);
}

export function drawDebrief(g, s) {
  g.clearRect(0, 0, 1280, 800);
  g.fillStyle = 'rgba(18,14,10,0.22)'; g.fillRect(0, 0, 1280, 800);
  txt(g, 'DAWN 7 DEBRIEF', 44, 62, 44, INK, 900);
  txt(g, 'THE VALLEY DRINKS A LITTLE · PETAR RUNG THE WET BELL TWICE', 46, 92, 17, '#ffe1ae', 800);
  chip(g, 'GRADE A−', 1090, 30, GOLD);

  // Recorder: per-dawn rain bars + fields saved.
  panel(g, 42, 118, 600, 392, 'rgba(24,28,30,0.92)');
  txt(g, 'FLIGHT RECORDER · RAIN DELIVERED', 64, 150, 17, GOLD, 900);
  const rain = [4.2, 6.8, 3.1, 8.4, 5.6, 2.9, 11.7];
  rain.forEach((mm, i) => {
    const x = 84 + i * 76, h = mm * 17;
    rr(g, x, 430 - h, 44, h, 6);
    g.fillStyle = i === 6 ? TEAL : '#5a8ab0'; g.fill();
    txt(g, mm.toFixed(1), x + 22, 420 - h, 15, INK, 800, 'center');
    txt(g, `D${i + 1}`, x + 22, 456, 14, DIM, 800, 'center');
  });
  txt(g, 'mm on target fields · dawn 7 best yet: 11.7 mm, 2 fields saved, 18 kg salt', 64, 488, 15, DIM, 600);

  // Incident log.
  panel(g, 42, 526, 600, 196, 'rgba(24,28,30,0.92)');
  txt(g, 'INCIDENT LOG', 64, 556, 17, GOLD, 900);
  const log = [
    '05:41  Seeded Cell A west of tower, per Petar\'s chart.',
    '05:47  Rain shaft walked SW onto Vallo Wheat. Ana waved both flags.',
    '05:52  Updraft +640 fpm; stitched panel sang, held.',
    '06:03  Landed strip 04, salt low, valley smelling of wet dust.',
  ];
  log.forEach((line, i) => txt(g, line, 64, 588 + i * 32, 16.5, i === 1 ? GREEN : INK, 600));

  // Pick 1 of 3 refits.
  txt(g, 'CHOOSE ONE REFIT BEFORE DAWN 8', 682, 150, 19, GOLD, 900);
  const offers = [REFITS[17], REFITS[19], REFITS[26]]; // vario, hail screen, legendary bell
  const rarityCol = { common: '#9ab0b8', rare: '#6ab8e8', legendary: GOLD };
  offers.forEach((r, i) => {
    const y = 168 + i * 142;
    rr(g, 682, y, 556, 128, 14);
    g.fillStyle = i === 2 ? 'rgba(242,184,58,0.16)' : 'rgba(24,28,30,0.92)'; g.fill();
    g.strokeStyle = rarityCol[r.rarity]; g.lineWidth = i === 2 ? 3 : 2; g.stroke();
    txt(g, String(i + 1), 712, y + 52, 34, rarityCol[r.rarity], 900);
    txt(g, r.name.toUpperCase(), 756, y + 46, 23, INK, 900);
    chip(g, r.rarity.toUpperCase(), 756, y + 60, rarityCol[r.rarity]);
    chip(g, `${r.set.toUpperCase()} SET`, 900, y + 60, '#33505c', INK);
    const desc = [
      'Hear the updraft before it grabs the wing. Bell set 2/3.',
      'Woven screen for dawn 9 hail. Stitch set 3/3 → wing bonus.',
      'Petar rings it only when rain is certain. Bell set complete.',
    ][i];
    txt(g, desc, 756, y + 112, 15.5, DIM, 600);
  });
  txt(g, '1/2/3 CHOOSE · SETS: SALT 4/6 · STITCH 2/3 · BELL 2/3', 682, 622, 16, INK, 800);
  panel(g, 682, 644, 556, 78, 'rgba(24,28,30,0.92)');
  txt(g, 'TOMORROW · DAWN 8: THE STITCHED WING', 704, 676, 18, RED, 900);
  txt(g, 'Cell C returns torn. Tomas re-stitches tonight, or flies as-is.', 704, 702, 15.5, DIM, 600);

  g.fillStyle = 'rgba(16,20,22,0.92)'; g.fillRect(0, 756, 1280, 44);
  txt(g, '10 DAWNS · 36 FIELDS · 7 RAIN CELLS · 5 CREW · 31 REFITS · SEED WEST, RAIN FALLS SW',
    640, 784, 16, '#ffe1ae', 900, 'center');
}

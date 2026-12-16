// scenes.js — the twelve postcard scenes of Twin Postcards (v2).
// Every scene is a dense, bright, layered little picture painted twice: once
// plain, once with its differences switched on. Differences are bold and
// fair — a whole object gone, a big sail repainted, a sign re-lettered, a
// door swung open — buried in a busy crowd of people, props and pattern so
// they still take hunting. The seeded rng is consumed identically for both
// panels: no rng call sits inside a variant branch, so the only pixels that
// change are the declared differences (the pixel-diff self-test proves it).

import { Painter } from './paint.js';

export const SCENE_W = 560;
export const SCENE_H = 420;

function harborMorning(p, v) {
  p.skyGradient('#a8dcff', '#cdeffd', '#ffe9b8');
  p.sun(70, 58, 24);
  p.cloud(170, 48, 1.1);
  p.cloud(310, 76, 0.9);
  p.cloud(470, 40, 0.8);
  p.cloud(530, 96, 0.65);
  const gulls = [[210, 52], [244, 66], [278, 50], [314, 68], [348, 56], [384, 64]];
  for (const [x, y] of gulls) p.bird(x, y, 1.5, '#4a5a72');
  if (!v.kiteGone) {
    p.poly([[432, 42], [458, 70], [432, 104], [406, 70]], '#e2543e');
    p.poly([[432, 42], [458, 70], [432, 70]], '#ffd94d');
    p.line(432, 104, 424, 132, 'rgba(60,44,30,0.7)', 1.8);
  }
  const houses = [
    [10, '#ffe3a3', '#c6452e', '#2e6da4'], [86, '#ffd6e0', '#7a4f8f', '#c6452e'],
    [162, '#cdeec9', '#2e7d4f', '#e0a33e'], [238, '#ffe0bd', '#b24a3a', '#2e6da4'],
    [314, '#cfe4ff', '#3f6d9e', '#2e7d4f'],
  ];
  for (const [x, wall, roof, door] of houses) {
    const roofColor = v.roofColor && x === 162 ? '#7a4f8f' : roof;
    p.house(x, 168, 68, 70, wall, roofColor);
    p.rect(x + 48, 138, 10, 18, '#8a5a33');
    p.circle(x + 53, 130, 6, 'rgba(255,255,255,0.85)');
    p.circle(x + 57, 120, 8, 'rgba(255,255,255,0.7)');
    for (let i = 0; i < 3; i++) {
      p.windowPane(x + 7 + i * 20, 184, 12, 15, true);
      p.rect(x + 4 + i * 20, 184, 3, 15, '#5a7d4f');
      p.rect(x + 20 + i * 20, 184, 3, 15, '#5a7d4f');
    }
    const doorColor = v.doorColor && x === 314 ? '#e2543e' : door;
    p.rect(x + 27, 206, 15, 32, doorColor);
    p.circle(x + 39, 222, 2, '#ffd94d');
    p.plantPot(x + 12, 238, 0.8);
    p.plantPot(x + 58, 238, 0.8);
  }
  p.bunting(16, 150, 240, 146, 20, ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8', '#f2a7c3'], 11);
  p.bunting(240, 146, 386, 150, 18, ['#4aa3e8', '#e2543e', '#f2a7c3', '#ffd94d', '#3f9e57'], 8);
  p.poly([[474, 240], [490, 112], [510, 112], [526, 240]], '#fff6e0');
  p.rect(482, 140, 36, 22, '#e2543e');
  p.rect(479, 176, 42, 22, v.stripeBlue ? '#2e6da4' : '#e2543e');
  p.rect(476, 212, 48, 22, '#e2543e');
  p.rect(488, 94, 24, 18, '#3c2f22');
  p.circle(500, 103, 7, '#ffd94d');
  p.circle(500, 103, 15, 'rgba(255,214,90,0.35)');
  p.poly([[486, 94], [514, 94], [500, 79]], '#8f3324');
  p.rect(494, 224, 12, 16, '#5a4632');
  p.rect(0, 240, 560, 116, '#4fb6d9');
  p.rect(0, 240, 560, 9, '#a8e4f2');
  for (let i = 0; i < 5; i++) p.waveRow(262 + i * 20, 'rgba(255,255,255,0.55)', 4, 50 + i * 7);
  for (let i = 0; i < 14; i++) p.ellipse(p.range(10, 550), p.range(250, 348), p.range(4, 9), 2, 'rgba(255,255,255,0.5)');
  p.boat(96, 300, 1.25, '#b24a3a');
  p.flag(96, 258, 20, 12, '#e2543e');
  p.boat(250, 306, 1.7, '#2e6da4', v.sailPink ? '#f27bb5' : '#fff6e0');
  p.flag(250, 242, 32, 19, v.flagGreen ? '#2e9e57' : '#e2543e');
  const smallX = v.boatMoved ? 452 : 398;
  p.boat(smallX, 292, 1.05, '#e0a33e');
  p.ellipse(180, 334, 18, 10, v.buoyYellow ? '#ffd94d' : '#e2543e');
  p.rect(172, 316, 16, 17, v.buoyYellow ? '#e2543e' : '#fff6e0');
  p.circle(180, 312, 5, '#ffd94d');
  p.ellipse(330, 340, 12, 7, '#e2543e');
  p.rect(325, 328, 10, 11, '#fff6e0');
  p.rect(0, 356, 560, 64, '#a9764a');
  for (let x = 6; x < 560; x += 42) p.line(x, 356, x, 420, 'rgba(60,40,22,0.4)', 2);
  p.crate(28, 324, 32);
  p.crate(62, 324, 32);
  if (!v.crateGone) p.crate(45, 294, 32);
  p.barrel(150, 354, 1.1);
  p.barrel(176, 354, 1.1, '#7a4f8f');
  p.barrel(520, 354, 1.15);
  p.crate(478, 326, 30);
  if (!v.fisherGone) {
    p.person(300, 402, 1.15, '#e0a33e', '#3a4a6b');
    p.line(312, 376, 348, 348, '#5a3d26', 2.4);
    p.line(348, 348, 348, 360, 'rgba(255,255,255,0.8)', 1.4);
  }
  p.person(392, 404, 1.1, '#4aa3e8', '#b24a3a', '#f2c79b', '#ffd94d');
  p.child(414, 404, 1.15, '#e2543e');
  p.person(108, 406, 1.05, '#3f9e57', '#3a4a6b', '#c98a5e');
  p.crate(120, 382, 24);
  if (!v.catGone) p.cat(452, 392, 1.5, '#e88b3a');
  p.rect(222, 344, 8, 26, '#6b4a2f');
  p.ellipse(226, 340, 11, 6.5, '#ffffff');
  p.circle(235, 334, 5, '#ffffff');
  p.poly([[240, 334], [248, 336], [240, 338]], '#e0a33e');
}

function bakeryWindow(p, v) {
  p.skyGradient('#ffe9c4', '#ffe3b0', '#ffd9a0');
  p.sun(516, 52, 22);
  p.cloud(90, 46, 0.9);
  p.cloud(300, 36, 0.75);
  p.house(-14, 150, 62, 150, '#ffd6e0', '#b24a3a');
  p.house(514, 150, 62, 150, '#cfe4ff', '#3f6d9e');
  p.windowPane(8, 180, 13, 16, true);
  p.windowPane(532, 180, 13, 16, true);
  p.rect(48, 96, 464, 212, '#fff3d9');
  p.rect(48, 96, 464, 14, '#b24a3a');
  p.roundRect(148, 36, 264, 54, 6, '#7a4f2a');
  p.c.strokeStyle = '#54371d';
  p.c.lineWidth = 2;
  p.c.strokeRect(151, 39, 258, 48);
  p.text(v.signYear ? 'BAKERY · 1975' : 'BAKERY · 1962', 280, 64, 27, '#ffe9b0');
  p.circle(130, 63, 13, '#e0a33e');
  p.circle(430, 63, 13, '#e0a33e');
  for (let i = 0; i < 12; i++) {
    const color = v.awningStripe && i === 5 ? '#2e9e57' : i % 2 ? '#fff6e0' : '#e2543e';
    p.poly([[56 + i * 38, 110], [94 + i * 38, 110], [88 + i * 38, 140], [62 + i * 38, 140]], color);
  }
  p.rect(72, 148, 296, 146, '#ffe9c4');
  p.c.strokeStyle = '#8a5a33';
  p.c.lineWidth = 4;
  p.c.strokeRect(72, 148, 296, 146);
  p.rect(80, 196, 280, 6, '#8a5a33');
  for (let i = 0; i < 7; i++) {
    const x = 92 + i * 39;
    p.ellipse(x, 188, 16, 10, '#d99a4e');
    p.line(x - 8, 184, x - 2, 190, '#a9764a', 2);
    p.line(x + 1, 183, x + 7, 189, '#a9764a', 2);
  }
  p.rect(80, 244, 280, 6, '#8a5a33');
  for (let i = 0; i < 5; i++) {
    const x = 98 + i * 56;
    if (v.cakeGone && i === 2) continue;
    const icing = ['#f27bb5', '#fff6e0', '#f27bb5', '#8fd0de', '#f2a7c3'][i];
    p.roundRect(x - 18, 224, 36, 20, 4, icing);
    p.rect(x - 18, 224, 36, 7, '#ffffff');
    p.circle(x, 220, 5, '#e2543e');
  }
  p.rect(80, 288, 280, 6, '#8a5a33');
  const jarFills = ['#e2543e', '#e0a33e', '#7a4f8f', '#e2543e', '#3f9e57', '#e0a33e'];
  for (let i = 0; i < 6; i++) {
    const fill = v.jarBlue && i === 3 ? '#2e6da4' : jarFills[i];
    p.jar(102 + i * 46, 284, 1.15, fill);
  }
  p.rect(392, 148, 56, 140, '#8a5a33');
  if (v.doorOpen) {
    p.rect(396, 156, 48, 132, '#3a2a1a');
    p.poly([[396, 158], [420, 164], [420, 288], [396, 288]], '#a9764a');
    p.person(434, 286, 1.05, '#fff6e0', '#3a4a6b', '#f2c79b', '#ffffff');
  } else {
    p.rect(396, 152, 48, 136, '#a9764a');
    p.windowPane(406, 162, 28, 34, true);
    p.circle(438, 228, 3.4, '#ffd94d');
    p.rect(404, 252, 32, 10, '#e2543e');
    p.text('OPEN', 420, 258, 9, '#fff6e0');
  }
  p.rect(458, 148, 44, 86, '#ffe9c4');
  p.c.strokeStyle = '#8a5a33';
  p.c.lineWidth = 3;
  p.c.strokeRect(458, 148, 44, 86);
  p.cat(480, 222, 1.15, v.catGrey ? '#9aa3ad' : '#e88b3a');
  p.line(476, 96, 476, 112, '#5a3d26', 2.4);
  if (!v.pretzelGone) {
    p.circle(476, 126, 13, '#d99a4e');
    p.circle(470, 122, 4.5, '#fff3d9');
    p.circle(482, 122, 4.5, '#fff3d9');
    p.circle(476, 130, 4.5, '#fff3d9');
  }
  p.rect(0, 308, 560, 112, '#d9b98a');
  p.cobbleRow(348, 16, 'rgba(90,64,36,0.3)');
  p.cobbleRow(390, 16, 'rgba(90,64,36,0.3)');
  p.roundRect(20, 314, 66, 52, 5, '#5a3d26');
  p.c.strokeStyle = '#54371d';
  p.c.lineWidth = 2;
  p.c.strokeRect(23, 317, 60, 46);
  p.text(v.priceDigit ? '8¢' : '3¢', 53, 341, 31, '#ffe9b0');
  const bike = v.bikeTeal ? '#1f9e9e' : '#e2543e';
  p.c.strokeStyle = '#3c2f22';
  p.c.lineWidth = 3;
  p.c.beginPath(); p.c.arc(330, 384, 17, 0, Math.PI * 2); p.c.stroke();
  p.c.beginPath(); p.c.arc(378, 384, 17, 0, Math.PI * 2); p.c.stroke();
  p.line(330, 384, 352, 358, bike, 4);
  p.line(352, 358, 378, 384, bike, 4);
  p.line(352, 358, 348, 384, bike, 4);
  p.line(348, 384, 330, 384, bike, 3);
  p.line(378, 384, 384, 360, bike, 3.4);
  p.line(344, 354, 360, 354, '#3c2f22', 3.4);
  p.crate(384, 340, 22, '#c98d54');
  if (!v.bakerGone) {
    p.person(120, 404, 1.2, '#fff6e0', '#3a4a6b', '#f2c79b', '#ffffff');
    p.rect(108, 372, 24, 18, '#f2a7c3');
  }
  p.child(180, 406, 1.25, '#4aa3e8');
  p.line(192, 384, 210, 368, '#d99a4e', 6);
  p.person(462, 404, 1.12, '#7a4f8f', '#b24a3a', '#c98a5e', '#ffd94d');
  p.plantPot(66, 312, 1.0);
  p.plantPot(494, 312, 1.0);
  p.plantPot(516, 330, 0.85);
  for (const [x, y] of [[250, 398], [282, 406], [512, 398]]) {
    p.ellipse(x, y, 9, 6, '#8a93a5');
    p.circle(x + 8, y - 5, 4, '#8a93a5');
    p.poly([[x + 12, y - 5], [x + 17, y - 3], [x + 12, y - 2]], '#e0a33e');
  }
  p.flower(96, 330, 1.1, '#f27bb5');
  p.flower(112, 338, 0.9, '#e2543e');
  p.flower(448, 336, 1.0, '#ffd94d');
}

function libraryNook(p, v) {
  p.skyGradient('#f7e3c2', '#f3d9ae', '#eac794');
  p.rect(0, 330, 560, 90, '#a9764a');
  for (let x = 8; x < 560; x += 56) p.line(x, 330, x, 420, 'rgba(70,48,26,0.45)', 2);
  p.rect(150, 352, 260, 56, '#b24a3a');
  p.rect(160, 360, 240, 40, '#c65b3f');
  for (let i = 0; i < 5; i++) {
    if (v.rugDiamond && i === 2) continue;
    const x = 192 + i * 46;
    p.poly([[x, 366], [x + 13, 380], [x, 394], [x - 13, 380]], '#ffd94d');
  }
  const shelfColors = ['#b24a3a', '#2e6da4', '#3f9e57', '#e0a33e', '#7a4f8f', '#e2543e', '#4aa3e8', '#d99a4e'];
  function shelf(x, y, w, rows) {
    p.rect(x - 6, y - 8, w + 12, rows * 52 + 16, '#6b4a2f');
    for (let r = 0; r < rows; r++) {
      const sy = y + r * 52;
      p.rect(x, sy, w, 44, '#8a5a33');
      let bx = x + 4;
      while (bx < x + w - 14) {
        const bw = 9 + Math.floor(p.rng() * 5);
        const color = shelfColors[Math.floor(p.rng() * shelfColors.length)];
        const gap = v.bookGap && x === 392 && r === 2 && bx > x + 40 && bx < x + 78;
        if (!gap) p.bookSpine(bx, sy + 6, bw, 38, color);
        bx += bw + 2;
      }
      p.rect(x, sy + 44, w, 5, '#5a3d26');
    }
  }
  shelf(24, 70, 150, 4);
  shelf(392, 70, 150, 4);
  p.rect(216, 66, 128, 150, '#a8dcff');
  p.c.strokeStyle = '#6b4a2f';
  p.c.lineWidth = 5;
  p.c.strokeRect(216, 66, 128, 150);
  p.line(280, 66, 280, 216, '#6b4a2f', 4);
  p.line(216, 141, 344, 141, '#6b4a2f', 4);
  p.sun(246, 96, 13);
  p.cloud(310, 100, 0.55);
  p.tree(322, 210, 0.9);
  p.tree(236, 212, 0.7);
  p.rect(216, 196, 128, 20, '#7ec96f');
  if (!v.windowBird) {
    p.ellipse(298, 176, 11, 7, '#e2543e');
    p.circle(308, 170, 5.5, '#e2543e');
    p.poly([[313, 170], [320, 172], [313, 174]], '#e0a33e');
    p.poly([[288, 174], [280, 168], [284, 178]], '#b23a2e');
  }
  const hourA = v.clockTime ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.9;
  const minA = v.clockTime ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 3.4;
  p.clockFace(280, 38, 26, hourA, minA);
  if (!v.ladderGone) {
    const ladderX = 404;
    p.line(ladderX, 124, ladderX - 12, 300, '#8a5a33', 5.5);
    p.line(ladderX + 26, 124, ladderX + 14, 300, '#8a5a33', 5.5);
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      p.line(ladderX - 12 * t, 146 + t * 138, ladderX + 26 - 12 * t, 146 + t * 138, '#a9764a', 4.4);
    }
  }
  p.line(496, 300, 496, 330, '#5a3d26', 5);
  p.line(478, 330, 514, 330, '#5a3d26', 5);
  p.circle(496, 268, 30, '#4aa3e8');
  const land = v.globePurple ? '#9b59c9' : '#3f9e57';
  p.ellipse(484, 258, 13, 9, land);
  p.ellipse(506, 278, 11, 8, land);
  p.ellipse(494, 286, 8, 6, land);
  p.c.strokeStyle = '#5a3d26';
  p.c.lineWidth = 3;
  p.c.beginPath(); p.c.arc(496, 268, 30, 0, Math.PI * 2); p.c.stroke();
  const chair = v.chairGreen ? '#2e9e57' : '#c6452e';
  p.roundRect(52, 252, 74, 62, 12, chair);
  p.roundRect(44, 286, 20, 40, 8, chair);
  p.roundRect(114, 286, 20, 40, 8, chair);
  p.roundRect(60, 298, 58, 20, 8, '#a83a28');
  if (!v.catGone) p.cat(88, 296, 1.25, '#e88b3a');
  p.rect(196, 300, 168, 10, '#6b4a2f');
  p.rect(208, 310, 10, 34, '#5a3d26');
  p.rect(342, 310, 10, 34, '#5a3d26');
  p.line(232, 300, 232, 268, '#3c2f22', 4);
  p.poly([[216, 268], [248, 268], [240, 246], [224, 246]], v.lampTeal ? '#1f9e9e' : '#e0a33e');
  p.circle(232, 266, 20, 'rgba(255,196,86,0.25)');
  if (!v.teapotGone) {
    p.ellipse(300, 292, 17, 11, '#4aa3e8');
    p.circle(300, 281, 5, '#2e6da4');
    p.poly([[315, 288], [326, 282], [316, 296]], '#4aa3e8');
    p.c.strokeStyle = '#2e6da4';
    p.c.lineWidth = 3.4;
    p.c.beginPath(); p.c.arc(284, 292, 8, Math.PI * 0.4, Math.PI * 1.6); p.c.stroke();
  }
  p.poly([[252, 300], [274, 292], [274, 300]], '#fff6e0');
  p.poly([[296, 300], [274, 292], [274, 300]], '#fff6e0');
  p.rect(252, 298, 44, 5, v.bookCover ? '#2e9e57' : '#b24a3a');
  if (!v.plantGone) p.plantPot(60, 62, 1.15);
  p.bookSpine(448, 44, 12, 24, '#b24a3a');
  p.bookSpine(462, 40, 12, 28, '#2e6da4');
  p.bookSpine(476, 46, 12, 22, '#3f9e57');
  p.person(150, 408, 1.05, '#7a4f8f', '#3a4a6b', '#c98a5e', '#ffd94d');
  p.child(178, 408, 1.2, '#e0a33e');
}

function festivalStreet(p, v) {
  p.skyGradient('#8fd8ff', '#bdeaff', '#fff3c9');
  p.sun(66, 54, 23);
  p.cloud(220, 44, 1.0);
  p.cloud(420, 62, 0.85);
  p.cloud(520, 34, 0.6);
  const houses = [[6, '#ffe3a3', '#c6452e'], [112, '#ffd6e0', '#7a4f8f'], [218, '#cdeec9', '#2e7d4f'], [324, '#ffe0bd', '#b24a3a'], [430, '#cfe4ff', '#3f6d9e']];
  for (const [x, wall, roof] of houses) {
    p.house(x, 128, 96, 96, wall, roof);
    for (let i = 0; i < 3; i++) p.windowPane(x + 12 + i * 28, 148, 15, 19, true);
    p.windowPane(x + 40, 182, 15, 19, true);
  }
  p.bunting(10, 96, 280, 92, 26, ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8', '#f27bb5'], 13);
  p.bunting(280, 92, 550, 96, 26, ['#4aa3e8', '#f27bb5', '#e2543e', '#3f9e57', '#ffd94d'], 13);
  if (v.flagPurple) p.poly([[169, 102], [193, 102], [181, 124]], '#9b59c9');
  p.poly([[256, 128], [264, 146], [283, 147], [268, 158], [274, 177], [256, 167], [238, 177], [244, 158], [229, 147], [248, 146]], v.starBlue ? '#4aa3e8' : '#ffd94d');
  p.stall(18, 238, 118, 'HONEY', '#e2543e', '#fff6e0');
  p.stall(152, 238, 118, 'CAKES', '#3f9e57', '#fff6e0');
  p.stall(286, 238, 118, 'TOYS', '#4aa3e8', '#fff6e0');
  if (v.signLetter) {
    p.roundRect(303, 249, 84, 32, 5, '#7a2a4a');
    p.c.strokeStyle = '#54371d';
    p.c.lineWidth = 2;
    p.c.strokeRect(306, 252, 78, 26);
    p.text('TOYZ', 345, 266, 19, '#ffe9b0');
  }
  p.stall(420, 238, 118, 'BLOOM', '#f27bb5', '#fff6e0');
  for (let i = 0; i < 4; i++) p.jar(38 + i * 26, 240, 0.95, '#e0a33e');
  p.roundRect(182, 226, 58, 14, 3, '#fff6e0');
  p.roundRect(190, 212, 42, 14, 3, '#f2a7c3');
  if (!v.cakeTopGone) {
    p.roundRect(198, 198, 26, 14, 3, '#f27bb5');
    p.circle(211, 195, 5, '#e2543e');
  }
  const horse = v.horseGreen ? '#2e9e57' : '#e0a33e';
  p.ellipse(330, 228, 20, 11, horse);
  p.poly([[344, 222], [356, 206], [362, 210], [352, 228]], horse);
  p.circle(358, 208, 6, horse);
  p.line(318, 236, 314, 248, horse, 4);
  p.line(342, 236, 346, 248, horse, 4);
  p.line(312, 224, 302, 232, '#b24a3a', 4);
  p.circle(360, 207, 1.8, '#26221e');
  for (let i = 0; i < 3; i++) {
    p.flower(442 + i * 30, 226, 1.2, ['#e2543e', '#ffd94d', '#f27bb5'][i]);
    p.rect(436 + i * 30, 240, 14, 12, '#8a93a5');
  }
  p.balloon(500, 168, 1.15, '#e2543e');
  p.balloon(524, 152, 1.15, '#ffd94d');
  if (!v.balloonGone) p.balloon(512, 188, 1.1, '#3f9e57');
  p.balloon(538, 178, 1.0, '#4aa3e8');
  p.rect(0, 296, 560, 124, '#e8cfa0');
  p.cobbleRow(336, 18, 'rgba(120,90,50,0.3)');
  p.cobbleRow(384, 18, 'rgba(120,90,50,0.3)');
  const confetti = ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8', '#f27bb5'];
  for (let i = 0; i < 42; i++) {
    p.rect(p.range(6, 548), p.range(300, 412), 5, 3, confetti[Math.floor(p.rng() * 5)]);
  }
  if (!v.drummerGone) {
    p.person(96, 404, 1.2, '#e2543e', '#3a4a6b', '#f2c79b', '#ffd94d');
    p.ellipse(96, 384, 17, 9, '#fff6e0');
    p.line(82, 374, 90, 384, '#8a5a33', 3);
    p.line(110, 374, 102, 384, '#8a5a33', 3);
  }
  p.person(180, 408, 1.15, '#4aa3e8', '#7a4f8f', '#c98a5e', '#f27bb5');
  p.child(210, 408, 1.2, '#ffd94d');
  p.person(300, 406, 1.18, '#3f9e57', '#3a4a6b', '#f2c79b');
  p.line(312, 384, 330, 370, '#8a5a33', 3);
  p.ellipse(306, 392, 11, 9, '#d99a4e');
  p.person(392, 408, 1.12, '#f27bb5', '#b24a3a', '#f2c79b', '#ffffff');
  p.child(424, 408, 1.15, '#4aa3e8');
  if (!v.dogGone) p.dog(478, 406, 1.25, '#b5793f');
  p.line(268, 300, 268, 196, '#5a3d26', 4);
  p.flag(268, 198, 34, 20, v.poleFlagGreen ? '#2e9e57' : '#e2543e');
}

function observatoryHill(p, v) {
  p.skyGradient('#ffb98a', '#f7a56b', '#8a6bb5');
  p.sun(70, 150, 30, '#ffd94d', 'rgba(255,190,90,0.4)');
  p.circle(478, 66, 24, '#fff6e0');
  if (v.moonShadow) p.circle(488, 58, 20, '#8a6bb5');
  p.circle(470, 74, 4, '#e3d7b4');
  p.cloud(180, 60, 0.9, 'rgba(255,230,200,0.9)');
  p.cloud(330, 96, 0.75, 'rgba(255,230,200,0.85)');
  p.cloud(262, 152, 0.6, 'rgba(255,230,200,0.8)');
  p.bird(150, 182, 1.4, '#5a3a52');
  p.bird(182, 194, 1.2, '#5a3a52');
  p.bird(430, 168, 1.3, '#5a3a52');
  // comet (difference: gone)
  if (!v.cometGone) {
    p.circle(112, 92, 8, '#fff6e0');
    p.poly([[118, 96], [168, 128], [150, 132], [112, 102]], 'rgba(255,246,224,0.75)');
    p.poly([[116, 98], [152, 124], [140, 126], [110, 104]], 'rgba(168,220,255,0.7)');
  }
  // early stars
  const starPts = [[240, 40], [300, 66], [360, 36], [420, 52], [520, 120], [200, 110], [40, 40]];
  for (const [x, y] of starPts) {
    p.circle(x, y, 2.4, '#fff6d8');
    p.line(x - 7, y, x + 7, y, '#fff6d8', 1.4);
    p.line(x, y - 7, x, y + 7, '#fff6d8', 1.4);
  }
  // hill
  p.poly([[0, 420], [0, 300], [160, 262], [360, 252], [560, 292], [560, 420]], '#5a8f5f');
  p.poly([[0, 420], [0, 340], [200, 306], [420, 310], [560, 336], [560, 420]], '#4c7d52');
  p.grassTufts(330, 22, '#3f7d3a');
  // observatory building + dome
  p.rect(208, 252, 150, 78, '#f7e8cf');
  p.rect(208, 252, 150, 10, '#b24a3a');
  p.windowPane(228, 276, 16, 20, true);
  p.windowPane(322, 276, 16, 20, !v.windowDark);
  p.rect(270, 288, 26, 42, '#5a4632');
  p.circle(291, 310, 2.4, '#ffd94d');
  p.c.fillStyle = '#e8f2f8';
  p.c.beginPath();
  p.c.arc(283, 252, 58, Math.PI, 0);
  p.c.closePath();
  p.c.fill();
  p.c.strokeStyle = '#8a93a5';
  p.c.lineWidth = 3;
  p.c.beginPath(); p.c.arc(283, 252, 58, Math.PI, 0); p.c.stroke();
  // dome slit + telescope (differences: slit widens, scope tilts)
  const slitW = v.domeSlit ? 30 : 14;
  p.rect(283 - slitW / 2, 196, slitW, 56, '#3a2a4a');
  const scopeTip = v.scopeAngle ? [330, 168] : [316, 190];
  p.line(283, 238, scopeTip[0], scopeTip[1], '#3c2f22', 9);
  p.line(283, 238, scopeTip[0], scopeTip[1], '#c9a24d', 5);
  p.circle(scopeTip[0], scopeTip[1], 6, '#3c2f22');
  // path with lamps (difference: one lamp out)
  p.poly([[270, 330], [296, 330], [330, 420], [236, 420]], '#d9b98a');
  p.lamp(238, 356, 1.0, true);
  p.lamp(330, 356, 1.0, !v.pathLampDark);
  p.lamp(212, 392, 1.1, true);
  // tree with owl (difference: owl gone)
  p.tree(466, 330, 1.5, '#2e7d4f');
  if (!v.owlGone) {
    p.ellipse(490, 262, 11, 14, '#8a5a33');
    p.circle(486, 256, 4.6, '#fff6e0');
    p.circle(494, 256, 4.6, '#fff6e0');
    p.circle(486, 256, 2, '#26221e');
    p.circle(494, 256, 2, '#26221e');
    p.poly([[490, 260], [487, 264], [493, 264]], '#e0a33e');
  }
  p.tree(66, 322, 1.25, '#3f8f4f');
  p.pineTree(120, 318, 1.2);
  p.pineTree(520, 322, 1.1);
  // picnic blanket with people (difference: one stargazer gone)
  p.poly([[96, 372], [196, 372], [210, 404], [84, 404]], '#e2543e');
  p.poly([[104, 378], [188, 378], [198, 398], [96, 398]], '#fff6e0');
  p.person(122, 396, 1.0, '#4aa3e8', '#3a4a6b');
  if (!v.stargazerGone) p.person(168, 396, 1.0, '#f27bb5', '#7a4f8f', '#c98a5e');
  p.ellipse(146, 388, 12, 7, '#d99a4e'); // basket
  p.rect(136, 380, 20, 5, '#8a5a33');
  // star chart board (difference: a red star joins the chart)
  p.rect(392, 348, 64, 46, '#5a3d26');
  p.rect(398, 354, 52, 34, '#2a2a4a');
  for (const [x, y] of [[408, 364], [424, 372], [440, 362], [416, 380]]) p.circle(x, y, 2.2, '#fff6d8');
  if (v.chartStar) {
    p.poly([[434, 370], [438, 378], [447, 378], [440, 384], [442, 393], [434, 388], [426, 393], [428, 384], [421, 378], [430, 378]], '#e2543e');
  }
  p.line(398, 394, 392, 412, '#5a3d26', 4);
  p.line(450, 394, 456, 412, '#5a3d26', 4);
  p.dog(496, 404, 1.15, '#e8e0d0');
  p.flower(250, 386, 1.0, '#f27bb5');
  p.flower(356, 398, 1.0, '#ffd94d');
  p.flower(60, 386, 1.0, '#e2543e');
}

function gardenParty(p, v) {
  p.skyGradient('#9fe0ff', '#c8f2ff', '#fff6d8');
  p.sun(516, 54, 24);
  p.cloud(120, 50, 1.0);
  p.cloud(320, 38, 0.8);
  // house behind the garden
  p.house(196, 96, 168, 110, '#fff3d9', '#b24a3a');
  p.windowPane(216, 122, 16, 20, true);
  p.windowPane(328, 122, 16, 20, true);
  p.rect(268, 152, 26, 54, '#5a4632');
  p.plantPot(220, 206, 1.0);
  p.plantPot(340, 206, 1.0);
  // lawn
  p.rect(0, 206, 560, 214, '#7ec96f');
  p.rect(0, 206, 560, 12, '#9fe08a');
  p.grassTufts(300, 26, '#4c9a52');
  // picket fence
  for (let x = 8; x < 560; x += 24) {
    p.rect(x, 238, 12, 44, '#fff6e0');
    p.poly([[x, 238], [x + 12, 238], [x + 6, 228]], '#fff6e0');
  }
  p.rect(0, 252, 560, 6, '#e8dcc0');
  p.rect(0, 268, 560, 6, '#e8dcc0');
  // apple tree (difference: apples turn green)
  p.rect(56, 196, 12, 84, '#6b4a2f');
  p.circle(62, 168, 44, '#3f9e57');
  p.circle(28, 188, 28, '#3f9e57');
  p.circle(98, 188, 28, '#3f9e57');
  const apple = v.applesGreen ? '#a8e063' : '#e2543e';
  for (const [x, y] of [[42, 150], [70, 140], [88, 164], [30, 180], [62, 182], [96, 190], [50, 200]]) {
    p.circle(x, y, 7, apple);
    p.line(x, y - 7, x + 2, y - 11, '#5a3d26', 2);
  }
  // big tree right with swing
  p.rect(492, 180, 14, 100, '#6b4a2f');
  p.circle(499, 140, 46, '#2e9e57');
  p.circle(462, 162, 28, '#2e9e57');
  p.circle(534, 162, 28, '#2e9e57');
  p.line(478, 168, 478, 226, '#8a5a33', 2.6);
  p.line(504, 168, 504, 226, '#8a5a33', 2.6);
  p.rect(468, 226, 46, 7, '#a9764a');
  p.child(491, 228, 1.15, '#e2543e');
  // bunting between trees (difference: one flag repaints)
  p.bunting(96, 150, 470, 142, 30, ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8', '#f27bb5'], 14);
  if (v.buntingFlag) p.poly([[249, 156], [273, 156], [261, 178]], '#9b59c9');
  // butterflies (difference: the big one flutters off)
  if (!v.butterflyGone) {
    p.ellipse(176, 120, 13, 9, '#f27bb5');
    p.ellipse(202, 120, 13, 9, '#f27bb5');
    p.ellipse(182, 134, 9, 7, '#f2a7c3');
    p.ellipse(196, 134, 9, 7, '#f2a7c3');
    p.line(189, 112, 189, 140, '#5a3d26', 3.4);
  }
  p.ellipse(386, 104, 9, 6.5, '#4aa3e8');
  p.ellipse(404, 104, 9, 6.5, '#4aa3e8');
  p.line(395, 98, 395, 116, '#5a3d26', 3);
  // tea table (differences: teapot repaints, cake stand empties)
  p.rect(186, 306, 188, 12, '#fff6e0');
  p.rect(196, 318, 10, 36, '#8a5a33');
  p.rect(354, 318, 10, 36, '#8a5a33');
  p.ellipse(232, 296, 19, 13, v.teapotBlue ? '#2e6da4' : '#e2543e');
  p.circle(232, 283, 5.5, '#3c2f22');
  p.poly([[249, 292], [261, 285], [250, 300]], v.teapotBlue ? '#2e6da4' : '#e2543e');
  p.c.strokeStyle = v.teapotBlue ? '#2e6da4' : '#e2543e';
  p.c.lineWidth = 4;
  p.c.beginPath(); p.c.arc(214, 296, 9, Math.PI * 0.4, Math.PI * 1.6); p.c.stroke();
  for (const x of [272, 296, 320]) {
    p.roundRect(x - 8, 296, 16, 10, 3, '#fff6e0');
    p.ellipse(x, 308, 11, 3, '#d9c8a8');
  }
  if (!v.cakeGone) {
    p.line(348, 306, 348, 292, '#8a93a5', 3.4);
    p.roundRect(330, 278, 36, 14, 4, '#f27bb5');
    p.rect(330, 278, 36, 6, '#ffffff');
    p.circle(348, 275, 5, '#e2543e');
  }
  // guests (difference: a sunhat repaints pink)
  p.person(158, 404, 1.15, '#4aa3e8', '#3a4a6b', '#f2c79b', v.hatPink ? '#f27bb5' : '#ffd94d');
  p.ellipse(158, 355, 17, 5, v.hatPink ? '#f27bb5' : '#ffd94d');
  p.roundRect(149, 344, 18, 11, 4, v.hatPink ? '#f27bb5' : '#ffd94d');
  p.person(250, 408, 1.12, '#e0a33e', '#7a4f8f', '#c98a5e');
  p.person(330, 406, 1.15, '#3f9e57', '#b24a3a', '#f2c79b', '#ffffff');
  p.child(392, 408, 1.2, '#f27bb5');
  p.person(88, 406, 1.05, '#7a4f8f', '#3a4a6b', '#f2c79b');
  // flower beds (difference: a patch turns blue)
  const bed = ['#e2543e', '#ffd94d', '#f27bb5', '#e2543e', '#ffd94d'];
  for (let i = 0; i < 10; i++) {
    const color = v.flowerPatch && i >= 5 && i < 8 ? '#4aa3e8' : bed[i % 5];
    p.flower(24 + i * 20, 380, 1.05, color);
  }
  for (let i = 0; i < 6; i++) p.flower(420 + i * 20, 386, 1.0, bed[(i + 2) % 5]);
  // watering can (difference: moves across the path)
  const canX = v.canMoved ? 208 : 128;
  p.roundRect(canX - 13, 330, 26, 18, 4, '#1f9e9e');
  p.poly([[canX + 13, 334], [canX + 26, 326], [canX + 26, 334], [canX + 13, 340]], '#1f9e9e');
  p.c.strokeStyle = '#1f9e9e';
  p.c.lineWidth = 3.4;
  p.c.beginPath(); p.c.arc(canX - 2, 330, 9, Math.PI, 0); p.c.stroke();
  // path + dog (difference: dog gone)
  p.poly([[252, 420], [308, 420], [296, 354], [264, 354]], '#e8cfa0');
  if (!v.dogGone) p.dog(520, 406, 1.2, '#e8e0d0');
}

function eveningTrain(p, v) {
  p.skyGradient('#ffb98a', '#f78fb5', '#7a5a9e');
  p.sun(496, 120, 26, '#ffd94d', 'rgba(255,190,90,0.4)');
  p.cloud(120, 56, 0.95, 'rgba(255,230,200,0.9)');
  p.cloud(330, 44, 0.8, 'rgba(255,230,200,0.85)');
  // shooting star (difference: appears)
  if (v.shootingStar) {
    p.circle(418, 66, 4, '#fff6e0');
    p.line(418, 66, 462, 44, '#fff6e0', 3);
    p.line(418, 66, 452, 52, 'rgba(255,246,224,0.6)', 2);
  }
  // station sign (difference: a letter changes)
  p.rect(150, 66, 260, 42, '#5a3d26');
  p.rect(156, 72, 248, 30, '#7a4f2a');
  p.text(v.signLetter ? 'NORTHFIELB' : 'NORTHFIELD', 280, 88, 23, v.signLetter ? '#7ad3f7' : '#ffe9b0');
  p.rect(170, 108, 10, 60, '#5a3d26');
  p.rect(380, 108, 10, 60, '#5a3d26');
  // departure board (difference: 9:40 becomes 9:50)
  p.rect(424, 64, 116, 44, '#2a2a4a');
  p.text(v.boardTime ? '9:55' : '9:40', 482, 87, 30, '#ffd94d');
  // platform
  p.rect(0, 318, 560, 102, '#c9b896');
  p.rect(0, 318, 560, 10, '#e8dcc0');
  p.cobbleRow(362, 16, 'rgba(90,70,40,0.3)');
  p.cobbleRow(398, 16, 'rgba(90,70,40,0.3)');
  // train: locomotive + two carriages
  p.rect(24, 196, 150, 84, '#2e7d4f');
  p.rect(24, 196, 150, 14, '#1f5c3a');
  p.rect(128, 162, 46, 40, '#2e7d4f');
  p.windowPane(138, 170, 26, 24, true);
  p.rect(36, 172, 18, 26, '#3c2f22');
  // smoke (difference: extra puffs)
  p.circle(45, 160, 10, 'rgba(255,255,255,0.9)');
  p.circle(58, 146, 13, 'rgba(255,255,255,0.8)');
  p.circle(76, 132, 16, 'rgba(255,255,255,0.65)');
  if (v.smokeExtra) {
    p.circle(98, 118, 19, 'rgba(255,255,255,0.55)');
    p.circle(124, 104, 22, 'rgba(255,255,255,0.45)');
  }
  p.circle(56, 292, 17, '#3c2f22');
  p.circle(56, 292, 7, '#c9a24d');
  p.circle(112, 292, 17, '#3c2f22');
  p.circle(112, 292, 7, '#c9a24d');
  p.circle(152, 292, 12, '#3c2f22');
  p.poly([[24, 280], [6, 300], [24, 300]], '#e2543e');
  // carriages
  for (const cx of [182, 362]) {
    p.rect(cx, 196, 172, 84, '#b24a3a');
    p.rect(cx, 196, 172, 14, '#8f3324');
    for (let i = 0; i < 4; i++) {
      const wx = cx + 14 + i * 42;
      const dark = v.windowDark && cx === 182 && i === 1;
      p.windowPane(wx, 222, 30, 36, !dark);
      if (cx === 362 && i === 2 && !v.passengerGone) {
        p.circle(wx + 15, 238, 8, '#f2c79b');
        p.rect(wx + 7, 246, 16, 12, '#4aa3e8');
        p.poly([[wx + 7, 232], [wx + 23, 232], [wx + 20, 226], [wx + 10, 226]], '#5a3d26');
      }
    }
    p.circle(cx + 34, 292, 13, '#3c2f22');
    p.circle(cx + 138, 292, 13, '#3c2f22');
  }
  // track
  p.rect(0, 304, 560, 6, '#8a93a5');
  for (let x = 6; x < 560; x += 30) p.rect(x, 308, 16, 6, '#6b4a2f');
  // signal (difference: turns red)
  p.line(528, 318, 528, 216, '#3c2f22', 5);
  p.roundRect(516, 196, 24, 40, 5, '#2a2a2a');
  p.circle(528, 208, 7, v.signalRed ? '#e2543e' : '#5a3d26');
  p.circle(528, 226, 7, v.signalRed ? '#5a3d26' : '#3f9e57');
  // platform clock (difference: jumps ahead)
  p.line(40, 318, 40, 238, '#3c2f22', 5);
  const hourA = v.clockTime ? -Math.PI / 2 + 3.4 : -Math.PI / 2 + 1.6;
  const minA = v.clockTime ? -Math.PI / 2 + 0.4 : -Math.PI / 2 + 5.0;
  p.clockFace(40, 222, 21, hourA, minA);
  // luggage (difference: a suitcase repaints green)
  p.roundRect(84, 356, 46, 32, 5, v.caseGreen ? '#2e9e57' : '#e2543e');
  p.line(98, 356, 98, 348, '#5a3d26', 3.4);
  p.line(116, 356, 116, 348, '#5a3d26', 3.4);
  p.line(98, 348, 116, 348, '#5a3d26', 3.4);
  p.roundRect(138, 364, 38, 26, 5, '#4aa3e8');
  p.roundRect(96, 332, 34, 24, 5, '#e0a33e');
  // bench with cat (difference: cat gone)
  p.rect(238, 356, 96, 10, '#8a5a33');
  p.rect(238, 336, 96, 8, '#8a5a33');
  p.rect(246, 366, 8, 22, '#5a3d26');
  p.rect(318, 366, 8, 22, '#5a3d26');
  if (!v.catGone) p.cat(286, 348, 1.3, '#e88b3a');
  // people: porter (difference: gone), waiting family
  if (!v.porterGone) {
    p.person(428, 404, 1.18, '#2e6da4', '#3a4a6b', '#f2c79b', '#b24a3a');
    p.roundRect(440, 372, 26, 20, 4, '#7a4f8f');
  }
  p.person(486, 406, 1.12, '#f27bb5', '#3a4a6b', '#c98a5e', '#ffd94d');
  p.child(512, 406, 1.2, '#3f9e57');
  p.person(196, 404, 1.1, '#e0a33e', '#7a4f8f', '#f2c79b');
  p.lamp(160, 344, 1.05, true);
  p.plantPot(370, 388, 1.05);
  p.plantPot(52, 392, 1.0);
}

function aquariumHall(p, v) {
  p.skyGradient('#bfeaff', '#8fd8f2', '#5fb3d9');
  // hall frame: columns and a sign
  p.rect(0, 0, 560, 34, '#2e6da4');
  p.text('REEF HALL · 12', 280, 18, 20, '#fff6e0');
  if (v.signFish) p.fish(448, 17, 1.35, '#ffd94d');
  p.rect(0, 34, 26, 300, '#4aa3e8');
  p.rect(534, 34, 26, 300, '#4aa3e8');
  // the great tank
  p.rect(26, 34, 508, 300, '#2a9ec9');
  p.rect(26, 34, 508, 60, '#4fc3e8');
  for (let i = 0; i < 4; i++) p.waveRow(120 + i * 46, 'rgba(255,255,255,0.28)', 5, 56 + i * 8);
  for (let i = 0; i < 16; i++) p.ellipse(p.range(36, 524), p.range(60, 320), p.range(3, 6), 2, 'rgba(255,255,255,0.4)');
  // light rays
  p.poly([[120, 34], [180, 34], [140, 334], [80, 334]], 'rgba(255,255,255,0.10)');
  p.poly([[330, 34], [380, 34], [350, 334], [300, 334]], 'rgba(255,255,255,0.10)');
  // fish schools
  const school = [[90, 110], [126, 128], [162, 106], [198, 124], [234, 108], [270, 126]];
  for (const [x, y] of school) p.fish(x, y, 1.15, '#ffd94d');
  const school2 = [[330, 160], [364, 178], [398, 156], [432, 174]];
  for (const [x, y] of school2) p.fish(x, y, 1.05, '#f27bb5', true);
  // the big hero fish (difference: turns purple)
  p.fish(150, 196, 2.0, v.fishPurple ? '#9b59c9' : '#ff8c42');
  p.fish(452, 96, 1.5, '#4aa3e8');
  p.fish(70, 250, 1.3, '#3f9e57');
  p.fish(500, 230, 1.25, '#e2543e', true);
  // turtle (difference: swims off)
  if (!v.turtleGone) {
    p.ellipse(420, 268, 30, 19, '#3f9e57');
    p.ellipse(420, 264, 20, 12, '#2e7d4f');
    p.circle(454, 262, 9, '#7ec96f');
    p.poly([[396, 282], [382, 294], [400, 292]], '#7ec96f');
    p.poly([[444, 282], [456, 294], [438, 292]], '#7ec96f');
    p.circle(457, 260, 2, '#10222e');
  }
  // jellyfish (difference: turns blue)
  const jelly = v.jellyBlue ? '#4aa3e8' : '#f27bb5';
  p.c.fillStyle = jelly;
  p.c.beginPath();
  p.c.arc(492, 128, 20, Math.PI, 0);
  p.c.closePath();
  p.c.fill();
  for (let i = 0; i < 5; i++) {
    const x = 478 + i * 7;
    p.line(x, 128, x + (i % 2 ? 3 : -3), 152, jelly, 2.6);
  }
  // octopus (difference: gone)
  if (!v.octoGone) {
    p.c.fillStyle = '#e2543e';
    p.c.beginPath();
    p.c.arc(96, 306, 22, Math.PI, 0);
    p.c.closePath();
    p.c.fill();
    p.rect(74, 306, 44, 8, '#e2543e');
    for (let i = 0; i < 4; i++) p.line(80 + i * 11, 314, 76 + i * 12, 326, '#e2543e', 4);
    p.circle(88, 298, 3, '#10222e');
    p.circle(104, 298, 3, '#10222e');
  }
  // coral garden (difference: coral turns violet)
  for (const [x, s, repaints] of [[150, 1, true], [180, 0.8, true], [470, 1, false]]) {
    const coral = repaints && v.coralViolet ? '#9b59c9' : '#ff7a5c';
    p.line(x, 334, x - 10 * s, 308 * s + (1 - s) * 334, coral, 6 * s);
    p.line(x, 334, x, 300 * s + (1 - s) * 334, coral, 6 * s);
    p.line(x, 334, x + 11 * s, 310 * s + (1 - s) * 334, coral, 6 * s);
    p.circle(x, 300 * s + (1 - s) * 334, 5 * s, coral);
  }
  // seaweed (difference: a strand vanishes)
  function weed(x, h) {
    p.line(x, 334, x - 6, 334 - h * 0.5, '#2e9e57', 5);
    p.line(x - 6, 334 - h * 0.5, x + 4, 334 - h, '#2e9e57', 5);
  }
  weed(48, 74);
  if (!v.weedGone) weed(66, 56);
  weed(520, 66);
  weed(238, 48);
  // treasure chest (difference: lid opens, gold spills)
  p.rect(310, 306, 58, 28, '#8a5a33');
  p.rect(310, 306, 58, 7, '#6b4a2f');
  if (v.chestOpen) {
    p.poly([[310, 306], [368, 306], [374, 282], [316, 282]], '#a9764a');
    p.ellipse(339, 306, 26, 8, '#ffd94d');
    p.circle(326, 300, 5, '#ffd94d');
    p.circle(352, 300, 5, '#ffd94d');
  } else {
    p.c.fillStyle = '#a9764a';
    p.c.beginPath();
    p.c.arc(339, 306, 29, Math.PI, 0);
    p.c.closePath();
    p.c.fill();
  }
  p.rect(333, 306, 12, 14, '#c9a24d');
  // bubble column (difference: stops)
  if (!v.bubblesGone) {
    for (let i = 0; i < 6; i++) {
      p.c.strokeStyle = 'rgba(255,255,255,0.85)';
      p.c.lineWidth = 2;
      p.c.beginPath();
      p.c.arc(268 + (i % 2) * 8, 300 - i * 26, 5 + (i % 3), 0, Math.PI * 2);
      p.c.stroke();
    }
  }
  // starfish (difference: turns blue)
  function starfish(x, y, color) {
    p.poly([[x, y - 13], [x + 4, y - 4], [x + 13, y - 4], [x + 6, y + 2], [x + 8, y + 11], [x, y + 6], [x - 8, y + 11], [x - 6, y + 2], [x - 13, y - 4], [x - 4, y - 4]], color);
  }
  starfish(210, 322, '#ff8c42');
  starfish(486, 322, v.starBlue ? '#4aa3e8' : '#ff8c42');
  // sandy floor + shells
  p.rect(26, 334, 508, 12, '#e8d9a8');
  for (let i = 0; i < 8; i++) p.ellipse(p.range(40, 520), p.range(336, 344), p.range(4, 7), 2.4, '#fff6e0');
  // visitors in front of the glass (difference: a kid wanders off)
  p.rect(0, 346, 560, 74, '#2e4a6b');
  p.person(120, 414, 1.25, '#e2543e', '#3a4a6b', '#f2c79b', '#ffd94d');
  if (!v.kidGone) p.child(156, 414, 1.3, '#ffd94d');
  p.person(300, 416, 1.2, '#3f9e57', '#3a4a6b', '#c98a5e');
  p.person(452, 414, 1.22, '#f27bb5', '#7a4f8f', '#f2c79b', '#ffffff');
  p.child(484, 414, 1.25, '#4aa3e8');
}

function clockmakerShop(p, v) {
  p.skyGradient('#f7e3c2', '#f3d9ae', '#eac794');
  p.rect(0, 336, 560, 84, '#a9764a');
  for (let x = 8; x < 560; x += 56) p.line(x, 336, x, 420, 'rgba(70,48,26,0.45)', 2);
  p.roundRect(168, 18, 224, 48, 6, '#7a4f2a');
  p.c.strokeStyle = '#54371d';
  p.c.lineWidth = 2;
  p.c.strokeRect(171, 21, 218, 42);
  p.text(v.signYear ? 'EST · 1875' : 'EST · 1898', 280, 43, 27, '#ffe9b0');
  // wall of clocks, each telling its own time
  const clocks = [
    [80, 110, 30, 0.9, 3.4], [176, 96, 24, 2.2, 5.6], [372, 96, 24, 4.4, 1.2],
    [468, 110, 30, 5.8, 2.8], [120, 196, 22, 3.1, 0.6], [430, 196, 22, 1.4, 4.9],
  ];
  clocks.forEach(([x, y, r, ha, ma], i) => {
    let h = ha;
    let m = ma;
    if (v.clockOne && i === 0) { h = 4.6; m = 1.1; }
    if (v.clockTwo && i === 3) { h = 0.4; m = 5.9; }
    p.clockFace(x, y, r, -Math.PI / 2 + h, -Math.PI / 2 + m);
  });
  // cuckoo clock centre (difference: the cuckoo pops out)
  p.poly([[250, 130], [310, 130], [280, 96]], '#8a5a33');
  p.rect(252, 130, 56, 64, '#a9764a');
  p.clockFace(280, 164, 20, -Math.PI / 2 + 2.0, -Math.PI / 2 + 4.2);
  p.rect(268, 106, 24, 20, '#5a3d26');
  if (v.cuckooOut) {
    p.ellipse(280, 114, 8, 6, '#e2543e');
    p.circle(287, 110, 4.4, '#e2543e');
    p.poly([[291, 110], [297, 112], [291, 114]], '#e0a33e');
    p.line(272, 118, 266, 124, '#b23a2e', 3);
  }
  p.line(268, 194, 262, 218, '#c9a24d', 3);
  p.circle(262, 222, 5, '#c9a24d');
  p.line(292, 194, 298, 218, '#c9a24d', 3);
  p.circle(298, 222, 5, '#c9a24d');
  // grandfather clock right (difference: pendulum swings the other way)
  p.rect(492, 150, 46, 186, '#6b4a2f');
  p.clockFace(515, 182, 19, -Math.PI / 2 + 1.0, -Math.PI / 2 + 3.8);
  p.rect(502, 212, 26, 110, '#8fd0de');
  const pendX = v.pendulumSwing ? 526 : 504;
  p.line(515, 218, pendX, 292, '#c9a24d', 3.4);
  p.circle(pendX, 298, 8, '#c9a24d');
  // shelf of hourglasses (difference: one runs out of sand)
  p.rect(36, 248, 150, 8, '#6b4a2f');
  for (let i = 0; i < 3; i++) {
    const x = 62 + i * 48;
    p.rect(x - 12, 206, 24, 6, '#5a3d26');
    p.rect(x - 12, 242, 24, 6, '#5a3d26');
    p.poly([[x - 10, 212], [x + 10, 212], [x, 228]], 'rgba(200,230,245,0.85)');
    p.poly([[x - 10, 242], [x + 10, 242], [x, 228]], 'rgba(200,230,245,0.85)');
    const empty = v.hourglassEmpty && i === 1;
    if (!empty) {
      p.poly([[x - 7, 216], [x + 7, 216], [x, 226]], '#e0a33e');
      p.poly([[x - 5, 242], [x + 5, 242], [x, 234]], '#e0a33e');
    } else {
      p.poly([[x - 9, 242], [x + 9, 242], [x, 230]], '#e0a33e');
    }
  }
  // workbench: big gear, magnifier, tools, lamp
  p.rect(180, 300, 220, 12, '#6b4a2f');
  p.rect(192, 312, 10, 30, '#5a3d26');
  p.rect(378, 312, 10, 30, '#5a3d26');
  // gear (difference: turns steel-blue)
  const gear = v.gearSteel ? '#7d8aa0' : '#c9a24d';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    p.rect(280 + Math.cos(a) * 26 - 5, 278 + Math.sin(a) * 26 - 5, 10, 10, gear);
  }
  p.circle(280, 278, 24, gear);
  p.circle(280, 278, 9, '#f3d9ae');
  // magnifier (difference: leaves the bench)
  if (!v.magnifierGone) {
    p.c.strokeStyle = '#3c2f22';
    p.c.lineWidth = 4;
    p.c.beginPath(); p.c.arc(222, 282, 15, 0, Math.PI * 2); p.c.stroke();
    p.circle(222, 282, 13, 'rgba(200,230,245,0.5)');
    p.line(233, 293, 246, 304, '#3c2f22', 5);
  }
  p.line(330, 296, 352, 284, '#8a93a5', 4); // screwdriver
  p.line(352, 284, 360, 278, '#e2543e', 5);
  p.circle(210, 296, 6, '#c9a24d');
  p.circle(344, 298, 5, '#8a93a5');
  // bench lamp (difference: shade repaints)
  p.line(376, 300, 376, 262, '#3c2f22', 4);
  p.poly([[360, 262], [392, 262], [384, 240], [368, 240]], v.lampShade ? '#e2543e' : '#3f9e57');
  p.circle(376, 260, 18, 'rgba(255,196,86,0.22)');
  // plant on the shelf (difference: gone) + pocket watches row
  if (!v.plantGone) p.plantPot(140, 206, 1.0);
  for (let i = 0; i < 3; i++) {
    const x = 418 + i * 34;
    p.circle(x, 262, 12, '#f7f0dc');
    p.c.strokeStyle = '#c9a24d';
    p.c.lineWidth = 3;
    p.c.beginPath(); p.c.arc(x, 262, 12, 0, Math.PI * 2); p.c.stroke();
    p.line(x, 262, x + 6, 256, '#33261a', 2);
    p.line(x, 262, x - 3, 254, '#33261a', 2);
  }
  p.rect(404, 278, 108, 6, '#6b4a2f');
  // shop cat (difference: turns white) + clockmaker
  p.cat(500, 362, 1.4, v.catWhite ? '#f4f4f4' : '#e88b3a');
  p.person(96, 406, 1.15, '#2e6da4', '#3a4a6b', '#f2c79b');
  p.child(140, 408, 1.2, '#e2543e');
  p.crate(436, 352, 30);
  p.crate(466, 352, 30);
}

function snowVillage(p, v) {
  p.skyGradient('#a8dcff', '#d6f2ff', '#fff6e0');
  p.sun(76, 56, 23);
  p.cloud(240, 48, 0.95);
  p.cloud(440, 66, 0.8);
  // a bright star over the roofs (difference: appears)
  if (v.roofStar) {
    p.poly([[430, 60], [435, 74], [450, 74], [438, 83], [442, 98], [430, 89], [418, 98], [422, 83], [410, 74], [425, 74]], '#ffd94d');
  }
  // distant pines
  p.pineTree(30, 220, 1.5, '#2e7d4f');
  p.pineTree(528, 216, 1.6, '#2e7d4f');
  p.pineTree(488, 226, 1.2, '#2e7d4f');
  // cottages with snowy roofs
  const cottages = [[70, '#ffe3a3', '#c6452e'], [216, '#ffd6e0', '#7a4f8f'], [362, '#cdeec9', '#2e7d4f']];
  for (const [x, wall, roof] of cottages) {
    p.house(x, 180, 118, 96, wall, roof);
    const slid = v.roofSnow && x === 216;
    if (!slid) p.poly([[x - 8, 182], [x + 126, 182], [x + 59, 140]], '#ffffff');
    else p.poly([[x + 40, 160], [x + 126, 182], [x + 59, 140]], '#ffffff');
    p.rect(x + 84, 140, 12, 22, '#8a5a33');
    p.circle(x + 90, 132, 7, 'rgba(255,255,255,0.9)');
    p.circle(x + 95, 120, 9, 'rgba(255,255,255,0.75)');
    if (v.smokeExtra && x === 70) {
      p.circle(x + 102, 106, 12, 'rgba(255,255,255,0.6)');
      p.circle(x + 112, 90, 15, 'rgba(255,255,255,0.45)');
    }
    p.windowPane(x + 14, 200, 17, 21, !(v.windowDark && x === 70));
    p.windowPane(x + 86, 200, 17, 21, true);
    p.rect(x + 48, 222, 22, 54, '#5a4632');
    // wreath on the middle door (difference: gone)
    if (x === 216 && !v.wreathGone) {
      p.c.strokeStyle = '#2e7d4f';
      p.c.lineWidth = 6;
      p.c.beginPath(); p.c.arc(x + 59, 240, 10, 0, Math.PI * 2); p.c.stroke();
      p.circle(x + 59, 250, 3.4, '#e2543e');
    }
  }
  // snowy ground
  p.rect(0, 276, 560, 144, '#ffffff');
  p.rect(0, 276, 560, 10, '#eef6ff');
  for (let i = 0; i < 12; i++) p.ellipse(p.range(10, 550), p.range(292, 410), p.range(10, 22), 3.4, 'rgba(170,205,240,0.4)');
  // footprints (difference: a pair fades)
  for (let i = 0; i < 5; i++) {
    if (v.footprintsGone && (i === 2 || i === 3)) continue;
    p.ellipse(300 + i * 22, 388 + (i % 2) * 8, 10, 5.5, 'rgba(140,170,215,0.75)');
  }
  // snowman (difference: scarf turns green)
  p.circle(452, 344, 26, '#ffffff');
  p.circle(452, 306, 18, '#ffffff');
  p.c.strokeStyle = 'rgba(150,180,220,0.6)';
  p.c.lineWidth = 2;
  p.c.beginPath(); p.c.arc(452, 344, 26, 0, Math.PI * 2); p.c.stroke();
  p.c.beginPath(); p.c.arc(452, 306, 18, 0, Math.PI * 2); p.c.stroke();
  p.circle(446, 302, 2.4, '#26221e');
  p.circle(458, 302, 2.4, '#26221e');
  p.poly([[452, 306], [466, 309], [452, 311]], '#e88b3a');
  p.rect(436, 320, 32, 9, v.scarfGreen ? '#2e9e57' : '#e2543e');
  p.rect(460, 328, 9, 20, v.scarfGreen ? '#2e9e57' : '#e2543e');
  p.line(428, 338, 404, 322, '#6b4a2f', 3.4);
  p.line(476, 338, 500, 322, '#6b4a2f', 3.4);
  p.circle(452, 340, 3, '#26221e');
  p.circle(452, 352, 3, '#26221e');
  // sled (difference: turns blue)
  const sled = v.sledBlue ? '#2e6da4' : '#e2543e';
  p.line(96, 376, 176, 376, '#8a93a5', 4);
  p.line(100, 376, 108, 362, sled, 4);
  p.line(168, 376, 160, 362, sled, 4);
  p.rect(102, 356, 64, 8, sled);
  p.child(134, 360, 1.2, '#ffd94d');
  // kids playing (difference: one kid gone)
  p.child(250, 402, 1.3, '#e2543e');
  p.circle(268, 372, 8, '#ffffff');
  p.c.strokeStyle = 'rgba(150,180,220,0.7)';
  p.c.beginPath(); p.c.arc(268, 372, 8, 0, Math.PI * 2); p.c.stroke();
  if (!v.kidGone) p.child(330, 402, 1.3, '#4aa3e8');
  p.person(404, 406, 1.12, '#7a4f8f', '#3a4a6b', '#c98a5e', '#e2543e');
  // lamp post (difference: lamp goes out)
  p.lamp(520, 330, 1.15, !v.lampDark);
  p.line(520, 356, 520, 380, '#3c2f22', 4);
  // decorated pine (difference: star topper appears)
  p.pineTree(56, 356, 1.7, '#2e7d4f');
  p.circle(48, 316, 4, '#e2543e');
  p.circle(64, 330, 4, '#ffd94d');
  p.circle(54, 340, 4, '#4aa3e8');
  if (v.treeStar) {
    p.poly([[56, 284], [59, 292], [68, 292], [61, 297], [63, 306], [56, 301], [49, 306], [51, 297], [44, 292], [53, 292]], '#ffd94d');
  }
  if (!v.dogGone) p.dog(196, 408, 1.2, '#b5793f');
  // falling snow specks
  for (let i = 0; i < 26; i++) p.circle(p.range(4, 556), p.range(4, 300), p.range(1.4, 2.8), 'rgba(255,255,255,0.9)');
}

function bazaar(p, v) {
  p.skyGradient('#ffe9b8', '#ffd9a0', '#ffc98a');
  p.sun(66, 50, 22);
  // arched facade with tiles (difference: a big tile turns red)
  p.rect(30, 84, 500, 150, '#f7e8cf');
  for (let i = 0; i < 10; i++) {
    const tile = v.tileRed && i === 4 ? '#e2543e' : i % 2 ? '#4aa3e8' : '#1f9e9e';
    p.rect(44 + i * 49, 96, 38, 30, tile);
    p.poly([[63 + i * 49, 102], [72 + i * 49, 111], [63 + i * 49, 120], [54 + i * 49, 111]], '#fff6e0');
  }
  for (let i = 0; i < 4; i++) {
    const x = 62 + i * 128;
    p.c.fillStyle = '#8a5a33';
    p.c.beginPath();
    p.c.arc(x + 44, 176, 44, Math.PI, 0);
    p.c.closePath();
    p.c.fill();
    p.rect(x, 176, 88, 58, '#8a5a33');
    p.rect(x + 6, 182, 76, 52, '#6b4a2f');
    // wares inside the arch: hanging fabrics and a shelf of jars
    const fabrics = ['#e2543e', '#4aa3e8', '#f27bb5', '#3f9e57'];
    for (let f = 0; f < 3; f++) {
      p.rect(x + 12 + f * 24, 150, 18, 34, fabrics[(i + f) % 4]);
      p.line(x + 12 + f * 24, 160, x + 30 + f * 24, 160, 'rgba(255,246,224,0.6)', 2);
    }
    for (let f = 0; f < 3; f++) p.line(x + 21 + f * 24, 184, x + 21 + f * 24, 192, '#ffd94d', 2.4);
    p.circle(x + 44, 146, 7, '#ffd94d');
  }
  p.bird(140, 40, 1.4, '#7a5a3a');
  p.bird(176, 52, 1.2, '#7a5a3a');
  p.bird(452, 36, 1.3, '#7a5a3a');
  p.bunting(30, 88, 180, 84, 14, ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8'], 7);
  p.bunting(380, 84, 530, 88, 14, ['#4aa3e8', '#f27bb5', '#e2543e', '#ffd94d'], 7);
  p.signBoard(190, 36, 180, 40, v.signLetter ? 'SPICE' : 'SPICES');
  // hanging lanterns (difference: one goes dark)
  for (let i = 0; i < 5; i++) {
    const x = 76 + i * 104;
    p.line(x, 84, x, 100, '#5a3d26', 2.4);
    const dark = v.lanternDark && i === 3;
    if (!dark) p.circle(x, 112, 17, 'rgba(255,196,86,0.3)');
    p.roundRect(x - 9, 100, 18, 24, 5, dark ? '#8a7a5f' : '#ffca5f');
    p.rect(x - 11, 97, 22, 4, '#3c2f22');
  }
  // carpets hanging (differences: stripe repaints, a diamond vanishes)
  function carpet(x, y, w, h, base, stripe, diamonds) {
    p.rect(x, y, w, h, base);
    p.rect(x, y + h * 0.42, w, h * 0.2, stripe);
    for (let i = 0; i < diamonds; i++) {
      const dx = x + w * (0.25 + i * 0.25);
      p.poly([[dx, y + h * 0.16], [dx + 9, y + h * 0.3], [dx, y + h * 0.44], [dx - 9, y + h * 0.3]], '#ffd94d');
    }
    for (let i = 0; i < 6; i++) p.line(x + 6 + i * (w - 12) / 5, y + h, x + 6 + i * (w - 12) / 5, y + h + 7, base, 2.4);
  }
  carpet(44, 196, 96, 78, '#b24a3a', v.carpetStripe ? '#2e9e57' : '#e0a33e', 3);
  carpet(232, 196, 96, 78, '#2e6da4', '#f27bb5', v.diamondGone ? 2 : 3);
  carpet(420, 196, 96, 78, '#7a4f8f', '#ffd94d', 3);
  // ground + stalls front
  p.rect(0, 282, 560, 138, '#e8cfa0');
  p.cobbleRow(330, 16, 'rgba(120,90,50,0.3)');
  p.cobbleRow(386, 16, 'rgba(120,90,50,0.3)');
  // pots row (differences: a pot leaves, a pot turns green)
  const potColors = ['#c65b3f', '#e0a33e', '#2e6da4', '#c65b3f', '#7a4f8f'];
  for (let i = 0; i < 5; i++) {
    if (v.potGone && i === 1) continue;
    const x = 52 + i * 44;
    const color = v.potGreen && i === 3 ? '#2e9e57' : potColors[i];
    p.ellipse(x, 330, 16, 13, color);
    p.rect(x - 8, 312, 16, 8, color);
    p.ellipse(x, 312, 9, 3.4, '#5a3d26');
  }
  // big jug (difference: repaints blue)
  const jug = v.jugBlue ? '#2e6da4' : '#e88b3a';
  p.ellipse(300, 332, 18, 16, jug);
  p.rect(292, 310, 16, 10, jug);
  p.c.strokeStyle = jug;
  p.c.lineWidth = 4.4;
  p.c.beginPath(); p.c.arc(320, 328, 10, -Math.PI * 0.4, Math.PI * 0.5); p.c.stroke();
  p.line(284, 328, 316, 328, '#fff6e0', 3);
  // spice sacks (difference: one changes colour)
  const sacks = ['#e2543e', '#e0a33e', '#f27bb5', '#3f9e57'];
  for (let i = 0; i < 4; i++) {
    const x = 356 + i * 46;
    const color = v.sackColor && i === 2 ? '#2e6da4' : sacks[i];
    p.poly([[x - 16, 348], [x + 16, 348], [x + 11, 316], [x - 11, 316]], '#d9b98a');
    p.ellipse(x, 318, 13, 5, color);
  }
  // people (difference: a shopper gone) + cat (difference: slips away)
  p.person(120, 408, 1.15, '#e2543e', '#3a4a6b', '#c98a5e', '#ffd94d');
  if (!v.shopperGone) p.person(196, 406, 1.12, '#4aa3e8', '#7a4f8f', '#f2c79b');
  p.person(268, 408, 1.1, '#3f9e57', '#3a4a6b', '#f2c79b', '#ffffff');
  p.child(300, 408, 1.2, '#ffd94d');
  p.person(452, 406, 1.14, '#7a4f8f', '#b24a3a', '#c98a5e', '#f27bb5');
  if (!v.catGone) p.cat(514, 396, 1.4, '#e88b3a');
  p.barrel(28, 402, 1.05);
  p.crate(486, 356, 30);
  p.plantPot(540, 404, 0.95);
}

function lighthouseCove(p, v) {
  p.skyGradient('#ffd9a0', '#ffb98a', '#f78fb5');
  const sunY = v.sunSank ? 196 : 150;
  p.circle(300, sunY, 46, 'rgba(255,190,90,0.35)');
  p.circle(300, sunY, 34, '#ffd94d');
  p.cloud(110, 56, 1.0, 'rgba(255,240,220,0.95)');
  p.cloud(450, 44, 0.9, 'rgba(255,240,220,0.9)');
  p.cloud(350, 96, 0.7, 'rgba(255,240,220,0.85)');
  p.cloud(200, 130, 0.65, 'rgba(255,240,220,0.8)');
  // distant headland and a horizon sail
  p.poly([[180, 252], [230, 228], [286, 240], [320, 252]], 'rgba(138,90,120,0.55)');
  p.boat(206, 246, 0.55, '#8a5a78', '#fff6e0');
  // big gulls (difference: one leaves)
  const gulls = [[180, 84], [216, 100], [398, 78], [436, 96], [470, 82]];
  for (const [x, y] of gulls) {
    if (v.gullGone && x === 436) continue;
    p.bird(x, y, 2.0, '#4a3a52');
  }
  // lighthouse on the left rock
  p.poly([[0, 420], [0, 300], [70, 262], [150, 280], [190, 340], [190, 420]], '#8a7a8f');
  p.poly([[58, 268], [74, 122], [96, 122], [112, 268]], '#fff6e0');
  p.rect(68, 150, 34, 24, '#e2543e');
  p.rect(64, 188, 42, 24, v.stripeBlue ? '#2e6da4' : '#e2543e');
  p.rect(60, 226, 50, 24, '#e2543e');
  p.rect(74, 104, 22, 18, '#3c2f22');
  p.circle(85, 113, 7, '#ffd94d');
  // beam (difference: sweeps higher)
  p.poly([[92, 106], [262, 126], [262, 162], [92, 122]], 'rgba(255,230,150,0.62)');
  p.poly([[72, 104], [98, 104], [85, 90]], '#8f3324');
  p.rect(79, 246, 12, 20, '#5a4632');
  // sea
  p.rect(0, 252, 560, 92, '#4fb6d9');
  p.rect(0, 252, 560, 8, '#a8e4f2');
  for (let i = 0; i < 4; i++) p.waveRow(276 + i * 20, 'rgba(255,255,255,0.5)', 4, 52 + i * 6);
  // sun path on the water (difference: breaks)
  for (let i = 0; i < 5; i++) {
    if (v.pathBroken && i === 2) continue;
    p.ellipse(300 + (i % 2 ? 12 : -12), 264 + i * 16, 26 - i * 2, 3.4, 'rgba(255,214,90,0.75)');
  }
  // boats (difference: sail gains a big red patch)
  p.boat(330, 306, 1.35, '#b24a3a');
  if (v.sailPatch) p.rect(336, 282, 18, 16, '#e2543e');
  p.flag(330, 262, 20, 12, '#e2543e');
  p.boat(452, 292, 1.05, '#2e6da4');
  p.boat(226, 322, 0.9, '#e0a33e');
  // cottages right (differences: window dark, door opens)
  p.house(392, 196, 84, 62, '#fff3d9', '#b24a3a');
  p.windowPane(404, 212, 14, 17, !v.cottageWindowDark);
  p.windowPane(446, 212, 14, 17, true);
  if (v.doorOpen) {
    p.rect(426, 222, 16, 36, '#3a2a1a');
    p.poly([[426, 222], [436, 226], [436, 258], [426, 258]], '#8a5a33');
  } else {
    p.rect(426, 222, 16, 36, '#8a5a33');
    p.circle(438, 240, 2, '#ffd94d');
  }
  p.plantPot(404, 258, 0.85);
  p.house(488, 206, 66, 52, '#cfe4ff', '#3f6d9e');
  p.windowPane(500, 220, 13, 16, true);
  p.rect(522, 228, 13, 30, '#5a4632');
  p.flag(521, 188, 24, 14, v.flagGreen ? '#2e9e57' : '#e2543e');
  p.line(521, 206, 521, 186, '#5a3d26', 3);
  // shore foreground
  p.rect(0, 344, 560, 76, '#f2d9a0');
  p.rect(0, 344, 560, 8, '#fff6e0');
  // stepping stones (difference: one sinks)
  const stones = [[250, 376], [292, 384], [336, 376], [380, 384]];
  stones.forEach(([x, y], i) => {
    if (v.stoneGone && i === 1) return;
    p.ellipse(x, y, 20, 8, '#9aa3ad');
    p.ellipse(x - 4, y - 2, 12, 4.4, '#c3ccd6');
  });
  // keeper (difference: steps inside) + shore folk
  if (!v.keeperGone) {
    p.person(140, 404, 1.18, '#e2543e', '#3a4a6b', '#f2c79b', '#ffd94d');
    p.circle(156, 380, 6, '#ffd94d');
    p.circle(156, 380, 11, 'rgba(255,214,90,0.35)');
  }
  p.person(436, 406, 1.12, '#4aa3e8', '#b24a3a', '#c98a5e', '#ffffff');
  p.child(464, 406, 1.2, '#3f9e57');
  // big crab (difference: scuttles off)
  if (!v.crabGone) {
    p.ellipse(210, 398, 16, 10, '#e2543e');
    p.circle(192, 388, 7, '#e2543e');
    p.circle(228, 388, 7, '#e2543e');
    p.circle(204, 392, 2.2, '#26221e');
    p.circle(216, 392, 2.2, '#26221e');
    p.line(196, 404, 186, 410, '#e2543e', 3.4);
    p.line(224, 404, 234, 410, '#e2543e', 3.4);
  }
  // bucket + spade (difference: bucket repaints)
  p.poly([[498, 386], [522, 386], [518, 406], [502, 406]], v.bucketBlue ? '#2e6da4' : '#e2543e');
  p.line(530, 384, 538, 402, '#e0a33e', 4);
  p.poly([[534, 402], [544, 402], [539, 412]], '#e0a33e');
  // beach umbrella and towel
  p.line(356, 402, 348, 356, '#8a5a33', 3.4);
  p.poly([[318, 360], [380, 360], [349, 336]], '#e2543e');
  p.poly([[334, 360], [364, 360], [349, 336]], '#fff6e0');
  p.rect(322, 402, 52, 10, '#4aa3e8');
  p.rect(322, 402, 52, 3.4, '#fff6e0');
  p.ellipse(66, 392, 20, 9, '#9aa3ad');
  p.ellipse(104, 400, 14, 7, '#c3ccd6');
  for (let i = 0; i < 8; i++) p.ellipse(p.range(10, 550), p.range(356, 414), p.range(4, 8), 2.2, 'rgba(160,120,70,0.4)');
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Morning', place: 'Postcard 1 · the quay at dawn', seconds: 150, seed: 1101,
    diffs: [
      { id: 'kiteGone', x: 432, y: 82, r: 42, name: 'The big red kite blew away' },
      { id: 'roofColor', x: 196, y: 150, r: 34, name: 'A harbor roof turned purple' },
      { id: 'doorColor', x: 349, y: 222, r: 28, name: 'A cottage door turned red' },
      { id: 'stripeBlue', x: 500, y: 199, r: 30, name: 'A lighthouse stripe turned blue' },
      { id: 'sailPink', x: 262, y: 282, r: 36, name: 'The big sail turned pink' },
      { id: 'flagGreen', x: 266, y: 251, r: 30, name: 'The big boat flies a green flag' },
      { id: 'boatMoved', x: 425, y: 286, r: 48, name: 'The little boat drifted east' },
      { id: 'buoyYellow', x: 180, y: 326, r: 30, name: 'The buoy swapped its colours' },
      { id: 'crateGone', x: 61, y: 310, r: 28, name: 'The top crate vanished' },
      { id: 'fisherGone', x: 308, y: 378, r: 34, name: 'The fisher packed up and left' },
      { id: 'catGone', x: 452, y: 386, r: 28, name: 'The dock cat slipped away' },
    ],
    paint: harborMorning,
  },
  {
    id: 'bakery', name: 'Bakery Window', place: 'Postcard 2 · first loaves out', seconds: 145, seed: 2202,
    diffs: [
      { id: 'signYear', x: 352, y: 63, r: 34, name: 'The bakery sign rewrote its year' },
      { id: 'awningStripe', x: 262, y: 125, r: 30, name: 'An awning stripe turned green' },
      { id: 'cakeGone', x: 210, y: 232, r: 30, name: 'The pink cake sold out' },
      { id: 'jarBlue', x: 240, y: 276, r: 28, name: 'A jam jar turned blueberry' },
      { id: 'doorOpen', x: 420, y: 222, r: 52, name: 'The bakery door swung open' },
      { id: 'catGrey', x: 480, y: 214, r: 30, name: 'The sill cat turned grey' },
      { id: 'pretzelGone', x: 476, y: 126, r: 26, name: 'The pretzel sign fell down' },
      { id: 'priceDigit', x: 53, y: 340, r: 32, name: 'The price board went up' },
      { id: 'bikeTeal', x: 354, y: 372, r: 38, name: 'The bicycle turned teal' },
      { id: 'bakerGone', x: 120, y: 378, r: 34, name: 'The baker stepped inside' },
    ],
    paint: bakeryWindow,
  },
  {
    id: 'library', name: 'Library Nook', place: 'Postcard 3 · quiet stacks', seconds: 140, seed: 3303,
    diffs: [
      { id: 'clockTime', x: 280, y: 38, r: 30, name: 'The wall clock tells another time' },
      { id: 'windowBird', x: 298, y: 172, r: 28, name: 'The window bird flew off' },
      { id: 'bookGap', x: 452, y: 196, r: 34, name: 'A gap opened in the shelves' },
      { id: 'ladderGone', x: 404, y: 212, r: 78, name: 'The ladder was taken away' },
      { id: 'globePurple', x: 496, y: 268, r: 34, name: 'The globe’s land turned purple' },
      { id: 'chairGreen', x: 89, y: 284, r: 42, name: 'The armchair turned green' },
      { id: 'catGone', x: 88, y: 290, r: 30, name: 'The reading cat slipped away' },
      { id: 'lampTeal', x: 232, y: 258, r: 28, name: 'The lamp shade turned teal' },
      { id: 'teapotGone', x: 302, y: 292, r: 28, name: 'The teapot left the table' },
      { id: 'rugDiamond', x: 284, y: 380, r: 28, name: 'A rug diamond faded out' },
      { id: 'plantGone', x: 60, y: 48, r: 28, name: 'The shelf plant vanished' },
    ],
    paint: libraryNook,
  },
  {
    id: 'festival', name: 'Festival Street', place: 'Postcard 4 · fair day', seconds: 135, seed: 4404,
    diffs: [
      { id: 'flagPurple', x: 181, y: 112, r: 28, name: 'A bunting flag turned purple' },
      { id: 'starBlue', x: 256, y: 152, r: 30, name: 'The big star turned blue' },
      { id: 'cakeTopGone', x: 211, y: 206, r: 28, name: 'The cake tower lost its top' },
      { id: 'signLetter', x: 345, y: 262, r: 34, name: 'The toy stall misspelled itself' },
      { id: 'horseGreen', x: 332, y: 224, r: 34, name: 'The toy horse turned green' },
      { id: 'balloonGone', x: 512, y: 186, r: 30, name: 'The green balloon escaped' },
      { id: 'poleFlagGreen', x: 285, y: 208, r: 30, name: 'The tall flag turned green' },
      { id: 'drummerGone', x: 96, y: 380, r: 36, name: 'The drummer marched off' },
      { id: 'dogGone', x: 478, y: 396, r: 30, name: 'The fair dog wandered off' },
    ],
    paint: festivalStreet,
  },
  {
    id: 'observatory', name: 'Observatory Hill', place: 'Postcard 5 · first stars out', seconds: 130, seed: 5505,
    diffs: [
      { id: 'cometGone', x: 128, y: 106, r: 40, name: 'The comet streaked away' },
      { id: 'moonShadow', x: 484, y: 62, r: 30, name: 'Shadow crept over the moon' },
      { id: 'domeSlit', x: 283, y: 224, r: 34, name: 'The dome slit opened wider' },
      { id: 'scopeAngle', x: 306, y: 200, r: 40, name: 'The telescope tilted skyward' },
      { id: 'windowDark', x: 330, y: 286, r: 26, name: 'An observatory window went dark' },
      { id: 'pathLampDark', x: 330, y: 356, r: 28, name: 'A path lamp went out' },
      { id: 'owlGone', x: 490, y: 260, r: 28, name: 'The owl left its branch' },
      { id: 'stargazerGone', x: 168, y: 378, r: 32, name: 'A stargazer went home' },
      { id: 'chartStar', x: 434, y: 380, r: 26, name: 'A red star joined the chart' },
    ],
    paint: observatoryHill,
  },
  {
    id: 'garden', name: 'Garden Party', place: 'Postcard 6 · tea at four', seconds: 128, seed: 6606,
    diffs: [
      { id: 'applesGreen', x: 62, y: 172, r: 46, name: 'The apples ripened green' },
      { id: 'buntingFlag', x: 261, y: 166, r: 28, name: 'A bunting flag turned purple' },
      { id: 'butterflyGone', x: 189, y: 124, r: 32, name: 'The big butterfly fluttered off' },
      { id: 'teapotBlue', x: 238, y: 294, r: 30, name: 'The teapot turned blue' },
      { id: 'cakeGone', x: 348, y: 288, r: 28, name: 'The cake stand emptied' },
      { id: 'hatPink', x: 158, y: 362, r: 28, name: 'A sunhat turned pink' },
      { id: 'flowerPatch', x: 144, y: 372, r: 38, name: 'A flower patch turned blue' },
      { id: 'canMoved', x: 168, y: 338, r: 54, name: 'The watering can shuffled over' },
      { id: 'dogGone', x: 520, y: 396, r: 30, name: 'The garden dog wandered off' },
    ],
    paint: gardenParty,
  },
  {
    id: 'train', name: 'Evening Train', place: 'Postcard 7 · the 9:40 to Northfield', seconds: 125, seed: 7707,
    diffs: [
      { id: 'signLetter', x: 280, y: 88, r: 56, name: 'The station sign changed its colours' },
      { id: 'boardTime', x: 482, y: 87, r: 40, name: 'The departure board slipped fifteen minutes' },
      { id: 'shootingStar', x: 438, y: 56, r: 34, name: 'A shooting star crossed the sky' },
      { id: 'smokeExtra', x: 108, y: 112, r: 36, name: 'The engine puffed extra smoke' },
      { id: 'windowDark', x: 239, y: 240, r: 30, name: 'A carriage window went dark' },
      { id: 'passengerGone', x: 475, y: 240, r: 30, name: 'A passenger left the window' },
      { id: 'signalRed', x: 528, y: 216, r: 28, name: 'The signal turned red' },
      { id: 'clockTime', x: 40, y: 222, r: 26, name: 'The platform clock jumped ahead' },
      { id: 'caseGreen', x: 107, y: 370, r: 32, name: 'A suitcase turned green' },
      { id: 'catGone', x: 286, y: 342, r: 30, name: 'The bench cat wandered off' },
      { id: 'porterGone', x: 436, y: 380, r: 36, name: 'The porter clocked off' },
    ],
    paint: eveningTrain,
  },
  {
    id: 'aquarium', name: 'Aquarium Hall', place: 'Postcard 8 · behind the glass', seconds: 122, seed: 8808,
    diffs: [
      { id: 'signFish', x: 448, y: 17, r: 30, name: 'The hall sign gained a fish' },
      { id: 'fishPurple', x: 150, y: 196, r: 40, name: 'The big fish turned purple' },
      { id: 'jellyBlue', x: 492, y: 136, r: 32, name: 'The jellyfish turned blue' },
      { id: 'turtleGone', x: 424, y: 272, r: 40, name: 'The turtle swam off' },
      { id: 'octoGone', x: 96, y: 308, r: 34, name: 'The octopus hid away' },
      { id: 'coralViolet', x: 165, y: 316, r: 36, name: 'The coral turned violet' },
      { id: 'weedGone', x: 66, y: 306, r: 30, name: 'A seaweed strand vanished' },
      { id: 'chestOpen', x: 339, y: 302, r: 38, name: 'The treasure chest opened' },
      { id: 'bubblesGone', x: 272, y: 230, r: 50, name: 'The bubble column stopped' },
      { id: 'starBlue', x: 486, y: 322, r: 26, name: 'A starfish turned blue' },
      { id: 'kidGone', x: 156, y: 392, r: 32, name: 'A young visitor wandered off' },
    ],
    paint: aquariumHall,
  },
  {
    id: 'clockshop', name: 'Clockmaker Shop', place: 'Postcard 9 · every clock disagrees', seconds: 120, seed: 9909,
    diffs: [
      { id: 'signYear', x: 322, y: 43, r: 36, name: 'The shop sign rewrote its year' },
      { id: 'clockOne', x: 80, y: 110, r: 34, name: 'A wall clock changed its mind' },
      { id: 'clockTwo', x: 468, y: 110, r: 34, name: 'Another clock jumped ahead' },
      { id: 'cuckooOut', x: 280, y: 114, r: 26, name: 'The cuckoo popped out' },
      { id: 'hourglassEmpty', x: 110, y: 228, r: 28, name: 'An hourglass ran out of sand' },
      { id: 'gearSteel', x: 280, y: 278, r: 36, name: 'The big gear turned steel-blue' },
      { id: 'magnifierGone', x: 228, y: 288, r: 28, name: 'The magnifier left the bench' },
      { id: 'lampShade', x: 376, y: 252, r: 28, name: 'The bench lamp turned red' },
      { id: 'pendulumSwing', x: 515, y: 262, r: 40, name: 'The pendulum swung the other way' },
      { id: 'plantGone', x: 140, y: 192, r: 28, name: 'The shelf plant vanished' },
      { id: 'catWhite', x: 500, y: 356, r: 32, name: 'The shop cat turned white' },
    ],
    paint: clockmakerShop,
  },
  {
    id: 'snow', name: 'Snow Village', place: 'Postcard 10 · first snow', seconds: 118, seed: 1010,
    diffs: [
      { id: 'roofStar', x: 430, y: 80, r: 28, name: 'A star appeared over the roofs' },
      { id: 'smokeExtra', x: 176, y: 100, r: 34, name: 'A chimney puffed extra smoke' },
      { id: 'roofSnow', x: 262, y: 162, r: 42, name: 'Snow slid off a roof' },
      { id: 'windowDark', x: 93, y: 211, r: 26, name: 'A cottage window went dark' },
      { id: 'wreathGone', x: 275, y: 240, r: 26, name: 'The door wreath came down' },
      { id: 'scarfGreen', x: 452, y: 332, r: 34, name: 'The snowman’s scarf turned green' },
      { id: 'sledBlue', x: 134, y: 362, r: 40, name: 'The sled turned blue' },
      { id: 'kidGone', x: 330, y: 382, r: 32, name: 'A snowball fighter went in for cocoa' },
      { id: 'footprintsGone', x: 355, y: 392, r: 34, name: 'A pair of footprints faded' },
      { id: 'lampDark', x: 520, y: 330, r: 28, name: 'A lamp post went out' },
      { id: 'treeStar', x: 56, y: 296, r: 28, name: 'The pine gained a star' },
      { id: 'dogGone', x: 196, y: 398, r: 30, name: 'The village dog trotted off' },
    ],
    paint: snowVillage,
  },
  {
    id: 'bazaar', name: 'The Bazaar', place: 'Postcard 11 · spice and carpets', seconds: 115, seed: 1111,
    diffs: [
      { id: 'signLetter', x: 280, y: 56, r: 38, name: 'The sign lost a letter' },
      { id: 'tileRed', x: 263, y: 111, r: 30, name: 'An arch tile turned red' },
      { id: 'lanternDark', x: 388, y: 112, r: 28, name: 'A bazaar lantern went out' },
      { id: 'carpetStripe', x: 92, y: 240, r: 36, name: 'A carpet stripe turned green' },
      { id: 'diamondGone', x: 304, y: 222, r: 32, name: 'A carpet lost a diamond' },
      { id: 'potGone', x: 96, y: 326, r: 28, name: 'A pot left the row' },
      { id: 'potGreen', x: 184, y: 326, r: 28, name: 'A pot turned green' },
      { id: 'jugBlue', x: 302, y: 328, r: 32, name: 'The big jug turned blue' },
      { id: 'sackColor', x: 444, y: 320, r: 28, name: 'A spice sack changed colour' },
      { id: 'shopperGone', x: 196, y: 382, r: 34, name: 'A shopper slipped away' },
      { id: 'catGone', x: 514, y: 390, r: 30, name: 'The bazaar cat slipped away' },
    ],
    paint: bazaar,
  },
  {
    id: 'cove', name: 'Lighthouse Cove', place: 'Postcard 12 · sunset, the last card', seconds: 112, seed: 1212,
    diffs: [
      { id: 'gullGone', x: 436, y: 96, r: 28, name: 'A gull left the flight home' },
      { id: 'sunSank', x: 300, y: 173, r: 56, name: 'The sun sank toward the sea' },
      { id: 'stripeBlue', x: 85, y: 200, r: 30, name: 'A lighthouse stripe turned blue' },
      { id: 'sailPatch', x: 345, y: 290, r: 28, name: 'The sail gained a red patch' },
      { id: 'cottageWindowDark', x: 411, y: 220, r: 26, name: 'A cottage window went dark' },
      { id: 'doorOpen', x: 434, y: 240, r: 28, name: 'The cottage door swung open' },
      { id: 'flagGreen', x: 533, y: 195, r: 26, name: 'The cottage flag turned green' },
      { id: 'pathBroken', x: 300, y: 296, r: 36, name: 'The sun path broke on the water' },
      { id: 'stoneGone', x: 292, y: 384, r: 28, name: 'A stepping stone sank' },
      { id: 'keeperGone', x: 146, y: 380, r: 34, name: 'The keeper stepped inside' },
      { id: 'crabGone', x: 210, y: 396, r: 30, name: 'The big crab scuttled off' },
      { id: 'bucketBlue', x: 510, y: 396, r: 26, name: 'The bucket turned blue' },
    ],
    paint: lighthouseCove,
  },
];

export function paintScene(ctx, scene, variant) {
  const painter = new Painter(ctx, scene.seed);
  scene.paint(painter, variant || {});
}

export function allDifferencesOn(scene) {
  const variant = {};
  for (const diff of scene.diffs) variant[diff.id] = true;
  return variant;
}

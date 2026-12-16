// scenes.js — the twelve postcard scenes of Twin Postcards.
// Each scene paints a dense little picture twice: once plain, once with its
// differences switched on. A difference is a small, fair change buried in a
// busy picture — one dark window among twenty, one flag of another colour,
// one missing bird in a flock. The diff list names every change and where it
// hides, which is also what the found-list reads aloud when you catch one.

import { Painter } from './paint.js';

export const SCENE_W = 560;
export const SCENE_H = 420;

function harborMorning(p, v) {
  p.skyGradient('#ffe9b8', '#ffd9a0', '#ffb98a');
  p.sun(86, 66, 26);
  p.cloud(180, 54, 1.0);
  p.cloud(330, 84, 0.8);
  p.cloud(470, 44, 0.7);
  // a loose flock of gulls across the top
  const gulls = [[250, 60], [286, 74], [322, 58], [356, 78], [392, 64], [430, 70], [462, 56]];
  for (const [x, y] of gulls) {
    if (v.gullMissing && x === 430) continue;
    p.bird(x, y, 1.2, '#7a5a3a');
  }
  // harbor houses along the quay
  const houses = [
    [18, '#f2e3c2', '#c65b3f'], [92, '#e8d7f0', '#7a4f8f'], [166, '#d9ecd2', '#4f7d5a'],
    [240, '#f6d9c8', '#b24a3a'], [314, '#d2e4f2', '#3f6d9e'],
  ];
  for (const [x, wall, roof] of houses) {
    p.house(x, 168, 62, 66, wall, roof);
    for (let i = 0; i < 3; i++) {
      const lit = !(v.windowDark && x === 166 && i === 1);
      p.windowPane(x + 8 + i * 18, 186, 11, 14, lit);
    }
    p.windowPane(x + 25, 208, 11, 14, true);
  }
  // lighthouse on the right
  p.poly([[472, 234], [488, 110], [508, 110], [524, 234]], '#f4ead2');
  p.rect(481, 138, 34, 16, '#c6452e');
  p.rect(478, 172, 40, 16, v.stripeBlue ? '#2e6da4' : '#c6452e');
  p.rect(475, 206, 46, 16, '#c6452e');
  p.rect(486, 92, 24, 18, '#3c2f22');
  p.circle(498, 101, 6, v.lampDark ? '#6b5a44' : '#ffd94d');
  if (!v.lampDark) p.circle(498, 101, 13, 'rgba(255,214,90,0.35)');
  p.poly([[484, 92], [512, 92], [498, 78]], '#8f3324');
  // water
  p.rect(0, 234, 560, 186, '#5fb3c9');
  p.rect(0, 234, 560, 10, '#8fd0de');
  for (let i = 0; i < 6; i++) p.waveRow(258 + i * 26, 'rgba(255,255,255,0.5)', 4, 52 + i * 6);
  // boats
  p.boat(120, 292, 1.15, '#b24a3a');
  p.flag(120, 256, 15, 9, v.flagGreen ? '#3f9e57' : '#e2543e');
  p.boat(282, 310, 1.3, '#2e6da4', v.sailPink ? '#f2a7c3' : '#f6efdd');
  p.boat(412, 288, 0.95, '#e0a33e');
  // buoy
  p.ellipse(472, 336, 13, 7, v.buoySwap ? '#f4ead2' : '#e2543e');
  p.rect(466, 322, 12, 12, v.buoySwap ? '#e2543e' : '#f4ead2');
  p.circle(472, 318, 4, '#ffd94d');
  // dock with crates and a gull on a post
  p.rect(0, 356, 560, 64, '#9a6b43');
  for (let x = 6; x < 560; x += 42) p.line(x, 356, x, 420, 'rgba(60,40,22,0.4)', 2);
  const crates = [[40, 330], [72, 330], [56, 306], [500, 332], [528, 332]];
  for (const [x, y] of crates) {
    if (v.crateMissing && x === 56) continue;
    p.roundRect(x, y, 26, 24, 3, '#c98d54');
    p.line(x, y + 12, x + 26, y + 12, '#8a5a33', 2);
  }
  p.rect(346, 330, 8, 30, '#6b4a2f');
  if (!v.postGullGone) {
    p.ellipse(350, 326, 10, 6, '#f4f4f4');
    p.circle(358, 320, 4.5, '#f4f4f4');
    p.poly([[362, 320], [369, 322], [362, 324]], '#e0a33e');
  }
  p.cobbleRow(392, 14);
}

function bakeryWindow(p, v) {
  p.skyGradient('#fdeeda', '#fbe3c2', '#f5cf9e');
  p.rect(0, 300, 560, 120, '#c98d54');
  p.cobbleRow(340, 18, 'rgba(90,64,36,0.3)');
  p.cobbleRow(382, 18, 'rgba(90,64,36,0.3)');
  // shop front
  p.rect(40, 90, 480, 220, '#f7e8cf');
  p.rect(40, 90, 480, 14, '#b24a3a');
  p.signBoard(180, 44, 200, 40, v.yearDigit ? 'BAKERY · 1963' : 'BAKERY · 1962');
  // striped awning
  for (let i = 0; i < 12; i++) {
    const color = (v.awningStripe && i === 5) ? '#3f9e57' : (i % 2 ? '#f4ead2' : '#c6452e');
    p.poly([[52 + i * 38, 104], [90 + i * 38, 104], [84 + i * 38, 132], [58 + i * 38, 132]], color);
  }
  // big window with shelves
  p.rect(70, 140, 300, 150, '#ffe9c4');
  p.c.strokeStyle = '#8a5a33'; p.c.lineWidth = 5; p.c.strokeRect(70, 140, 300, 150);
  p.line(220, 140, 220, 290, '#8a5a33', 4);
  // bread rows
  for (let row = 0; row < 3; row++) {
    const y = 176 + row * 40;
    p.rect(78, y + 12, 284, 5, '#a9713f');
    for (let i = 0; i < 6; i++) {
      if (v.loafMissing && row === 1 && i === 2) continue;
      const x = 92 + i * 46;
      p.ellipse(x, y, 17, 10, row === 1 ? '#d98e4a' : '#e8a95c');
      p.line(x - 8, y - 5, x - 3, y - 1, '#b9713a', 2);
      p.line(x, y - 6, x + 4, y - 2, '#b9713a', 2);
    }
  }
  // jars on the counter
  const jarFills = ['#c6452e', '#e0a33e', '#7a4f8f', '#3f9e57', '#b24a3a'];
  for (let i = 0; i < 5; i++) {
    const fill = (v.jarColor && i === 2) ? '#2e6da4' : jarFills[i];
    p.jar(96 + i * 56, 286, 1.0, fill);
  }
  // side window with pretzel sign and a cracked pane
  p.windowPane(412, 150, 84, 96, true, '#8a5a33');
  if (v.paneCrack) {
    p.line(430, 160, 452, 196, 'rgba(60,50,40,0.8)', 2);
    p.line(452, 196, 446, 220, 'rgba(60,50,40,0.8)', 2);
  }
  if (!v.pretzelGone) {
    p.circle(454, 128, 11, '#d98e4a');
    p.circle(454, 128, 5, '#f7e8cf');
    p.line(454, 117, 454, 104, '#8a5a33', 3);
  }
  // cake stand in the window
  p.rect(268, 268, 44, 5, '#8a5a33');
  p.line(290, 273, 290, 286, '#8a5a33', 4);
  p.roundRect(262, 246, 56, 22, 6, '#f2a7c3');
  p.rect(262, 246, 56, 7, '#fff2f6');
  const cherries = v.cherryMissing ? 2 : 3;
  for (let i = 0; i < cherries; i++) p.circle(276 + i * 14, 242, 4.5, '#c62e3a');
  // cat on the sill
  p.rect(400, 252, 108, 8, '#8a5a33');
  p.cat(440, 244, 1.15, v.catGrey ? '#9aa3ad' : '#e88b3a');
  // flower pots flanking the door
  for (const x of [64, 486]) {
    p.poly([[x - 12, 316], [x + 12, 316], [x + 8, 336], [x - 8, 336]], '#b24a3a');
    p.flower(x - 6, 302, 0.9, '#e2543e');
    p.flower(x + 6, 298, 0.9, '#f2a7c3');
  }
}

function libraryNook(p, v) {
  p.skyGradient('#3a2e4a', '#4a3a5e', '#5e4a6e');
  p.rect(0, 330, 560, 90, '#6b4a2f');
  for (let x = 0; x < 560; x += 56) p.line(x, 330, x + 28, 420, 'rgba(40,26,14,0.35)', 2);
  // tall window with moon
  p.rect(452, 40, 84, 150, '#1e2a4a');
  p.c.strokeStyle = '#8a5a33'; p.c.lineWidth = 5; p.c.strokeRect(452, 40, 84, 150);
  p.line(494, 40, 494, 190, '#8a5a33', 4);
  p.moon(478, 76, 15);
  p.stars(16, 180);
  if (v.extraStar) {
    p.circle(522, 92, 3, '#fff6d8');
    p.line(514, 92, 530, 92, '#fff6d8', 1.6);
    p.line(522, 84, 522, 100, '#fff6d8', 1.6);
  }
  // wall clock
  p.clockFace(280, 66, 26, v.clockTime ? 2.4 : 1.2, v.clockTime ? 5.1 : 0.4);
  // three shelves of books
  const palette = ['#b24a3a', '#2e6da4', '#3f9e57', '#e0a33e', '#7a4f8f', '#c65b3f', '#3a7d8f'];
  for (let row = 0; row < 3; row++) {
    const y = 108 + row * 72;
    p.rect(36, y + 48, 392, 7, '#5a3d26');
    let x = 44;
    let i = 0;
    while (x < 412) {
      const w = 13 + ((i * 7 + row * 3) % 9);
      const h = 38 + ((i * 5 + row) % 10);
      if (!(v.bookGap && row === 2 && x > 380)) {
        let color = palette[(i + row * 2) % palette.length];
        if (v.bookColor && row === 1 && i === 9) color = '#f2d13d';
        if (v.bookLean && row === 0 && i === 5) {
          p.c.save();
          p.c.translate(x + w / 2, y + 48);
          p.c.rotate(0.32);
          p.bookSpine(-w / 2, -h, w, h, color);
          p.c.restore();
        } else {
          p.bookSpine(x, y + 48 - h, w, h, color);
        }
      }
      x += w + 3;
      i++;
    }
  }
  // ladder against the shelves
  p.line(238, 118, 252, 330, '#8a5a33', 6);
  p.line(272, 118, 286, 330, '#8a5a33', 6);
  for (let i = 0; i < 6; i++) {
    if (v.rungMissing && i === 3) continue;
    p.line(242 + i * 2.3, 146 + i * 32, 276 + i * 2.3, 146 + i * 32, '#8a5a33', 5);
  }
  // globe
  p.line(474, 262, 474, 300, '#5a3d26', 5);
  p.ellipse(474, 304, 22, 6, '#5a3d26');
  p.circle(474, 232, 28, v.globeLand ? '#3f9e57' : '#4a90c2');
  p.ellipse(464, 224, 12, 8, v.globeLand ? '#4a90c2' : '#3f9e57');
  p.ellipse(484, 242, 9, 6, v.globeLand ? '#4a90c2' : '#3f9e57');
  p.c.strokeStyle = '#c9a24d'; p.c.lineWidth = 3;
  p.c.beginPath(); p.c.arc(474, 232, 31, -0.6, 2.2); p.c.stroke();
  // reading lamp and armchair with cat
  p.line(96, 330, 96, 282, '#3c2f22', 5);
  p.poly([[78, 282], [114, 282], [104, 258], [88, 258]], v.lampShade ? '#3a7d8f' : '#e0a33e');
  p.circle(96, 286, 16, 'rgba(255,214,90,0.28)');
  p.roundRect(140, 296, 76, 44, 12, '#7a4f8f');
  p.roundRect(132, 282, 22, 44, 10, '#6a427c');
  p.roundRect(202, 282, 22, 44, 10, '#6a427c');
  if (!v.catGone) p.cat(178, 300, 1.0, '#4a4a55');
  // stack of books on the floor
  p.rect(300, 322, 52, 10, '#b24a3a');
  p.rect(306, 312, 44, 10, '#2e6da4');
  p.rect(312, 302, 36, 10, '#3f9e57');
  p.jar(392, 330, 0.9, '#e0a33e');
}

function festivalStreet(p, v) {
  p.skyGradient('#2e3a6e', '#4a4a8f', '#7a5a9e');
  p.stars(26, 120);
  p.moon(510, 52, 18);
  p.rect(0, 330, 560, 90, '#4a3a5e');
  p.cobbleRow(368, 20, 'rgba(200,180,230,0.22)');
  // buildings behind
  const walls = ['#5e4a7a', '#4a5e8f', '#6e4a6e', '#3f5e7a'];
  for (let i = 0; i < 4; i++) {
    const x = i * 142;
    p.rect(x, 120, 132, 214, walls[i]);
    for (let r = 0; r < 3; r++) {
      for (let cIdx = 0; cIdx < 3; cIdx++) {
        p.windowPane(x + 16 + cIdx * 40, 140 + r * 52, 18, 24, (r + cIdx + i) % 3 !== 0, '#2e2438');
      }
    }
  }
  // two rows of bunting
  const flagColors = ['#e2543e', '#ffd94d', '#3f9e57', '#4a90c2', '#f2a7c3'];
  p.bunting(6, 66, 280, 92, 34, v.flagColor ? ['#e2543e', '#ffd94d', '#7a4f8f', '#4a90c2', '#f2a7c3'] : flagColors, 12);
  p.bunting(280, 92, 554, 60, 34, flagColors, 12);
  // lantern strings
  for (let i = 0; i < 7; i++) {
    const x = 50 + i * 76;
    const y = 150 + (i % 2) * 14;
    const lit = !(v.lanternDark && i === 1);
    p.lamp(x, y, 1.0, lit);
  }
  p.lamp(452, 168, 1.15, true);
  if (v.lanternColor) p.circle(452, 168, 9, '#7ad3f7');
  // market stalls
  const stalls = [[30, '#c6452e', 'HONEY'], [200, '#3f9e57', 'CAKES'], [370, '#2e6da4', 'TOYS']];
  for (const [x, color, word] of stalls) {
    p.rect(x, 262, 130, 72, '#6b4a2f');
    for (let i = 0; i < 5; i++) {
      const stripe = (v.stallStripe && x === 200 && i === 2) ? '#ffd94d' : (i % 2 ? '#f4ead2' : color);
      p.poly([[x - 6 + i * 28, 262], [x + 22 + i * 28, 262], [x + 16 + i * 28, 238], [x + i * 28, 238]], stripe);
    }
    p.signBoard(x + 22, 282, 86, 26, word, '#54371d');
    for (let i = 0; i < 4; i++) p.circle(x + 24 + i * 28, 322, 8, flagColors[(i + x) % 5]);
  }
  // balloon bunch
  const balloons = [[508, 226, '#e2543e'], [526, 214, '#ffd94d'], [494, 212, '#4a90c2'], [518, 240, '#3f9e57'], [500, 242, '#f2a7c3']];
  for (const [x, y, color] of balloons) {
    if (v.balloonMissing && color === '#3f9e57') continue;
    p.ellipse(x, y, 12, 15, color);
    p.line(x, y + 15, 512, 292, 'rgba(240,240,255,0.6)', 1.4);
  }
  p.circle(512, 296, 5, '#f2d13d');
  // street performer with a drum
  p.circle(158, 300, 9, '#f2c9a0');
  p.poly([[146, 292], [170, 292], [158, 276]], v.hatColor ? '#3f9e57' : '#e2543e');
  p.rect(150, 308, 16, 26, '#4a90c2');
  p.ellipse(176, 318, 14, 10, '#f4ead2');
  p.line(164, 312, 172, 314, '#f2c9a0', 3);
  // confetti in the air
  for (let i = 0; i < 26; i++) {
    const x = p.range(10, 550);
    const y = p.range(180, 320);
    p.rect(x, y, 5, 3, flagColors[i % 5]);
  }
  if (v.bigStar) {
    p.circle(338, 298, 7, '#ffd94d');
    p.line(326, 298, 350, 298, '#ffd94d', 3);
    p.line(338, 286, 338, 310, '#ffd94d', 3);
  }
}

export const SCENES_PART_ONE = [
  {
    id: 'harbor', name: 'Harbor Morning', place: 'Postcard 1 · the quay at dawn', seconds: 150, seed: 1101,
    diffs: [
      { id: 'gullMissing', x: 430, y: 70, r: 30, name: 'One gull left the flock' },
      { id: 'windowDark', x: 190, y: 193, r: 28, name: 'A harbor window went dark' },
      { id: 'lampDark', x: 498, y: 101, r: 30, name: 'The lighthouse lamp is out' },
      { id: 'stripeBlue', x: 498, y: 180, r: 30, name: 'A lighthouse stripe turned blue' },
      { id: 'flagGreen', x: 128, y: 260, r: 28, name: 'The little boat flies a green flag' },
      { id: 'sailPink', x: 300, y: 282, r: 32, name: 'The middle sail turned pink' },
      { id: 'crateMissing', x: 69, y: 318, r: 28, name: 'A crate vanished from the stack' },
      { id: 'postGullGone', x: 350, y: 324, r: 28, name: 'The gull left its post' },
      { id: 'buoySwap', x: 472, y: 330, r: 28, name: 'The buoy swapped its colours' },
    ],
    paint: harborMorning,
  },
  {
    id: 'bakery', name: 'Bakery Window', place: 'Postcard 2 · first loaves out', seconds: 145, seed: 2202,
    diffs: [
      { id: 'yearDigit', x: 340, y: 64, r: 34, name: 'The bakery grew a year younger' },
      { id: 'awningStripe', x: 262, y: 118, r: 30, name: 'An awning stripe turned green' },
      { id: 'loafMissing', x: 184, y: 216, r: 28, name: 'A loaf is missing from the shelf' },
      { id: 'jarColor', x: 208, y: 280, r: 28, name: 'A jam jar changed flavour' },
      { id: 'cherryMissing', x: 290, y: 242, r: 28, name: 'A cherry rolled off the cake' },
      { id: 'paneCrack', x: 454, y: 188, r: 32, name: 'The side pane cracked' },
      { id: 'pretzelGone', x: 454, y: 128, r: 28, name: 'The pretzel sign fell down' },
      { id: 'catGrey', x: 440, y: 240, r: 32, name: 'The sill cat turned grey' },
    ],
    paint: bakeryWindow,
  },
  {
    id: 'library', name: 'Library Nook', place: 'Postcard 3 · quiet stacks', seconds: 140, seed: 3303,
    diffs: [
      { id: 'clockTime', x: 280, y: 66, r: 30, name: 'The wall clock tells another time' },
      { id: 'bookLean', x: 148, y: 132, r: 28, name: 'A book leans on its neighbour' },
      { id: 'bookColor', x: 232, y: 204, r: 28, name: 'One spine turned yellow' },
      { id: 'bookGap', x: 398, y: 276, r: 28, name: 'A gap opened in the bottom shelf' },
      { id: 'rungMissing', x: 260, y: 242, r: 28, name: 'The ladder lost a rung' },
      { id: 'globeLand', x: 474, y: 232, r: 32, name: 'The globe swapped land and sea' },
      { id: 'lampShade', x: 96, y: 270, r: 28, name: 'The lamp shade turned teal' },
      { id: 'catGone', x: 178, y: 298, r: 32, name: 'The reading cat slipped away' },
      { id: 'extraStar', x: 522, y: 92, r: 28, name: 'A new star joined the window' },
    ],
    paint: libraryNook,
  },
  {
    id: 'festival', name: 'Festival Street', place: 'Postcard 4 · lantern night', seconds: 135, seed: 4404,
    diffs: [
      { id: 'flagColor', x: 177, y: 108, r: 32, name: 'A bunting flag turned purple' },
      { id: 'lanternDark', x: 126, y: 164, r: 28, name: 'A street lantern went out' },
      { id: 'lanternColor', x: 452, y: 168, r: 28, name: 'One lantern burns blue' },
      { id: 'stallStripe', x: 272, y: 250, r: 30, name: 'A cake-stall stripe turned gold' },
      { id: 'balloonMissing', x: 518, y: 240, r: 28, name: 'A green balloon escaped' },
      { id: 'hatColor', x: 158, y: 284, r: 28, name: "The drummer's hat turned green" },
      { id: 'bigStar', x: 338, y: 298, r: 28, name: 'A gold star joined the confetti' },
    ],
    paint: festivalStreet,
  },
];

function observatoryHill(p, v) {
  p.skyGradient('#141c3a', '#24305e', '#3a4a7a');
  p.stars(70, 200);
  // a small constellation, one star may wander off
  const cons = [[120, 70], [148, 92], [176, 76], [204, 98], [150, 80]];
  for (const [x, y] of cons) {
    if (v.starMissing && x === 150) continue;
    p.circle(x, y, 3, '#fff6d8');
  }
  p.line(120, 70, 148, 92, 'rgba(255,246,216,0.5)', 1.4);
  p.line(148, 92, 176, 76, 'rgba(255,246,216,0.5)', 1.4);
  p.line(176, 76, 204, 98, 'rgba(255,246,216,0.5)', 1.4);
  // comet
  p.circle(92, 140, 4, '#cfe8ff');
  const tail = v.cometTail ? 66 : 34;
  p.line(92, 140, 92 - tail, 140 - tail * 0.45, 'rgba(160,210,255,0.8)', 3);
  p.line(92, 140, 92 - tail * 0.8, 140 - tail * 0.2, 'rgba(160,210,255,0.5)', 2);
  // moon, sometimes half-shadowed
  p.moon(470, 70, 24);
  if (v.moonShadow) p.circle(482, 62, 20, '#1c2748');
  // hill
  p.ellipse(280, 470, 380, 130, '#2e4a3a');
  p.ellipse(120, 450, 200, 90, '#35543f');
  // observatory building and dome
  p.rect(190, 250, 180, 110, '#8a7a5f');
  p.rect(190, 250, 180, 12, '#6b5a44');
  p.c.fillStyle = '#c9b896';
  p.c.beginPath();
  p.c.arc(280, 252, 78, Math.PI, 0);
  p.c.fill();
  const slitW = v.domeSlit ? 30 : 14;
  p.rect(280 - slitW / 2, 176, slitW, 76, '#141c3a');
  // telescope poking from the slit
  p.c.save();
  p.c.translate(280, 196);
  p.c.rotate(v.scopeAngle ? -0.9 : -0.55);
  p.rect(-6, -52, 12, 56, '#c9a24d');
  p.rect(-9, -58, 18, 10, '#8f3324');
  p.c.restore();
  // windows and door
  p.windowPane(212, 282, 20, 26, true);
  p.windowPane(328, 282, 20, 26, !v.windowDark);
  p.windowPane(270, 282, 20, 26, true);
  p.rect(272, 316, 18, 44, '#4a3826');
  // path lamps down the hill
  const lampPts = [[240, 372], [196, 390], [150, 402], [110, 350]];
  for (const [x, y] of lampPts) {
    const lit = !(v.pathLampDark && x === 110);
    p.lamp(x, y - 16, 0.8, lit);
    p.line(x, y - 8, x, y + 12, '#3c2f22', 3);
  }
  // owl on a branch
  p.line(420, 320, 520, 306, '#4a3826', 6);
  p.line(470, 313, 486, 292, '#4a3826', 4);
  if (!v.owlGone) {
    p.ellipse(462, 292, 13, 16, '#a9713f');
    p.circle(457, 286, 4.5, '#fff6d8');
    p.circle(467, 286, 4.5, '#fff6d8');
    p.circle(457, 286, 2, '#26221e');
    p.circle(467, 286, 2, '#26221e');
    p.poly([[459, 292], [465, 292], [462, 296]], '#e0a33e');
  }
  p.grassTufts(384, 22, '#3f7d4a');
  p.flower(96, 380, 0.8, '#f2a7c3');
  p.flower(500, 388, 0.8, '#ffd94d');
}

function gardenParty(p, v) {
  p.skyGradient('#bfe8ff', '#d8f2ff', '#eafbe8');
  p.sun(500, 56, 24);
  p.cloud(120, 52, 1.0);
  p.cloud(300, 76, 0.8);
  p.rect(0, 300, 560, 120, '#7ec96f');
  p.rect(0, 300, 560, 12, '#97da87');
  // picket fence
  for (let x = 8; x < 552; x += 24) {
    if (v.picketMissing && x === 440) continue;
    p.poly([[x, 262], [x + 10, 262], [x + 5, 250]], '#f4ead2');
    p.rect(x, 262, 10, 44, '#f4ead2');
  }
  p.rect(0, 276, 560, 6, '#e3d3ae');
  p.rect(0, 294, 560, 6, '#e3d3ae');
  // apple tree
  p.tree(484, 268, 1.5);
  if (!v.appleMissing) p.circle(468, 210, 5, '#e2543e');
  // bunting between two poles
  p.line(60, 300, 60, 120, '#8a5a33', 5);
  p.line(420, 300, 420, 120, '#8a5a33', 5);
  const cols = v.buntingColor
    ? ['#e2543e', '#ffd94d', '#4a90c2', '#f2a7c3', '#4a90c2']
    : ['#e2543e', '#ffd94d', '#3f9e57', '#f2a7c3', '#4a90c2'];
  p.bunting(60, 122, 420, 122, 40, cols, 14);
  // tea table
  p.ellipse(240, 306, 74, 12, '#f7f0dc');
  p.line(196, 310, 188, 344, '#8a5a33', 5);
  p.line(284, 310, 292, 344, '#8a5a33', 5);
  // teapot
  p.ellipse(206, 288, 18, 12, v.teapotColor ? '#4a90c2' : '#c6452e');
  p.poly([[222, 284], [236, 278], [224, 292]], v.teapotColor ? '#4a90c2' : '#c6452e');
  p.circle(206, 276, 4, '#8a5a33');
  // cups
  const cups = v.cupMissing ? 2 : 3;
  for (let i = 0; i < cups; i++) {
    p.roundRect(238 + i * 26, 292, 16, 10, 3, '#ffffff');
    p.line(246 + i * 26, 288, 246 + i * 26, 282, 'rgba(120,120,120,0.6)', 2);
  }
  // cake stand
  p.roundRect(150, 282, 34, 14, 5, '#f2a7c3');
  p.circle(167, 278, 4, '#c62e3a');
  // butterflies
  const bf = [[120, 150, '#f2a7c3'], [360, 140, '#4a90c2'], [90, 210, '#ffd94d'], [300, 190, '#e2543e']];
  for (const [x, y, color] of bf) {
    if (v.butterflyGone && x === 90) continue;
    const c = (v.butterflyColor && x === 360) ? '#e2543e' : color;
    p.ellipse(x - 7, y, 7, 5, c);
    p.ellipse(x + 7, y, 7, 5, c);
    p.line(x, y - 5, x, y + 6, '#33261a', 2);
  }
  // flower beds
  const petals = ['#e2543e', '#f2a7c3', '#ffd94d', '#b48ce8', '#ffffff'];
  for (let i = 0; i < 16; i++) {
    const x = 26 + i * 34;
    const y = 356 + (i % 3) * 14;
    if (v.flowerMissing && i === 8) continue;
    const petal = (v.flowerColor && i === 3) ? '#4a90c2' : petals[i % 5];
    p.flower(x, y, 0.95, petal);
  }
  p.grassTufts(330, 26);
  // picnic blanket corner
  p.poly([[400, 372], [520, 372], [540, 404], [420, 404]], '#e2543e');
  p.poly([[430, 372], [450, 372], [458, 404], [442, 404]], '#f4ead2');
  p.poly([[480, 372], [500, 372], [512, 404], [496, 404]], '#f4ead2');
  p.jar(470, 388, 0.9, '#c6452e');
}

function nightTrain(p, v) {
  p.skyGradient('#101736', '#1c2a52', '#2c3a68');
  p.stars(60, 150);
  p.moon(70, 54, 20);
  if (v.shootingStar) {
    p.circle(430, 66, 3.5, '#fff6d8');
    p.line(430, 66, 392, 88, 'rgba(255,246,216,0.85)', 3);
    p.line(430, 66, 404, 84, 'rgba(255,246,216,0.45)', 2);
  }
  // station sign
  p.line(200, 140, 200, 108, '#3c2f22', 5);
  p.line(360, 140, 360, 108, '#3c2f22', 5);
  p.signBoard(190, 66, 180, 42, v.signLetter ? 'NORTHFIELO' : 'NORTHFIELD', '#22335e', '#ffe9b0');
  // platform
  p.rect(0, 330, 560, 90, '#3a3f52');
  p.rect(0, 330, 560, 8, '#f2d13d');
  // track
  p.rect(0, 306, 560, 10, '#22263a');
  for (let x = 4; x < 560; x += 26) p.rect(x, 308, 14, 6, '#4a4238');
  // locomotive
  p.roundRect(30, 226, 110, 62, 10, '#37415e');
  p.rect(44, 196, 44, 34, '#2c3550');
  p.windowPane(54, 202, 20, 20, true, '#1c2238');
  p.rect(104, 206, 16, 22, '#2c3550');
  p.circle(112, 200, 8, '#ffd94d');
  const puffs = v.smokePuffs ? 4 : 2;
  for (let i = 0; i < puffs; i++) {
    p.circle(112 + i * 16, 182 - i * 12, 9 + i * 3, 'rgba(220,228,245,0.75)');
  }
  p.circle(56, 292, 13, '#161c2e');
  p.circle(92, 292, 13, '#161c2e');
  p.circle(122, 292, 10, '#161c2e');
  // two carriages with window rows
  for (const baseX of [152, 330]) {
    p.roundRect(baseX, 216, 168, 72, 8, '#4a5a86');
    p.rect(baseX, 216, 168, 10, '#37415e');
    for (let i = 0; i < 5; i++) {
      const x = baseX + 12 + i * 32;
      const dark = v.windowDark && baseX === 152 && i === 1;
      p.windowPane(x, 234, 22, 26, !dark, '#1c2238');
      if (v.passenger && baseX === 330 && i === 2) {
        p.circle(x + 11, 246, 6, '#2c2438');
        p.ellipse(x + 11, 258, 8, 5, '#2c2438');
      }
    }
    p.circle(baseX + 30, 292, 12, '#161c2e');
    p.circle(baseX + 138, 292, 12, '#161c2e');
  }
  // signal
  p.line(486, 330, 486, 236, '#3c2f22', 6);
  p.roundRect(474, 200, 24, 44, 6, '#161c2e');
  p.circle(486, 212, 6, v.signalRed ? '#e2543e' : '#5e3a34');
  p.circle(486, 232, 6, v.signalRed ? '#3a5e44' : '#3f9e57');
  // platform clock
  p.line(520, 330, 520, 282, '#3c2f22', 5);
  p.clockFace(520, 262, 17, v.clockTime ? 3.6 : 1.9, v.clockTime ? 0.8 : 4.4);
  // luggage stack and bench cat
  p.roundRect(118, 356, 44, 26, 5, v.suitcaseColor ? '#3f9e57' : '#b24a3a');
  p.roundRect(126, 334, 32, 22, 5, '#e0a33e');
  p.line(140, 356, 140, 382, '#7a4f2a', 4);
  p.rect(232, 358, 84, 8, '#6b4a2f');
  p.rect(240, 366, 8, 18, '#4a3826');
  p.rect(300, 366, 8, 18, '#4a3826');
  if (!v.catGone) p.cat(272, 350, 0.95, '#e8e2d2');
  p.lamp(52, 356, 1.0, true);
  p.line(52, 362, 52, 392, '#3c2f22', 4);
}

function aquariumHall(p, v) {
  p.skyGradient('#0e3a52', '#14506e', '#1c6a8a');
  // light rays from the surface
  for (let i = 0; i < 5; i++) {
    p.poly([[60 + i * 110, 0], [96 + i * 110, 0], [130 + i * 110, 300], [90 + i * 110, 300]], 'rgba(190,235,255,0.07)');
  }
  p.rect(0, 356, 560, 64, '#d8c49a');
  p.cobbleRow(384, 16, 'rgba(150,120,80,0.4)');
  // seaweed
  for (const x of [36, 70, 510]) {
    const h = (v.seaweedTall && x === 36) ? 130 : 86;
    p.c.strokeStyle = '#2e8f5e';
    p.c.lineWidth = 7;
    p.c.beginPath();
    p.c.moveTo(x, 360);
    p.c.quadraticCurveTo(x - 14, 360 - h * 0.5, x + 6, 360 - h);
    p.c.stroke();
    p.c.beginPath();
    p.c.moveTo(x + 12, 360);
    p.c.quadraticCurveTo(x + 24, 360 - h * 0.4, x + 10, 360 - h * 0.7);
    p.c.stroke();
  }
  // coral
  p.c.strokeStyle = v.coralColor ? '#b48ce8' : '#f27d6a';
  p.c.lineWidth = 8;
  p.c.beginPath(); p.c.moveTo(104, 362); p.c.lineTo(104, 326); p.c.stroke();
  p.c.beginPath(); p.c.moveTo(104, 340); p.c.lineTo(84, 318); p.c.stroke();
  p.c.beginPath(); p.c.moveTo(104, 334); p.c.lineTo(126, 314); p.c.stroke();
  p.circle(84, 316, 6, v.coralColor ? '#b48ce8' : '#f27d6a');
  p.circle(126, 312, 6, v.coralColor ? '#b48ce8' : '#f27d6a');
  p.circle(104, 322, 6, v.coralColor ? '#b48ce8' : '#f27d6a');
  // fish schools
  const schoolA = [[120, 160], [152, 176], [184, 158], [216, 178], [248, 162]];
  for (const [x, y] of schoolA) {
    p.fish(x, y, 1.0, (v.fishColor && x === 152) ? '#b48ce8' : '#f2a33d');
  }
  const schoolB = [[300, 120], [336, 136], [372, 118], [408, 138], [444, 122]];
  for (const [x, y] of schoolB) {
    if (v.fishMissing && x === 372) continue;
    p.fish(x, y, 0.85, '#5ec8e8', true);
  }
  p.fish(180, 250, 1.3, '#e2543e');
  p.fish(470, 210, 1.1, '#ffd94d', true);
  // jellyfish
  if (!v.jellyGone) {
    p.c.fillStyle = 'rgba(242,167,195,0.85)';
    p.c.beginPath();
    p.c.arc(500, 128, 16, Math.PI, 0);
    p.c.fill();
    for (let i = 0; i < 4; i++) {
      p.c.strokeStyle = 'rgba(242,167,195,0.8)';
      p.c.lineWidth = 2.4;
      p.c.beginPath();
      p.c.moveTo(490 + i * 7, 130);
      p.c.quadraticCurveTo(486 + i * 7, 146, 492 + i * 7, 160);
      p.c.stroke();
    }
  }
  // bubble columns
  const cols = v.bubblesGone ? [420] : [250, 420];
  for (const x of cols) {
    for (let i = 0; i < 5; i++) {
      p.c.strokeStyle = 'rgba(220,245,255,0.85)';
      p.c.lineWidth = 1.8;
      p.c.beginPath();
      p.c.arc(x + (i % 2) * 8, 300 - i * 26, 4 + (i % 3), 0, Math.PI * 2);
      p.c.stroke();
    }
  }
  // turtle
  if (!v.turtleGone) {
    p.ellipse(430, 300, 26, 16, '#3f9e57');
    p.ellipse(430, 296, 18, 11, '#2e7d46');
    p.circle(458, 296, 8, '#7ec96f');
    p.ellipse(408, 312, 9, 5, '#7ec96f');
    p.ellipse(452, 312, 9, 5, '#7ec96f');
    p.circle(460, 294, 1.8, '#10222e');
  }
  // treasure chest
  p.roundRect(330, 344, 58, 26, 5, '#8a5a33');
  if (v.chestOpen) {
    p.roundRect(330, 326, 58, 16, 6, '#a9713f');
    p.circle(346, 340, 5, '#ffd94d');
    p.circle(360, 338, 5, '#ffd94d');
    p.circle(374, 340, 5, '#ffd94d');
  } else {
    p.roundRect(330, 334, 58, 14, 6, '#a9713f');
  }
  p.rect(354, 342, 10, 12, '#c9a24d');
  // starfish
  const star = (x, y, color) => {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      p.line(x, y, x + Math.cos(a) * 13, y + Math.sin(a) * 13, color, 6);
    }
    p.circle(x, y, 5, color);
  };
  star(486, 378, v.starColor ? '#4a90c2' : '#f2994a');
  star(160, 390, '#e2543e');
  star(60, 402, '#f2a7c3');
}

export const SCENES_PART_TWO = [
  {
    id: 'observatory', name: 'Observatory Hill', place: 'Postcard 5 · first stars out', seconds: 130, seed: 5505,
    diffs: [
      { id: 'starMissing', x: 150, y: 80, r: 26, name: 'A constellation lost a star' },
      { id: 'cometTail', x: 76, y: 128, r: 30, name: 'The comet grew a longer tail' },
      { id: 'moonShadow', x: 478, y: 66, r: 30, name: 'Shadow crept over the moon' },
      { id: 'domeSlit', x: 280, y: 200, r: 30, name: 'The dome slit opened wider' },
      { id: 'scopeAngle', x: 280, y: 160, r: 30, name: 'The telescope tilted skyward' },
      { id: 'windowDark', x: 338, y: 295, r: 26, name: 'An observatory window went dark' },
      { id: 'pathLampDark', x: 110, y: 334, r: 26, name: 'A path lamp went out' },
      { id: 'owlGone', x: 462, y: 292, r: 28, name: 'The owl left its branch' },
    ],
    paint: observatoryHill,
  },
  {
    id: 'garden', name: 'Garden Party', place: 'Postcard 6 · tea at four', seconds: 128, seed: 6606,
    diffs: [
      { id: 'buntingColor', x: 240, y: 132, r: 34, name: 'The bunting swapped a colour' },
      { id: 'picketMissing', x: 445, y: 278, r: 26, name: 'A fence picket is missing' },
      { id: 'appleMissing', x: 468, y: 210, r: 26, name: 'An apple dropped from the tree' },
      { id: 'teapotColor', x: 206, y: 288, r: 28, name: 'The teapot turned blue' },
      { id: 'cupMissing', x: 290, y: 297, r: 26, name: 'A teacup left the table' },
      { id: 'butterflyColor', x: 360, y: 140, r: 26, name: 'A butterfly changed its wings' },
      { id: 'butterflyGone', x: 90, y: 210, r: 26, name: 'A butterfly fluttered off' },
      { id: 'flowerColor', x: 128, y: 363, r: 26, name: 'A garden flower turned blue' },
      { id: 'flowerMissing', x: 298, y: 380, r: 26, name: 'A flower vanished from the bed' },
    ],
    paint: gardenParty,
  },
  {
    id: 'train', name: 'Night Train', place: 'Postcard 7 · the 9:40 to Northfield', seconds: 125, seed: 7707,
    diffs: [
      { id: 'signLetter', x: 280, y: 87, r: 36, name: 'The station name lost a letter' },
      { id: 'shootingStar', x: 418, y: 76, r: 28, name: 'A shooting star crossed the sky' },
      { id: 'smokePuffs', x: 130, y: 166, r: 30, name: 'The engine puffed extra smoke' },
      { id: 'windowDark', x: 207, y: 247, r: 26, name: 'A carriage window went dark' },
      { id: 'passenger', x: 417, y: 247, r: 26, name: 'A passenger appeared at the window' },
      { id: 'signalRed', x: 486, y: 222, r: 26, name: 'The signal turned red' },
      { id: 'clockTime', x: 520, y: 262, r: 26, name: 'The platform clock jumped ahead' },
      { id: 'suitcaseColor', x: 140, y: 369, r: 28, name: 'A suitcase turned green' },
      { id: 'catGone', x: 272, y: 350, r: 28, name: 'The bench cat wandered off' },
    ],
    paint: nightTrain,
  },
  {
    id: 'aquarium', name: 'Aquarium Hall', place: 'Postcard 8 · behind the glass', seconds: 122, seed: 8808,
    diffs: [
      { id: 'fishColor', x: 152, y: 176, r: 26, name: 'One fish turned purple' },
      { id: 'fishMissing', x: 372, y: 118, r: 26, name: 'A fish left the school' },
      { id: 'jellyGone', x: 500, y: 140, r: 28, name: 'The jellyfish drifted away' },
      { id: 'bubblesGone', x: 254, y: 250, r: 28, name: 'A bubble column stopped' },
      { id: 'coralColor', x: 104, y: 330, r: 28, name: 'The coral turned violet' },
      { id: 'seaweedTall', x: 42, y: 280, r: 28, name: 'The seaweed grew taller' },
      { id: 'turtleGone', x: 430, y: 300, r: 30, name: 'The turtle swam off' },
      { id: 'chestOpen', x: 359, y: 340, r: 28, name: 'The treasure chest opened' },
      { id: 'starColor', x: 486, y: 378, r: 26, name: 'A starfish turned blue' },
    ],
    paint: aquariumHall,
  },
];

function clockmakerShop(p, v) {
  p.skyGradient('#4a3421', '#5e422a', '#6e4f33');
  p.rect(0, 330, 560, 90, '#54371d');
  for (let x = 0; x < 560; x += 70) p.line(x, 330, x + 35, 420, 'rgba(30,18,8,0.4)', 2);
  p.signBoard(190, 26, 180, 38, v.signDigit ? 'TICK & TOCK · 1881' : 'TICK & TOCK · 1887', '#33241a');
  // a wall of clocks, two of them may disagree
  const clocks = [
    [90, 118, 1.1, 4.2], [190, 118, 2.8, 0.6], [290, 118, 5.4, 2.2], [390, 118, 0.4, 3.8], [490, 118, 3.4, 5.6],
    [140, 196, 4.6, 1.4], [340, 196, 1.8, 5.0], [440, 196, 5.9, 2.9],
  ];
  clocks.forEach(([x, y, ha, ma], i) => {
    let h = ha;
    let m = ma;
    if (v.clockOne && i === 1) { h = 0.3; m = 3.1; }
    if (v.clockTwo && i === 6) { h = 4.1; m = 0.9; }
    p.clockFace(x, y, 30, h, m);
  });
  // cuckoo clock, bird in or out
  p.roundRect(238, 168, 54, 64, 6, '#8a5a33');
  p.poly([[232, 170], [298, 170], [265, 144]], '#6b4a2f');
  p.clockFace(265, 202, 15, 2.2, 4.0);
  p.rect(254, 172, 22, 16, '#33241a');
  if (v.cuckooOut) {
    p.circle(265, 180, 6, '#e2543e');
    p.poly([[270, 180], [278, 182], [270, 184]], '#e0a33e');
  }
  // shelf of hourglasses
  p.rect(36, 262, 150, 7, '#33241a');
  for (let i = 0; i < 4; i++) {
    const x = 56 + i * 36;
    p.rect(x - 8, 232, 16, 4, '#8a5a33');
    p.rect(x - 8, 258, 16, 4, '#8a5a33');
    p.poly([[x - 7, 236], [x + 7, 236], [x, 247]], 'rgba(230,242,248,0.85)');
    p.poly([[x - 7, 258], [x + 7, 258], [x, 247]], 'rgba(230,242,248,0.85)');
    const sandTop = (v.hourglassSand && i === 1) ? 0 : 5;
    if (sandTop) p.poly([[x - 5, 238], [x + 5, 238], [x, 246]], '#e8c96a');
    p.poly([[x - 5, 258], [x + 5, 258], [x, 252 - (v.hourglassSand && i === 1 ? 2 : 0)]], '#e8c96a');
  }
  // gears on the wall
  const gear = (x, y, r, color, teeth) => {
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      p.rect(x + Math.cos(a) * r - 4, y + Math.sin(a) * r - 4, 8, 8, color);
    }
    p.circle(x, y, r, color);
    p.circle(x, y, r * 0.35, '#4a3421');
  };
  gear(280, 282, 26, v.gearColor ? '#c9a24d' : '#9aa3ad', 8);
  gear(322, 262, 17, '#9aa3ad', 7);
  gear(240, 262, 15, '#c9a24d', 7);
  // pendulum clock
  p.roundRect(452, 240, 44, 96, 6, '#6b4a2f');
  p.clockFace(474, 262, 14, 1.4, 3.3);
  const swing = v.pendulumSwing ? 12 : -12;
  p.line(474, 282, 474 + swing, 318, '#c9a24d', 3);
  p.circle(474 + swing, 322, 7, '#c9a24d');
  // workbench with tools
  p.rect(60, 318, 300, 12, '#8a5a33');
  p.rect(76, 330, 10, 40, '#54371d');
  p.rect(334, 330, 10, 40, '#54371d');
  p.rect(96, 306, 30, 12, '#b24a3a');
  p.rect(140, 310, 22, 8, '#2e6da4');
  p.line(200, 318, 226, 300, '#9aa3ad', 4);
  if (!v.magnifierGone) {
    p.c.strokeStyle = '#c9a24d';
    p.c.lineWidth = 4;
    p.c.beginPath();
    p.c.arc(268, 302, 12, 0, Math.PI * 2);
    p.c.stroke();
    p.line(277, 311, 288, 320, '#8a5a33', 5);
  }
  p.jar(316, 316, 0.8, '#c9a24d');
  // shop cat
  p.cat(500, 356, 1.05, v.catColor ? '#e8e2d2' : '#4a4a55');
  p.lamp(110, 150, 0.9, true);
}

function snowVillage(p, v) {
  p.skyGradient('#24365e', '#3a528a', '#5e7ab0');
  p.stars(46, 130);
  p.moon(486, 62, 20);
  if (v.extraStar) {
    p.circle(430, 96, 3, '#fff6d8');
    p.line(421, 96, 439, 96, '#fff6d8', 1.6);
    p.line(430, 87, 430, 105, '#fff6d8', 1.6);
  }
  // distant pines
  for (let i = 0; i < 7; i++) {
    p.pineTree(30 + i * 82, 268, 1.3, '#1f3d5e');
  }
  p.rect(0, 268, 560, 152, '#eef3fa');
  p.ellipse(140, 300, 180, 30, '#f7fafd');
  p.ellipse(440, 316, 200, 34, '#f7fafd');
  // houses with snowy roofs
  const houses = [[36, '#c65b3f'], [180, '#4a7d9e'], [324, '#b24a3a']];
  for (const [x, wall] of houses) {
    p.rect(x, 196, 104, 78, wall);
    p.poly([[x - 8, 196], [x + 112, 196], [x + 52, 158]], '#5a4632');
    if (!(v.roofSnow && x === 180)) {
      p.poly([[x - 8, 196], [x + 112, 196], [x + 52, 162]], '#f7fafd');
      p.rect(x - 8, 192, 120, 8, '#f7fafd');
    }
    p.rect(x + 70, 164, 14, 26, '#7a6a55');
    const puffs = (v.smokePuffs && x === 180) ? 4 : 2;
    for (let i = 0; i < puffs; i++) {
      p.circle(x + 77 + i * 9, 156 - i * 11, 6 + i * 2, 'rgba(240,246,255,0.8)');
    }
    for (let i = 0; i < 3; i++) {
      const lit = !(v.windowDark && x === 36 && i === 1);
      p.windowPane(x + 12 + i * 32, 216, 18, 22, lit, '#3a2e22');
    }
    p.rect(x + 44, 240, 18, 34, '#3a2e22');
  }
  // decorated pine
  p.pineTree(490, 300, 1.7);
  p.circle(490, 226, 5, '#ffd94d');
  p.circle(478, 252, 4, '#e2543e');
  p.circle(502, 258, 4, '#4a90c2');
  p.circle(486, 274, 4, '#ffd94d');
  // snowman
  p.circle(424, 338, 24, '#ffffff');
  p.circle(424, 306, 16, '#ffffff');
  p.circle(419, 302, 2.2, '#26221e');
  p.circle(429, 302, 2.2, '#26221e');
  p.poly([[424, 307], [442, 310], [424, 311]], '#e88b3a');
  p.rect(408, 318, 32, 8, v.scarfColor ? '#3f9e57' : '#e2543e');
  p.line(408, 322, 392, 306, '#5a3d26', 4);
  p.line(440, 322, 456, 308, '#5a3d26', 4);
  p.circle(424, 334, 2.6, '#26221e');
  p.circle(424, 344, 2.6, '#26221e');
  // lamp posts
  for (const x of [140, 500]) {
    const lit = !(v.lampDark && x === 500);
    p.line(x, 330, x, 268, '#2e2438', 5);
    p.lamp(x, 262, 1.0, lit);
  }
  // sled
  p.poly([[150, 368], [206, 368], [196, 356], [160, 356]], v.sledColor ? '#2e6da4' : '#e2543e');
  p.line(146, 374, 212, 374, '#8a5a33', 4);
  p.line(158, 368, 156, 374, '#8a5a33', 3);
  p.line(196, 368, 198, 374, '#8a5a33', 3);
  p.roundRect(166, 342, 26, 16, 4, '#3f9e57');
  // footprints across the snow
  for (let i = 0; i < 6; i++) {
    if (v.footprintMissing && i === 3) continue;
    const x = 250 + i * 26;
    const y = 384 + (i % 2) * 10;
    p.ellipse(x, y, 6, 3.4, 'rgba(120,140,170,0.55)');
    p.ellipse(x + 10, y + 5, 6, 3.4, 'rgba(120,140,170,0.55)');
  }
  // falling snow
  for (let i = 0; i < 40; i++) {
    p.circle(p.range(4, 556), p.range(4, 400), p.range(1, 2.6), 'rgba(255,255,255,0.85)');
  }
}

function bazaar(p, v) {
  p.skyGradient('#f7d9a8', '#f2c184', '#e8a868');
  p.sun(70, 58, 22);
  p.rect(0, 330, 560, 90, '#c98d54');
  p.cobbleRow(372, 18, 'rgba(90,64,36,0.3)');
  // arched arcade with patterned tiles
  p.rect(0, 96, 560, 240, '#e8d3ae');
  for (let i = 0; i < 4; i++) {
    const x = 20 + i * 138;
    p.c.fillStyle = '#d9b87e';
    p.c.beginPath();
    p.c.arc(x + 56, 150, 52, Math.PI, 0);
    p.c.fill();
    p.rect(x + 4, 150, 104, 186, '#d9b87e');
    for (let t = 0; t < 8; t++) {
      const a = Math.PI + (t / 7) * Math.PI;
      const tx = x + 56 + Math.cos(a) * 44;
      const ty = 150 + Math.sin(a) * 44;
      const tile = (v.tileColor && i === 1 && t === 4) ? '#e2543e' : '#2e7d8f';
      p.rect(tx - 5, ty - 5, 10, 10, tile);
    }
  }
  p.signBoard(196, 40, 168, 38, v.signPlural ? 'TEA & SPICES' : 'TEA & SPICE', '#7a3b2a');
  // hanging carpets
  const carpet = (x, y, w, h, base, accent, diamonds) => {
    p.rect(x, y, w, h, base);
    p.rect(x + 5, y + 5, w - 10, h - 10, accent);
    p.rect(x + 10, y + 10, w - 20, h - 20, base);
    for (let i = 0; i < diamonds; i++) {
      const dx = x + 18 + i * ((w - 36) / Math.max(1, diamonds - 1));
      p.poly([[dx, y + h / 2 - 10], [dx + 8, y + h / 2], [dx, y + h / 2 + 10], [dx - 8, y + h / 2]], accent);
    }
    for (let i = 0; i < 7; i++) p.line(x + 6 + i * (w - 12) / 6, y + h, x + 6 + i * (w - 12) / 6, y + h + 7, accent, 2);
  };
  carpet(44, 168, 96, 110, '#b23a2e', v.carpetStripe ? '#3f9e57' : '#e8c96a', 3);
  carpet(232, 160, 96, 118, '#2e5e8f', '#e8c96a', v.diamondCount ? 2 : 3);
  carpet(420, 168, 96, 110, '#7a4f8f', '#f2a7c3', 3);
  // hanging lamps
  for (const x of [180, 380, 500]) {
    const lit = !(v.lampDark && x === 380);
    p.lamp(x, 128, 1.05, lit);
  }
  // pots row
  const potColors = ['#c65b3f', '#2e7d8f', '#e0a33e', '#7a4f8f', '#b24a3a'];
  for (let i = 0; i < 5; i++) {
    if (v.potMissing && i === 0) continue;
    const x = 64 + i * 44;
    const color = (v.potColor && i === 3) ? '#3f9e57' : potColors[i];
    p.ellipse(x, 316, 15, 13, color);
    p.rect(x - 6, 298, 12, 8, color);
    p.line(x - 13, 312, x + 13, 312, 'rgba(255,240,200,0.6)', 2);
  }
  // jug with a handle that may switch sides
  const jugX = 168;
  p.ellipse(jugX, 314, 14, 16, '#2e7d8f');
  p.rect(jugX - 5, 292, 10, 9, '#2e7d8f');
  const side = v.jugHandle ? 1 : -1;
  p.c.strokeStyle = '#2e7d8f';
  p.c.lineWidth = 4;
  p.c.beginPath();
  p.c.arc(jugX + side * 14, 308, 8, side > 0 ? -1.2 : 2.2, side > 0 ? 1.2 : 4.1);
  p.c.stroke();
  // spice sacks
  const sacks = [[300, '#e2543e'], [336, '#e0a33e'], [372, '#7a4f8f'], [408, '#3f9e57']];
  for (const [x, color] of sacks) {
    const fill = (v.sackColor && x === 372) ? '#4a90c2' : color;
    p.poly([[x - 15, 332], [x + 15, 332], [x + 10, 306], [x - 10, 306]], '#a97e4f');
    p.ellipse(x, 306, 11, 5, fill);
  }
  // stacked bowls and the bazaar cat
  for (let i = 0; i < 3; i++) {
    p.ellipse(486, 330 - i * 9, 16 - i * 2, 6, ['#2e7d8f', '#e0a33e', '#b23a2e'][i]);
  }
  if (!v.catGone) p.cat(512, 356, 1.0, '#e88b3a');
  p.jar(40, 384, 1.0, '#b23a2e');
  p.jar(520, 392, 0.9, '#2e7d8f');
}

function lighthouseCove(p, v) {
  p.skyGradient('#2c3a68', '#6e5a8f', '#e88b6a');
  p.stars(30, 110);
  if (!v.starMissing) {
    p.circle(84, 66, 3, '#fff6d8');
    p.line(75, 66, 93, 66, '#fff6d8', 1.6);
    p.line(84, 57, 84, 75, '#fff6d8', 1.6);
  }
  p.sun(280, 196, 30, '#ffb35c', 'rgba(255,160,90,0.4)');
  // sea
  p.rect(0, 210, 560, 210, '#2e5e7a');
  for (let i = 0; i < 5; i++) p.waveRow(240 + i * 30, 'rgba(255,200,150,0.35)', 4, 58 + i * 8);
  // moon path on the water
  for (let i = 0; i < 6; i++) {
    const y = 238 + i * 22;
    if (v.reflectionBroken && i === 3) continue;
    p.ellipse(472 + (i % 2) * 8, y, 20 - i * 1.6, 3, 'rgba(255,220,150,0.5)');
  }
  p.moon(486, 66, 18);
  // rocky point with the lighthouse
  p.poly([[0, 420], [0, 300], [70, 268], [150, 288], [196, 330], [210, 420]], '#4a4458');
  p.poly([[0, 420], [0, 340], [60, 322], [120, 344], [150, 420]], '#3a3648');
  p.poly([[84, 272], [96, 150], [116, 150], [128, 272]], '#f4ead2');
  p.rect(92, 176, 28, 15, '#c6452e');
  p.rect(89, 206, 34, 15, v.stripeColor ? '#2e6da4' : '#c6452e');
  p.rect(86, 236, 40, 15, '#c6452e');
  p.rect(97, 134, 18, 16, '#3c2f22');
  p.circle(106, 142, 5.5, '#ffd94d');
  p.poly([[95, 134], [117, 134], [106, 122]], '#8f3324');
  // the beam, sweeping one way or the other
  const beamEndY = v.beamAngle ? 96 : 150;
  p.poly([[112, 142], [330, beamEndY - 16], [330, beamEndY + 22]], 'rgba(255,230,150,0.28)');
  // keeper's cottage
  p.rect(386, 252, 92, 58, '#e8dcc2');
  p.poly([[378, 252], [486, 252], [432, 220]], '#8f3324');
  p.windowPane(400, 266, 16, 20, !v.cottageWindow);
  p.windowPane(448, 266, 16, 20, true);
  p.rect(424, 276, 16, 34, '#4a3826');
  if (!v.keeperGone) {
    p.circle(432, 288, 5, '#2c2438');
    p.ellipse(432, 300, 6, 9, '#2c2438');
  }
  // boat riding the swell
  p.boat(348, 318, 1.2, '#8f3324');
  if (v.sailPatch) p.rect(356, 292, 12, 10, '#e2543e');
  // gulls heading home
  const gulls = [[380, 92], [414, 106], [448, 88], [520, 120]];
  for (const [x, y] of gulls) {
    if (v.gullMissing && x === 448) continue;
    p.bird(x, y, 1.12, '#2c2438');
  }
  // stepping stones to the cottage
  const stones = [[222, 384], [258, 374], [294, 384], [330, 372], [366, 380]];
  for (const [x, y] of stones) {
    if (v.stoneMissing && x === 294) continue;
    p.ellipse(x, y, 15, 6, '#6e6880');
  }
  // foam at the rocks
  p.waveRow(338, 'rgba(255,255,255,0.65)', 5, 40);
  if (!v.foamMissing) p.waveRow(364, 'rgba(255,255,255,0.5)', 5, 46);
  p.grassTufts(404, 10, '#4a5e4a');
}

export const SCENES_PART_THREE = [
  {
    id: 'clockshop', name: 'Clockmaker Shop', place: 'Postcard 9 · every clock disagrees', seconds: 120, seed: 9909,
    diffs: [
      { id: 'signDigit', x: 340, y: 45, r: 36, name: 'The shop grew six years younger' },
      { id: 'clockOne', x: 190, y: 118, r: 30, name: 'A wall clock changed its mind' },
      { id: 'clockTwo', x: 340, y: 196, r: 30, name: 'Another clock jumped ahead' },
      { id: 'cuckooOut', x: 265, y: 180, r: 26, name: 'The cuckoo popped out' },
      { id: 'hourglassSand', x: 92, y: 247, r: 26, name: 'An hourglass ran out of sand' },
      { id: 'gearColor', x: 280, y: 282, r: 28, name: 'The big gear turned brass' },
      { id: 'pendulumSwing', x: 474, y: 312, r: 26, name: 'The pendulum swung the other way' },
      { id: 'magnifierGone', x: 268, y: 302, r: 26, name: 'The magnifier left the bench' },
      { id: 'catColor', x: 500, y: 352, r: 28, name: 'The shop cat turned white' },
    ],
    paint: clockmakerShop,
  },
  {
    id: 'snow', name: 'Snow Village', place: 'Postcard 10 · first snow', seconds: 118, seed: 1010,
    diffs: [
      { id: 'extraStar', x: 430, y: 96, r: 26, name: 'A star appeared over the roofs' },
      { id: 'smokePuffs', x: 262, y: 134, r: 28, name: 'A chimney puffed extra smoke' },
      { id: 'roofSnow', x: 232, y: 178, r: 32, name: 'Snow slid off a roof' },
      { id: 'windowDark', x: 89, y: 227, r: 26, name: 'A cottage window went dark' },
      { id: 'lampDark', x: 500, y: 262, r: 26, name: 'A lamp post went out' },
      { id: 'scarfColor', x: 424, y: 322, r: 26, name: "The snowman's scarf turned green" },
      { id: 'sledColor', x: 178, y: 362, r: 28, name: 'The sled turned blue' },
      { id: 'footprintMissing', x: 334, y: 386, r: 26, name: 'A pair of footprints faded' },
    ],
    paint: snowVillage,
  },
  {
    id: 'bazaar', name: 'The Bazaar', place: 'Postcard 11 · spice and carpets', seconds: 115, seed: 1111,
    diffs: [
      { id: 'signPlural', x: 280, y: 59, r: 36, name: 'The sign gained a letter' },
      { id: 'tileColor', x: 216, y: 116, r: 26, name: 'An arch tile turned red' },
      { id: 'lampDark', x: 380, y: 128, r: 26, name: 'A bazaar lamp went out' },
      { id: 'carpetStripe', x: 92, y: 223, r: 30, name: 'A carpet stripe turned green' },
      { id: 'diamondCount', x: 280, y: 219, r: 30, name: 'A carpet lost a diamond' },
      { id: 'potMissing', x: 64, y: 312, r: 26, name: 'A pot left the row' },
      { id: 'potColor', x: 196, y: 312, r: 26, name: 'A pot turned green' },
      { id: 'jugHandle', x: 168, y: 308, r: 26, name: 'The jug handle switched sides' },
      { id: 'sackColor', x: 372, y: 314, r: 26, name: 'A spice sack changed colour' },
      { id: 'catGone', x: 512, y: 352, r: 28, name: 'The bazaar cat slipped away' },
    ],
    paint: bazaar,
  },
  {
    id: 'cove', name: 'Lighthouse Cove', place: 'Postcard 12 · dusk, the last card', seconds: 112, seed: 1212,
    diffs: [
      { id: 'starMissing', x: 84, y: 66, r: 26, name: 'The first star never came out' },
      { id: 'beamAngle', x: 220, y: 128, r: 34, name: 'The beam swept higher' },
      { id: 'stripeColor', x: 106, y: 213, r: 26, name: 'A lighthouse stripe turned blue' },
      { id: 'gullMissing', x: 448, y: 88, r: 26, name: 'A gull left the flight home' },
      { id: 'cottageWindow', x: 408, y: 276, r: 26, name: "A cottage window went dark" },
      { id: 'keeperGone', x: 432, y: 294, r: 26, name: 'The keeper stepped inside' },
      { id: 'sailPatch', x: 362, y: 297, r: 26, name: 'The sail gained a red patch' },
      { id: 'reflectionBroken', x: 476, y: 304, r: 28, name: 'The moon path broke on the water' },
      { id: 'stoneMissing', x: 294, y: 384, r: 26, name: 'A stepping stone sank' },
      { id: 'foamMissing', x: 200, y: 364, r: 30, name: 'A line of foam faded' },
    ],
    paint: lighthouseCove,
  },
];

export const SCENES = [...SCENES_PART_ONE, ...SCENES_PART_TWO, ...SCENES_PART_THREE];

export function paintScene(ctx, scene, variant) {
  const painter = new Painter(ctx, scene.seed);
  scene.paint(painter, variant || {});
}

export function allDifferencesOn(scene) {
  const variant = {};
  for (const diff of scene.diffs) variant[diff.id] = true;
  return variant;
}

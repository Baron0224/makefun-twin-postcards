// paint.js — drawing primitives and a seeded random source for Twin Postcards.
// Every scene painter receives a Painter built here: helpers for sky, rows of
// small repeated objects (windows, flags, books, fruit), and simple shapes.
// The seeded rng makes both panels of a scene identical except where a
// difference deliberately changes one element.

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return function rng() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class Painter {
  constructor(ctx, seed) {
    this.c = ctx;
    this.rng = makeRng(seed);
    this.W = 560;
    this.H = 420;
  }

  pick(list) {
    return list[Math.floor(this.rng() * list.length)];
  }

  range(a, b) {
    return a + this.rng() * (b - a);
  }

  rect(x, y, w, h, color) {
    this.c.fillStyle = color;
    this.c.fillRect(x, y, w, h);
  }

  roundRect(x, y, w, h, r, color) {
    const c = this.c;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    c.fill();
  }

  circle(x, y, r, color) {
    this.c.fillStyle = color;
    this.c.beginPath();
    this.c.arc(x, y, r, 0, Math.PI * 2);
    this.c.fill();
  }

  ellipse(x, y, rx, ry, color) {
    this.c.fillStyle = color;
    this.c.beginPath();
    this.c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    this.c.fill();
  }

  line(x1, y1, x2, y2, color, width = 2) {
    const c = this.c;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }

  poly(points, color) {
    const c = this.c;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    c.fill();
  }

  text(str, x, y, size, color, align = 'center', font = 'Georgia, serif') {
    const c = this.c;
    c.fillStyle = color;
    c.font = `bold ${size}px ${font}`;
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillText(str, x, y);
  }

  skyGradient(top, mid, bottom) {
    const g = this.c.createLinearGradient(0, 0, 0, this.H);
    g.addColorStop(0, top);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, bottom);
    this.c.fillStyle = g;
    this.c.fillRect(0, 0, this.W, this.H);
  }

  sun(x, y, r, color = '#ffd94d', glow = 'rgba(255,214,90,0.35)') {
    this.circle(x, y, r * 2.1, glow);
    this.circle(x, y, r, color);
  }

  moon(x, y, r) {
    this.circle(x, y, r, '#f4ecd2');
    this.circle(x + r * 0.42, y - r * 0.18, r * 0.82, 'rgba(0,0,0,0)');
    this.circle(x - r * 0.3, y + r * 0.25, r * 0.16, '#e3d7b4');
    this.circle(x + r * 0.2, y + r * 0.45, r * 0.11, '#e3d7b4');
  }

  cloud(x, y, scale, color = 'rgba(255,255,255,0.92)') {
    this.ellipse(x, y, 34 * scale, 13 * scale, color);
    this.ellipse(x - 22 * scale, y + 3 * scale, 22 * scale, 10 * scale, color);
    this.ellipse(x + 24 * scale, y + 3 * scale, 24 * scale, 11 * scale, color);
    this.ellipse(x + 2 * scale, y - 8 * scale, 20 * scale, 11 * scale, color);
  }

  stars(count, yMax, color = '#fff6d8') {
    for (let i = 0; i < count; i++) {
      const x = this.range(6, this.W - 6);
      const y = this.range(6, yMax);
      const r = this.range(0.8, 2.1);
      this.circle(x, y, r, color);
      if (this.rng() > 0.72) {
        this.line(x - r * 3, y, x + r * 3, y, color, 1);
        this.line(x, y - r * 3, x, y + r * 3, color, 1);
      }
    }
  }

  bird(x, y, scale, color = '#33415e') {
    const c = this.c;
    c.strokeStyle = color;
    c.lineWidth = 2 * scale;
    c.beginPath();
    c.moveTo(x - 9 * scale, y);
    c.quadraticCurveTo(x - 3 * scale, y - 6 * scale, x, y);
    c.quadraticCurveTo(x + 3 * scale, y - 6 * scale, x + 9 * scale, y);
    c.stroke();
  }

  windowPane(x, y, w, h, lit, frame = '#5a4632') {
    this.rect(x - 2, y - 2, w + 4, h + 4, frame);
    this.rect(x, y, w, h, lit ? '#ffd970' : '#2e4258');
    this.line(x + w / 2, y, x + w / 2, y + h, frame, 2);
    this.line(x, y + h / 2, x + w, y + h / 2, frame, 2);
    if (lit) this.rect(x + 2, y + 2, w / 3, h / 4, 'rgba(255,255,255,0.35)');
  }

  flag(x, y, w, h, color, flip = false) {
    const dir = flip ? -1 : 1;
    this.poly([[x, y], [x + dir * w, y + h / 2], [x, y + h]], color);
  }

  bunting(x1, y1, x2, y2, sag, colors, count) {
    const c = this.c;
    c.strokeStyle = 'rgba(40,32,24,0.75)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x1, y1);
    c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    c.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      this.poly([[x - 8, y], [x + 8, y], [x, y + 15]], colors[i % colors.length]);
    }
  }

  lamp(x, y, scale, lit = true) {
    this.line(x, y - 26 * scale, x, y - 8 * scale, '#3c2f22', 3 * scale);
    if (lit) this.circle(x, y, 17 * scale, 'rgba(255,196,86,0.30)');
    this.roundRect(x - 8 * scale, y - 10 * scale, 16 * scale, 20 * scale, 4 * scale, lit ? '#ffca5f' : '#8a7a5f');
    this.rect(x - 10 * scale, y - 13 * scale, 20 * scale, 4 * scale, '#3c2f22');
    this.rect(x - 10 * scale, y + 10 * scale, 20 * scale, 4 * scale, '#3c2f22');
  }

  flower(x, y, scale, petal, center = '#ffd94d') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      this.circle(x + Math.cos(a) * 6 * scale, y + Math.sin(a) * 6 * scale, 5 * scale, petal);
    }
    this.circle(x, y, 4 * scale, center);
    this.line(x, y + 6 * scale, x, y + 20 * scale, '#3f7d3a', 2 * scale);
  }

  tree(x, y, scale, leaf = '#3f8f4f', trunk = '#6b4a2f') {
    this.rect(x - 3 * scale, y - 26 * scale, 6 * scale, 26 * scale, trunk);
    this.circle(x, y - 42 * scale, 20 * scale, leaf);
    this.circle(x - 16 * scale, y - 30 * scale, 14 * scale, leaf);
    this.circle(x + 16 * scale, y - 30 * scale, 14 * scale, leaf);
    this.circle(x - 6 * scale, y - 48 * scale, 3 * scale, '#e2543e');
    this.circle(x + 9 * scale, y - 36 * scale, 3 * scale, '#e2543e');
    this.circle(x + 2 * scale, y - 28 * scale, 3 * scale, '#e2543e');
  }

  pineTree(x, y, scale, color = '#2e6b46') {
    this.rect(x - 3 * scale, y - 10 * scale, 6 * scale, 10 * scale, '#5a3d26');
    this.poly([[x - 16 * scale, y - 8 * scale], [x + 16 * scale, y - 8 * scale], [x, y - 34 * scale]], color);
    this.poly([[x - 12 * scale, y - 24 * scale], [x + 12 * scale, y - 24 * scale], [x, y - 46 * scale]], color);
    this.poly([[x - 8 * scale, y - 38 * scale], [x + 8 * scale, y - 38 * scale], [x, y - 56 * scale]], color);
  }

  house(x, y, w, h, wall, roof) {
    this.rect(x, y, w, h, wall);
    this.poly([[x - 6, y], [x + w + 6, y], [x + w / 2, y - h * 0.42]], roof);
    this.rect(x + w * 0.42, y + h * 0.45, w * 0.16, h * 0.55, '#5a4632');
  }

  boat(x, y, scale, hull, sail = '#f6efdd') {
    this.poly([[x - 26 * scale, y], [x + 26 * scale, y], [x + 17 * scale, y + 13 * scale], [x - 17 * scale, y + 13 * scale]], hull);
    this.line(x, y, x, y - 34 * scale, '#5a4632', 2.5 * scale);
    this.poly([[x + 2 * scale, y - 33 * scale], [x + 2 * scale, y - 3 * scale], [x + 20 * scale, y - 3 * scale]], sail);
    this.poly([[x - 2 * scale, y - 30 * scale], [x - 2 * scale, y - 3 * scale], [x - 15 * scale, y - 3 * scale]], sail);
  }

  cat(x, y, scale, color = '#e88b3a') {
    this.ellipse(x, y, 16 * scale, 10 * scale, color);
    this.circle(x + 14 * scale, y - 8 * scale, 8 * scale, color);
    this.poly([[x + 8 * scale, y - 14 * scale], [x + 11 * scale, y - 20 * scale], [x + 14 * scale, y - 13 * scale]], color);
    this.poly([[x + 16 * scale, y - 14 * scale], [x + 20 * scale, y - 20 * scale], [x + 21 * scale, y - 12 * scale]], color);
    this.line(x - 15 * scale, y - 2 * scale, x - 24 * scale, y - 12 * scale, color, 4 * scale);
    this.circle(x + 17 * scale, y - 9 * scale, 1.4 * scale, '#26221e');
  }

  fish(x, y, scale, color, flip = false) {
    const d = flip ? -1 : 1;
    this.ellipse(x, y, 13 * scale, 6 * scale, color);
    this.poly([[x - d * 11 * scale, y], [x - d * 20 * scale, y - 7 * scale], [x - d * 20 * scale, y + 7 * scale]], color);
    this.circle(x + d * 7 * scale, y - 1 * scale, 1.6 * scale, '#10222e');
    this.line(x + d * 2 * scale, y - 5 * scale, x + d * 2 * scale, y + 5 * scale, 'rgba(255,255,255,0.55)', 2 * scale);
  }

  bookSpine(x, y, w, h, color) {
    this.rect(x, y, w, h, color);
    this.rect(x + 2, y + 5, w - 4, 2, 'rgba(255,235,180,0.75)');
    this.rect(x + 2, y + h - 8, w - 4, 2, 'rgba(255,235,180,0.75)');
  }

  jar(x, y, scale, fill) {
    this.roundRect(x - 9 * scale, y - 14 * scale, 18 * scale, 24 * scale, 4 * scale, 'rgba(230,242,248,0.85)');
    this.rect(x - 7 * scale, y - 4 * scale, 14 * scale, 12 * scale, fill);
    this.rect(x - 10 * scale, y - 17 * scale, 20 * scale, 5 * scale, '#8a5a33');
  }

  clockFace(x, y, r, hourAngle, minuteAngle) {
    this.circle(x, y, r, '#f7f0dc');
    this.c.strokeStyle = '#5a4632';
    this.c.lineWidth = 3;
    this.c.beginPath();
    this.c.arc(x, y, r, 0, Math.PI * 2);
    this.c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      this.circle(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, 1.8, '#5a4632');
    }
    this.line(x, y, x + Math.cos(hourAngle) * r * 0.5, y + Math.sin(hourAngle) * r * 0.5, '#33261a', 3.5);
    this.line(x, y, x + Math.cos(minuteAngle) * r * 0.74, y + Math.sin(minuteAngle) * r * 0.74, '#33261a', 2.5);
    this.circle(x, y, 3, '#b23a2e');
  }

  signBoard(x, y, w, h, word, board = '#7a4f2a', ink = '#ffe9b0') {
    this.roundRect(x, y, w, h, 5, board);
    this.c.strokeStyle = '#54371d';
    this.c.lineWidth = 2;
    this.c.strokeRect(x + 3, y + 3, w - 6, h - 6);
    this.text(word, x + w / 2, y + h / 2 + 1, Math.min(20, h * 0.52), ink);
  }

  waveRow(y, color, amp = 5, step = 46) {
    const c = this.c;
    c.strokeStyle = color;
    c.lineWidth = 2.4;
    c.beginPath();
    for (let x = -10; x <= this.W + 10; x += 6) {
      const yy = y + Math.sin((x / step) * Math.PI * 2) * amp;
      if (x === -10) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.stroke();
  }

  grassTufts(yBase, count, color = '#4c9a52') {
    for (let i = 0; i < count; i++) {
      const x = this.range(4, this.W - 4);
      const y = yBase + this.range(-6, 26);
      const s = this.range(0.7, 1.3);
      this.line(x, y, x - 4 * s, y - 9 * s, color, 2);
      this.line(x, y, x, y - 11 * s, color, 2);
      this.line(x, y, x + 4 * s, y - 9 * s, color, 2);
    }
  }

  // A simple standing person: y is the feet, scale 1 ≈ 44px tall.
  person(x, y, scale, shirt, pants = '#3a4a6b', skin = '#f2c79b', hat = null) {
    const s = scale;
    this.line(x - 3 * s, y - 14 * s, x - 4 * s, y, pants, 4.4 * s);
    this.line(x + 3 * s, y - 14 * s, x + 4 * s, y, pants, 4.4 * s);
    this.roundRect(x - 7 * s, y - 32 * s, 14 * s, 19 * s, 4 * s, shirt);
    this.line(x - 7 * s, y - 28 * s, x - 12 * s, y - 16 * s, shirt, 4 * s);
    this.line(x + 7 * s, y - 28 * s, x + 12 * s, y - 16 * s, shirt, 4 * s);
    this.circle(x, y - 38 * s, 6.4 * s, skin);
    this.poly([[x - 6.4 * s, y - 40 * s], [x + 6.4 * s, y - 40 * s], [x + 5 * s, y - 45 * s], [x - 5 * s, y - 45 * s]], '#5a3d26');
    if (hat) {
      this.ellipse(x, y - 43 * s, 11 * s, 3 * s, hat);
      this.roundRect(x - 6 * s, y - 49 * s, 12 * s, 7 * s, 3 * s, hat);
    }
  }

  child(x, y, scale, shirt, skin = '#f2c79b') {
    this.person(x, y, scale * 0.68, shirt, '#7a4f8f', skin);
  }

  dog(x, y, scale, color = '#b5793f') {
    const s = scale;
    this.ellipse(x, y - 9 * s, 15 * s, 8 * s, color);
    this.circle(x + 15 * s, y - 15 * s, 7 * s, color);
    this.ellipse(x + 12 * s, y - 19 * s, 3 * s, 5 * s, color);
    this.line(x - 14 * s, y - 12 * s, x - 21 * s, y - 19 * s, color, 3.4 * s);
    this.line(x - 9 * s, y - 3 * s, x - 9 * s, y, color, 3.4 * s);
    this.line(x + 9 * s, y - 3 * s, x + 9 * s, y, color, 3.4 * s);
    this.circle(x + 18 * s, y - 16 * s, 1.5 * s, '#26221e');
    this.circle(x + 21.5 * s, y - 13 * s, 1.8 * s, '#26221e');
  }

  balloon(x, y, scale, color) {
    const s = scale;
    this.line(x, y + 14 * s, x - 3 * s, y + 34 * s, 'rgba(60,44,30,0.7)', 1.6);
    this.ellipse(x, y, 11 * s, 14 * s, color);
    this.ellipse(x - 4 * s, y - 5 * s, 4 * s, 6 * s, 'rgba(255,255,255,0.45)');
    this.poly([[x - 3 * s, y + 13 * s], [x + 3 * s, y + 13 * s], [x, y + 18 * s]], color);
  }

  crate(x, y, size, color = '#c98d54') {
    this.roundRect(x, y, size, size * 0.92, 3, color);
    this.line(x, y + size * 0.46, x + size, y + size * 0.46, 'rgba(90,58,30,0.65)', 2.4);
    this.line(x, y, x + size, y + size * 0.92, 'rgba(90,58,30,0.35)', 2);
    this.line(x + size, y, x, y + size * 0.92, 'rgba(90,58,30,0.35)', 2);
  }

  barrel(x, y, scale, color = '#9a6b43') {
    const s = scale;
    this.ellipse(x, y - 24 * s, 12 * s, 4 * s, color);
    this.rect(x - 12 * s, y - 24 * s, 24 * s, 24 * s, color);
    this.ellipse(x, y, 12 * s, 4 * s, color);
    this.line(x - 12 * s, y - 18 * s, x + 12 * s, y - 18 * s, '#5a3d26', 2.4 * s);
    this.line(x - 12 * s, y - 7 * s, x + 12 * s, y - 7 * s, '#5a3d26', 2.4 * s);
  }

  plantPot(x, y, scale, leaf = '#3f9e57', pot = '#c65b3f') {
    const s = scale;
    this.poly([[x - 9 * s, y - 12 * s], [x + 9 * s, y - 12 * s], [x + 6 * s, y], [x - 6 * s, y]], pot);
    this.rect(x - 10 * s, y - 15 * s, 20 * s, 4 * s, pot);
    this.circle(x, y - 24 * s, 9 * s, leaf);
    this.circle(x - 8 * s, y - 18 * s, 6 * s, leaf);
    this.circle(x + 8 * s, y - 18 * s, 6 * s, leaf);
  }

  stall(x, y, w, sign, awningA, awningB) {
    this.rect(x, y, w, 58, '#8a5a33');
    this.rect(x - 4, y - 6, w + 8, 8, '#6b4a2f');
    const stripes = 6;
    for (let i = 0; i < stripes; i++) {
      const sx = x - 8 + (i * (w + 16)) / stripes;
      const sw = (w + 16) / stripes;
      this.poly([[sx, y - 38], [sx + sw, y - 38], [sx + sw - 4, y - 8], [sx + 4, y - 8]], i % 2 ? awningB : awningA);
    }
    this.signBoard(x + w / 2 - 34, y + 14, 68, 26, sign, '#5a3d26', '#ffe9b0');
  }

  cobbleRow(y, count, color = 'rgba(70,58,44,0.35)') {
    for (let i = 0; i < count; i++) {
      const x = this.range(8, this.W - 8);
      this.ellipse(x, y + this.range(-4, 8), this.range(7, 15), this.range(3, 5), color);
    }
  }
}

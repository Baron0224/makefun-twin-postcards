// effects.js — the feel layer of Twin Postcards: found-rings that draw
// themselves on, particle bursts, floating score text, wrong-mark crosses,
// hint ripples and the low-time frame pulse. Pure canvas, no assets.

export class Effects {
  constructor() {
    this.rings = [];
    this.bursts = [];
    this.floaters = [];
    this.crosses = [];
    this.ripples = [];
    this.confetti = [];
  }

  clear() {
    this.rings = [];
    this.bursts = [];
    this.floaters = [];
    this.crosses = [];
    this.ripples = [];
    this.confetti = [];
  }

  addConfetti(now) {
    const colors = ['#e2543e', '#ffd94d', '#3f9e57', '#4aa3e8', '#f27bb5', '#9b59c9'];
    for (let i = 0; i < 90; i++) {
      this.confetti.push({
        x: Math.random() * 560,
        y: -20 - Math.random() * 160,
        vy: 90 + Math.random() * 130,
        sway: Math.random() * Math.PI * 2,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        born: now,
      });
    }
  }

  addRing(x, y, r, now) {
    this.rings.push({ x, y, r, born: now });
  }

  addBurst(x, y, now, hue = 46) {
    const parts = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 40 + Math.random() * 90;
      parts.push({ dx: Math.cos(angle) * speed, dy: Math.sin(angle) * speed - 26, size: 2 + Math.random() * 3.4 });
    }
    this.bursts.push({ x, y, born: now, parts, hue });
  }

  addFloater(x, y, text, now, color = '#ffd94d') {
    this.floaters.push({ x, y, text, born: now, color });
  }

  addCross(x, y, now) {
    this.crosses.push({ x, y, born: now });
  }

  addRipple(x, y, now) {
    this.ripples.push({ x, y, born: now });
  }

  drawRing(ctx, ring, now, settled) {
    const age = now - ring.born;
    const drawOn = settled ? 1 : Math.min(1, age / 260);
    const pop = settled ? 1 : 1 + 0.22 * Math.exp(-age / 90) * Math.sin(age / 34);
    const r = ring.r * pop;
    ctx.save();
    ctx.strokeStyle = '#ffd94d';
    ctx.lineWidth = 4;
    ctx.shadowColor = 'rgba(255,180,40,0.85)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, r, -Math.PI / 2, -Math.PI / 2 + drawOn * Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, r - 3.4, -Math.PI / 2, -Math.PI / 2 + drawOn * Math.PI * 2);
    ctx.stroke();
    if (drawOn >= 1) {
      const bx = ring.x + r * 0.72;
      const by = ring.y - r * 0.72;
      ctx.fillStyle = '#3f9e57';
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(bx - 4.4, by + 0.4);
      ctx.lineTo(bx - 1.2, by + 3.6);
      ctx.lineTo(bx + 4.6, by - 3.4);
      ctx.stroke();
    }
    ctx.restore();
  }

  draw(ctx, now) {
    this.confetti = this.confetti.filter((piece) => now - piece.born < 2600);
    for (const piece of this.confetti) {
      const t = (now - piece.born) / 1000;
      const x = piece.x + Math.sin(piece.sway + t * 3.2) * 14;
      const y = piece.y + piece.vy * t;
      if (y > 430) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(piece.sway + t * 4);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      ctx.restore();
    }
    for (const ring of this.rings) this.drawRing(ctx, ring, now, now - ring.born > 420);
    this.bursts = this.bursts.filter((burst) => now - burst.born < 640);
    for (const burst of this.bursts) {
      const t = (now - burst.born) / 640;
      for (const part of burst.parts) {
        const x = burst.x + part.dx * t;
        const y = burst.y + part.dy * t + 60 * t * t;
        ctx.fillStyle = `hsla(${burst.hue + t * 24}, 92%, ${64 - t * 10}%, ${1 - t})`;
        ctx.beginPath();
        ctx.arc(x, y, part.size * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    this.floaters = this.floaters.filter((floater) => now - floater.born < 1100);
    for (const floater of this.floaters) {
      const t = (now - floater.born) / 1100;
      ctx.save();
      ctx.globalAlpha = t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28;
      ctx.font = 'bold 24px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(40,26,10,0.85)';
      const y = floater.y - 34 * t;
      ctx.strokeText(floater.text, floater.x, y);
      ctx.fillStyle = floater.color;
      ctx.fillText(floater.text, floater.x, y);
      ctx.restore();
    }
    this.crosses = this.crosses.filter((cross) => now - cross.born < 620);
    for (const cross of this.crosses) {
      const t = (now - cross.born) / 620;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.strokeStyle = '#e2543e';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const s = 11 + t * 3;
      ctx.beginPath();
      ctx.moveTo(cross.x - s, cross.y - s);
      ctx.lineTo(cross.x + s, cross.y + s);
      ctx.moveTo(cross.x + s, cross.y - s);
      ctx.lineTo(cross.x - s, cross.y + s);
      ctx.stroke();
      ctx.restore();
    }
    this.ripples = this.ripples.filter((ripple) => now - ripple.born < 2200);
    for (const ripple of this.ripples) {
      const age = now - ripple.born;
      for (let wave = 0; wave < 3; wave++) {
        const t = (age - wave * 260) / 1500;
        if (t < 0 || t > 1) continue;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.9;
        ctx.strokeStyle = '#7ad3f7';
        ctx.lineWidth = 3.4 - t * 1.6;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, 10 + t * 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (age > 700) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (age - 700) / 300) * 0.95;
        ctx.strokeStyle = '#bfe9ff';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, 30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

export function framePulseColor(timeLeft, totalTime, now) {
  const frac = totalTime > 0 ? timeLeft / totalTime : 1;
  if (timeLeft <= 15) {
    const pulse = 0.55 + 0.45 * Math.sin(now / 130);
    return `rgba(226,84,62,${0.55 + 0.4 * pulse})`;
  }
  if (frac < 0.3) return 'rgba(240,160,60,0.9)';
  if (frac < 0.55) return 'rgba(240,200,80,0.75)';
  return 'rgba(150,200,140,0.65)';
}

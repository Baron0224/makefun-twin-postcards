// game.js — the rules of Twin Postcards: modes, the clock, scoring and
// streaks, hint flares, wrong-mark penalties, stars, and tour progress.
// Rendering lives here too: each scene is painted once into two offscreen
// panels, then every frame stamps the panels and draws rings and effects.

import { SCENES, paintScene, allDifferencesOn, SCENE_W, SCENE_H } from './scenes.js';
import { Effects, framePulseColor } from './effects.js';
import { SoundKit } from './audio.js';
import * as hud from './hud.js';

const STORAGE_KEY = 'twin-postcards-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { unlocked: parsed.unlocked || 0, stars: parsed.stars || {}, bestBlitz: parsed.bestBlitz || 0 };
    }
  } catch (err) { /* storage unavailable: play without saving */ }
  return { unlocked: 0, stars: {}, bestBlitz: 0 };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) { /* storage unavailable: ignore */ }
}

export class Game {
  constructor(leftCanvas, rightCanvas) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');
    this.panelLeft = document.createElement('canvas');
    this.panelRight = document.createElement('canvas');
    this.panelLeft.width = SCENE_W;
    this.panelLeft.height = SCENE_H;
    this.panelRight.width = SCENE_W;
    this.panelRight.height = SCENE_H;
    this.effectsLeft = new Effects();
    this.effectsRight = new Effects();
    this.sound = new SoundKit();
    this.progress = loadProgress();
    this.mode = 'tour';
    this.phase = 'title';
    this.sceneIndex = 0;
    this.scene = SCENES[0];
    this.found = new Set();
    this.score = 0;
    this.streak = 0;
    this.multiplier = 1;
    this.wrongs = 0;
    this.hintsLeft = 3;
    this.hintCooldownUntil = 0;
    this.timeLeft = this.scene.seconds;
    this.totalTime = this.scene.seconds;
    this.cursor = { x: SCENE_W / 2, y: SCENE_H / 2, visible: false };
    this.cursorPanel = 'left';
    this.blitzFinds = 0;
    this.blitzScenes = 0;
    this.lastTickSecond = -1;
    this.lastFrame = 0;
    this.frozen = false;
    this.prepareScene(0);
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  prepareScene(index) {
    this.sceneIndex = index;
    this.scene = SCENES[index];
    paintScene(this.panelLeft.getContext('2d'), this.scene, {});
    paintScene(this.panelRight.getContext('2d'), this.scene, allDifferencesOn(this.scene));
    this.effectsLeft.clear();
    this.effectsRight.clear();
    this.found = new Set();
    this.streak = 0;
    this.multiplier = 1;
    this.wrongs = 0;
    this.hintsLeft = 3;
    this.hintCooldownUntil = 0;
    this.lastTickSecond = -1;
    if (this.mode === 'blitz') {
      this.totalTime = Math.max(this.totalTime, 1);
    } else {
      this.timeLeft = this.scene.seconds;
      this.totalTime = this.scene.seconds;
    }
    hud.updateHud(this);
  }

  startTour(index) {
    this.mode = 'tour';
    this.score = 0;
    this.prepareScene(index);
    this.beginPlay();
  }

  startBlitz() {
    this.mode = 'blitz';
    this.score = 0;
    this.blitzFinds = 0;
    this.blitzScenes = 1;
    this.timeLeft = 90;
    this.totalTime = 90;
    this.prepareScene(Math.floor(Math.random() * SCENES.length));
    this.beginPlay();
    hud.setMessage('Blitz: every find buys <b>+4s</b>. Clear a postcard to jump to the next.');
  }

  startZen(index) {
    this.mode = 'zen';
    this.score = 0;
    this.prepareScene(index);
    this.beginPlay();
    hud.setMessage('Zen Sweep: no clock. Hints cost 50 points, wrong marks are free.');
  }

  beginPlay() {
    this.phase = 'playing';
    hud.hideOverlay();
    hud.updateHud(this);
    if (this.mode === 'tour') {
      hud.setMessage(`Find all <b>${this.scene.diffs.length} differences</b> between the two postcards.`);
    }
  }

  showTitle() {
    this.phase = 'title';
    hud.showOverlay(hud.titleHtml(this.progress));
    this.bindOverlayButtons();
  }

  showMap() {
    this.phase = 'map';
    hud.showOverlay(hud.mapHtml(SCENES, this.progress));
    this.bindOverlayButtons();
  }

  bindOverlayButtons() {
    document.querySelectorAll('#overlay [data-action]').forEach((button) => {
      button.addEventListener('click', () => {
        this.sound.click();
        const action = button.dataset.action;
        if (action === 'tour') this.showMap();
        else if (action === 'map') this.showMap();
        else if (action === 'title') this.showTitle();
        else if (action === 'blitz') this.startBlitz();
        else if (action === 'zen') this.startZen(this.sceneIndex);
        else if (action === 'scene') this.startTour(Number(button.dataset.index));
        else if (action === 'next') this.startTour(Math.min(this.sceneIndex + 1, SCENES.length - 1));
        else if (action === 'retry') {
          if (this.mode === 'blitz') this.startBlitz();
          else if (this.mode === 'zen') this.startZen(this.sceneIndex);
          else this.startTour(this.sceneIndex);
        } else if (action === 'resume') this.resume();
      });
    });
  }

  pause() {
    if (this.phase !== 'playing') return;
    this.phase = 'paused';
    hud.showOverlay(hud.pauseHtml());
    this.bindOverlayButtons();
  }

  resume() {
    if (this.phase !== 'paused') return;
    this.phase = 'playing';
    hud.hideOverlay();
  }

  markAt(x, y, panel) {
    if (this.phase !== 'playing') return;
    const now = performance.now();
    const diff = this.scene.diffs.find((candidate) => {
      if (this.found.has(candidate.id)) return false;
      const dx = x - candidate.x;
      const dy = y - candidate.y;
      return Math.hypot(dx, dy) <= candidate.r + 13;
    });
    if (diff) this.onFind(diff, panel, now);
    else this.onWrong(x, y, panel, now);
  }

  onFind(diff, panel, now) {
    this.found.add(diff.id);
    this.streak += 1;
    this.multiplier = Math.min(4, 1 + this.streak * 0.5);
    const gained = Math.round(100 * this.multiplier);
    this.score += gained;
    if (this.mode === 'blitz') {
      this.timeLeft += 4;
      this.totalTime = Math.max(this.totalTime, this.timeLeft);
      this.blitzFinds += 1;
    }
    for (const effects of [this.effectsLeft, this.effectsRight]) {
      effects.addRing(diff.x, diff.y, diff.r, now);
      effects.addBurst(diff.x, diff.y, now);
    }
    const active = panel === 'right' ? this.effectsRight : this.effectsLeft;
    active.addFloater(diff.x, Math.max(30, diff.y - diff.r - 8), `+${gained}`, now);
    if (this.streak >= 3) {
      active.addFloater(diff.x, Math.max(56, diff.y - diff.r - 34), `COMBO x${this.multiplier.toFixed(1).replace('.0', '')}!`, now, '#7ad3f7');
    }
    this.sound.find(this.streak);
    const left = this.scene.diffs.length - this.found.size;
    hud.setMessage(`Found: <b>${diff.name}</b> (+${gained})${left ? ` — ${left} still hiding.` : ''}`);
    hud.updateHud(this);
    if (left === 0) this.onSceneCleared();
  }

  onWrong(x, y, panel, now) {
    this.streak = 0;
    this.multiplier = 1;
    this.wrongs += 1;
    const active = panel === 'right' ? this.effectsRight : this.effectsLeft;
    active.addCross(x, y, now);
    if (this.mode !== 'zen') {
      this.timeLeft = Math.max(0, this.timeLeft - 5);
      hud.setMessage('Not a difference — <b>−5s</b>. The streak resets.');
    } else {
      hud.setMessage('Not a difference. No penalty in Zen — keep sweeping.');
    }
    this.sound.wrong();
    hud.updateHud(this);
    if (this.mode !== 'zen' && this.timeLeft <= 0) this.onTimeOut();
  }

  spendHint() {
    if (this.phase !== 'playing') return;
    const now = performance.now();
    if (this.hintsLeft <= 0) {
      hud.setMessage('No hint flares left on this postcard.');
      return;
    }
    if (now < this.hintCooldownUntil) return;
    const remaining = this.scene.diffs.filter((diff) => !this.found.has(diff.id));
    if (!remaining.length) return;
    const diff = remaining[Math.floor(Math.random() * remaining.length)];
    this.hintsLeft -= 1;
    this.hintCooldownUntil = now + 3000;
    if (this.mode === 'zen') this.score = Math.max(0, this.score - 50);
    this.effectsLeft.addRipple(diff.x, diff.y, now);
    this.effectsRight.addRipple(diff.x, diff.y, now);
    this.sound.hint();
    hud.setMessage('A hint flare ripples where something hides…');
    hud.updateHud(this);
  }

  starsForWin() {
    const frac = this.totalTime > 0 ? this.timeLeft / this.totalTime : 0;
    if (this.wrongs === 0 && frac > 0.35) return 3;
    if (frac > 0.12 || this.wrongs <= 2) return 2;
    return 1;
  }

  onSceneCleared() {
    if (this.mode === 'blitz') {
      this.blitzScenes += 1;
      this.score += 250;
      hud.setMessage('Postcard cleared — <b>+250</b> and a fresh pair slides in.');
      let next = Math.floor(Math.random() * SCENES.length);
      if (next === this.sceneIndex) next = (next + 1) % SCENES.length;
      this.prepareScene(next);
      this.phase = 'playing';
      return;
    }
    this.phase = 'won';
    const now = performance.now();
    this.effectsLeft.addConfetti(now);
    this.effectsRight.addConfetti(now);
    const timeBonus = this.mode === 'zen' ? 0 : Math.ceil(this.timeLeft) * 10;
    this.score += timeBonus;
    const stars = this.mode === 'zen' ? 2 : this.starsForWin();
    this.sound.win();
    if (this.mode === 'tour') {
      const previous = this.progress.stars[this.scene.id] || 0;
      this.progress.stars[this.scene.id] = Math.max(previous, stars);
      this.progress.unlocked = Math.max(this.progress.unlocked, Math.min(this.sceneIndex + 1, SCENES.length - 1));
      saveProgress(this.progress);
    }
    hud.updateHud(this);
    hud.showOverlay(hud.winHtml(this, stars, timeBonus, this.sceneIndex === SCENES.length - 1));
    this.bindOverlayButtons();
  }

  onTimeOut() {
    if (this.phase !== 'playing') return;
    this.phase = 'lost';
    this.sound.lose();
    if (this.mode === 'blitz') {
      this.progress.bestBlitz = Math.max(this.progress.bestBlitz || 0, this.score);
      saveProgress(this.progress);
      hud.showOverlay(hud.blitzEndHtml(this, this.progress));
    } else {
      hud.showOverlay(hud.loseHtml(this));
    }
    this.bindOverlayButtons();
  }

  moveCursor(dx, dy) {
    this.cursor.visible = true;
    this.cursor.x = Math.max(8, Math.min(SCENE_W - 8, this.cursor.x + dx));
    this.cursor.y = Math.max(8, Math.min(SCENE_H - 8, this.cursor.y + dy));
  }

  drawPanel(ctx, panelImage, effects, now, isCursorPanel) {
    ctx.clearRect(0, 0, SCENE_W, SCENE_H);
    ctx.drawImage(panelImage, 0, 0);
    effects.draw(ctx, now);
    // Magnifier loupe: a 2x zoom bubble follows the pointer/crosshair so a
    // suspicious corner can be inspected without squinting.
    if (this.cursor.visible && this.phase === 'playing' && isCursorPanel) {
      const zoom = 2;
      const radius = 48;
      const src = radius / zoom;
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.cursor.x, this.cursor.y, radius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(panelImage, this.cursor.x - src, this.cursor.y - src, src * 2, src * 2, this.cursor.x - radius, this.cursor.y - radius, radius * 2, radius * 2);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = '#ffd94d';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(this.cursor.x, this.cursor.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(40,26,10,0.8)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(this.cursor.x, this.cursor.y, radius + 2.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#8a5a33';
      ctx.beginPath();
      ctx.moveTo(this.cursor.x + radius * 0.72, this.cursor.y + radius * 0.72);
      ctx.lineTo(this.cursor.x + radius * 1.12, this.cursor.y + radius * 1.12);
      ctx.stroke();
      ctx.restore();
    }
    if (this.cursor.visible && this.phase === 'playing' && isCursorPanel) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.cursor.x, this.cursor.y, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(30,30,40,0.7)';
      ctx.beginPath();
      ctx.arc(this.cursor.x, this.cursor.y, 17.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(this.cursor.x - 22, this.cursor.y);
      ctx.lineTo(this.cursor.x - 8, this.cursor.y);
      ctx.moveTo(this.cursor.x + 8, this.cursor.y);
      ctx.lineTo(this.cursor.x + 22, this.cursor.y);
      ctx.moveTo(this.cursor.x, this.cursor.y - 22);
      ctx.lineTo(this.cursor.x, this.cursor.y - 8);
      ctx.moveTo(this.cursor.x, this.cursor.y + 8);
      ctx.lineTo(this.cursor.x, this.cursor.y + 22);
      ctx.stroke();
      ctx.restore();
    }
    if (this.mode !== 'zen' && this.phase === 'playing') {
      ctx.save();
      ctx.strokeStyle = framePulseColor(this.timeLeft, this.totalTime, now);
      ctx.lineWidth = this.timeLeft <= 15 ? 7 : 4;
      ctx.strokeRect(2, 2, SCENE_W - 4, SCENE_H - 4);
      ctx.restore();
    }
  }

  loop(now) {
    const dt = this.lastFrame ? Math.min(0.05, (now - this.lastFrame) / 1000) : 0;
    this.lastFrame = now;
    if (this.phase === 'playing' && !this.frozen && this.mode !== 'zen') {
      this.timeLeft -= dt;
      const second = Math.ceil(this.timeLeft);
      if (second <= 10 && second > 0 && second !== this.lastTickSecond) {
        this.lastTickSecond = second;
        this.sound.tick();
      }
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        hud.updateTimer(this);
        this.onTimeOut();
      } else {
        hud.updateTimer(this);
      }
    }
    this.drawPanel(this.leftCtx, this.panelLeft, this.effectsLeft, now, this.cursorPanel === 'left');
    this.drawPanel(this.rightCtx, this.panelRight, this.effectsRight, now, this.cursorPanel === 'right');
    requestAnimationFrame(this.loop);
  }

  // Screenshot staging: freeze the clock and pre-find some differences so a
  // still frame shows a game mid-hunt, exactly as a player would see it.
  stageForShot({ sceneIndex = 0, foundCount = 0, timeLeft = null, streak = 0, score = 0, hintRipple = false, mode = 'tour', loupe = null, confetti = false }) {
    this.mode = mode;
    this.prepareScene(sceneIndex);
    if (timeLeft !== null) {
      this.timeLeft = timeLeft;
      this.totalTime = this.scene.seconds;
    }
    this.score = score;
    this.streak = streak;
    this.multiplier = Math.min(4, 1 + streak * 0.5);
    const now = performance.now();
    // Pick the found set spread across the scene so the still reads as a
    // hunt in progress, not a cluster in one corner.
    const total = this.scene.diffs.length;
    const picked = [];
    for (let i = 0; i < foundCount; i++) {
      picked.push(this.scene.diffs[Math.floor((i * total) / Math.max(1, foundCount))]);
    }
    picked.forEach((diff, i) => {
      this.found.add(diff.id);
      this.effectsLeft.addRing(diff.x, diff.y, diff.r, now - 900 - i * 60);
      this.effectsRight.addRing(diff.x, diff.y, diff.r, now - 900 - i * 60);
    });
    if (picked.length > 0) {
      const last = picked[picked.length - 1];
      this.effectsRight.addFloater(last.x, Math.max(30, last.y - last.r - 8), `+${Math.round(100 * this.multiplier)}`, now - 260);
      if (streak >= 3) {
        this.effectsRight.addFloater(last.x, Math.max(56, last.y - last.r - 34), `COMBO x${this.multiplier.toFixed(1).replace('.0', '')}!`, now - 260, '#7ad3f7');
      }
      this.effectsRight.addBurst(last.x, last.y, now - 180);
      this.effectsLeft.addBurst(last.x, last.y, now - 180);
    }
    if (hintRipple) {
      const target = this.scene.diffs.find((diff) => !this.found.has(diff.id)) || this.scene.diffs[0];
      this.effectsLeft.addRipple(target.x, target.y, now - 1000);
      this.effectsRight.addRipple(target.x, target.y, now - 1000);
      this.hintsLeft = 2;
    }
    if (loupe) {
      this.cursor.x = loupe.x;
      this.cursor.y = loupe.y;
      this.cursor.visible = true;
      this.cursorPanel = loupe.panel || 'right';
    }
    if (confetti) {
      this.effectsLeft.addConfetti(now - 700);
      this.effectsRight.addConfetti(now - 700);
    }
    this.phase = 'playing';
    this.frozen = true;
    hud.hideOverlay();
    hud.updateHud(this);
    const left = this.scene.diffs.length - this.found.size;
    const lastName = picked.length ? picked[picked.length - 1].name : 'the hunt begins';
    hud.setMessage(`Found: <b>${lastName}</b> — ${left} still hiding.`);
  }
}

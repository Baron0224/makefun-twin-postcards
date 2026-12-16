// audio.js — tiny WebAudio sound kit for Twin Postcards. No audio files:
// every sound is a short oscillator phrase. Finds chime higher as the streak
// climbs, wrong marks buzz low, the last seconds tick, and a win plays a
// small arpeggio. The context starts on the first user gesture.

export class SoundKit {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.ctx = new AudioCtor();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, start, duration, type = 'sine', gain = 0.16) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(gain, start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  find(streak) {
    const ctx = this.ensure();
    if (!ctx) return;
    const base = 523 * Math.pow(2, Math.min(streak, 8) / 12);
    const t = ctx.currentTime;
    this.tone(base, t, 0.16, 'sine', 0.17);
    this.tone(base * 1.335, t + 0.055, 0.2, 'sine', 0.15);
    this.tone(base * 2, t + 0.11, 0.24, 'triangle', 0.1);
  }

  wrong() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.tone(148, t, 0.18, 'sawtooth', 0.09);
    this.tone(110, t + 0.02, 0.2, 'sawtooth', 0.07);
  }

  hint() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.tone(880, t, 0.14, 'triangle', 0.12);
    this.tone(1174, t + 0.09, 0.18, 'triangle', 0.1);
  }

  tick() {
    const ctx = this.ensure();
    if (!ctx) return;
    this.tone(1046, ctx.currentTime, 0.05, 'square', 0.05);
  }

  win() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const notes = [523, 659, 784, 1046, 1318];
    notes.forEach((freq, i) => this.tone(freq, t + i * 0.09, 0.3, 'triangle', 0.14));
  }

  lose() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const notes = [392, 330, 262, 196];
    notes.forEach((freq, i) => this.tone(freq, t + i * 0.13, 0.3, 'sine', 0.12));
  }

  click() {
    const ctx = this.ensure();
    if (!ctx) return;
    this.tone(660, ctx.currentTime, 0.06, 'triangle', 0.08);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}

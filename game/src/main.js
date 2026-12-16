// main.js — boots Twin Postcards: wires mouse, touch and keyboard to the
// game, and stages deterministic stills for screenshots when the page is
// opened with ?shot=cover|map|hard|win (the same states a player reaches).

import { Game } from './game.js';
import { SCENES } from './scenes.js';
import * as hud from './hud.js';

const leftCanvas = hud.el('panel-left');
const rightCanvas = hud.el('panel-right');
const game = new Game(leftCanvas, rightCanvas);

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function bindPanel(canvas, panel) {
  canvas.addEventListener('pointerdown', (event) => {
    game.sound.ensure();
    const point = panelPoint(canvas, event);
    game.cursor.x = point.x;
    game.cursor.y = point.y;
    game.cursor.visible = false;
    game.markAt(point.x, point.y, panel);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const point = panelPoint(canvas, event);
    game.cursor.x = point.x;
    game.cursor.y = point.y;
  });
}

bindPanel(leftCanvas, 'left');
bindPanel(rightCanvas, 'right');

hud.el('hint-button').addEventListener('click', () => game.spendHint());
hud.el('pause-button').addEventListener('click', () => {
  if (game.phase === 'playing') game.pause();
  else if (game.phase === 'paused') game.resume();
});
hud.el('map-button').addEventListener('click', () => game.showMap());
hud.el('mute-button').addEventListener('click', (event) => {
  const muted = game.sound.toggleMute();
  event.currentTarget.textContent = muted ? 'Sound: off' : 'Sound: on';
});

document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'ArrowLeft' || key === 'a') { game.moveCursor(-14, 0); event.preventDefault(); }
  else if (key === 'ArrowRight' || key === 'd') { game.moveCursor(14, 0); event.preventDefault(); }
  else if (key === 'ArrowUp' || key === 'w') { game.moveCursor(0, -14); event.preventDefault(); }
  else if (key === 'ArrowDown' || key === 's') { game.moveCursor(0, 14); event.preventDefault(); }
  else if (key === ' ' || key === 'Enter') {
    if (game.phase === 'playing') game.markAt(game.cursor.x, game.cursor.y, 'left');
    event.preventDefault();
  } else if (key === 'h' || key === 'H') game.spendHint();
  else if (key === 'p' || key === 'P') {
    if (game.phase === 'playing') game.pause();
    else if (game.phase === 'paused') game.resume();
  } else if (key === 'm' || key === 'M') {
    const muted = game.sound.toggleMute();
    hud.el('mute-button').textContent = muted ? 'Sound: off' : 'Sound: on';
  } else if (key === 'Escape') game.showMap();
  else if (/^[1-9]$/.test(key) && game.phase === 'map') {
    const index = Number(key) - 1;
    if (index <= game.progress.unlocked) game.startTour(index);
  }
});

function stageShot(shot) {
  if (shot === 'cover') {
    game.stageForShot({ sceneIndex: 3, foundCount: 4, timeLeft: 84, streak: 3, score: 1150 });
  } else if (shot === 'map') {
    game.progress.unlocked = 5;
    game.progress.stars = { harbor: 3, bakery: 3, library: 2, festival: 2, observatory: 1 };
    game.prepareScene(5);
    game.frozen = true;
    game.showMap();
  } else if (shot === 'hard') {
    game.stageForShot({ sceneIndex: 11, foundCount: 4, timeLeft: 12, streak: 2, score: 2400, hintRipple: true });
  } else if (shot === 'win') {
    game.stageForShot({ sceneIndex: 0, foundCount: SCENES[0].diffs.length, timeLeft: 61, streak: 5, score: 2050 });
    game.frozen = true;
    game.phase = 'won';
    hud.showOverlay(hud.winHtml(game, 3, 610, false));
    game.bindOverlayButtons();
  } else {
    game.showTitle();
  }
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const sceneParam = params.get('scene');
if (shot) stageShot(shot);
else if (sceneParam !== null) {
  const index = Math.max(0, Math.min(SCENES.length - 1, Number(sceneParam) || 0));
  game.stageForShot({ sceneIndex: index, foundCount: 0, streak: 0, score: 0 });
} else game.showTitle();

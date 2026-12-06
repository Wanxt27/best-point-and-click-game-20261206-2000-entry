// Warung Senja — Pesanan Terakhir. Entry point: canvas setup, the
// render loop, input wiring, and the screenshot presets (?shot=1..4).

import { freshState } from './state.js';
import { drawScene } from './scene.js';
import { drawDialogue } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
if (!ctx) {
  document.getElementById('fallback').style.display = 'flex';
  throw new Error('canvas 2d context unavailable');
}

const state = freshState();
const ui = { hover: null, focus: null };

function fitCanvas() {
  const scale = Math.min(window.innerWidth / 960, window.innerHeight / 640);
  canvas.style.width = `${Math.floor(960 * scale)}px`;
  canvas.style.height = `${Math.floor(640 * scale)}px`;
}

window.addEventListener('resize', fitCanvas);
fitCanvas();

attachInput(canvas, state, ui, () => {});

// Screenshot presets (?shot=2 etc.) set the same state playing reaches.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

// Debug handle for the maker's own play-through tests.
window.__warung = { state, ui };

function frame(time) {
  drawScene(ctx, state, ui, time);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

// Procedural painting of the Warung Senja scene: one dusk food stall,
// painted in code on a canvas — no images, no network. Palette: deep
// indigo dusk against warm amber lantern light, with a teal shadow.

import { HOTSPOTS } from './state.js';

const W = 960;
const H = 640;
const SCENE_H = 460;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function skyGradient(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, '#1b1440');
  g.addColorStop(0.45, '#3d2358');
  g.addColorStop(0.75, '#8a4a52');
  g.addColorStop(1, '#e08a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SCENE_H);
}

function stars(ctx, time) {
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const x = (i * 137.5) % W;
    const y = ((i * 89.3) % 150) + 8;
    const tw = 0.35 + 0.3 * Math.sin(time / 900 + i * 1.7);
    ctx.globalAlpha = Math.max(0.08, tw);
    ctx.fillStyle = '#ffeecf';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function settingSun(ctx) {
  const g = ctx.createRadialGradient(690, 330, 8, 690, 330, 150);
  g.addColorStop(0, 'rgba(255, 196, 110, 0.95)');
  g.addColorStop(0.35, 'rgba(255, 150, 80, 0.55)');
  g.addColorStop(1, 'rgba(255, 150, 80, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(500, 150, 380, 310);
  ctx.fillStyle = '#ffd98f';
  ctx.beginPath();
  ctx.arc(690, 330, 26, 0, Math.PI * 2);
  ctx.fill();
}

function distantRoofs(ctx) {
  ctx.fillStyle = '#241a3e';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.lineTo(0, 300);
  ctx.lineTo(70, 300);
  ctx.lineTo(95, 268);
  ctx.lineTo(120, 300);
  ctx.lineTo(210, 300);
  ctx.lineTo(210, 322);
  ctx.lineTo(300, 322);
  ctx.lineTo(300, 288);
  ctx.lineTo(340, 288);
  ctx.lineTo(340, 322);
  ctx.lineTo(430, 322);
  ctx.lineTo(430, 352);
  ctx.lineTo(760, 352);
  ctx.lineTo(760, 312);
  ctx.lineTo(800, 312);
  ctx.lineTo(830, 278);
  ctx.lineTo(860, 312);
  ctx.lineTo(960, 312);
  ctx.lineTo(960, 360);
  ctx.closePath();
  ctx.fill();
  // Lit windows in the distance.
  ctx.fillStyle = 'rgba(255, 205, 120, 0.85)';
  for (const [x, y] of [[40, 312], [240, 332], [320, 300], [790, 326], [880, 326]]) {
    ctx.fillRect(x, y, 10, 12);
  }
}

function banyanTree(ctx) {
  ctx.fillStyle = '#160f2e';
  ctx.beginPath();
  ctx.moveTo(60, 360);
  ctx.lineTo(78, 240);
  ctx.lineTo(70, 180);
  ctx.lineTo(96, 120);
  ctx.lineTo(150, 96);
  ctx.lineTo(196, 128);
  ctx.lineTo(180, 180);
  ctx.lineTo(150, 210);
  ctx.lineTo(140, 360);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(120, 110, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(180, 140, 44, 0, Math.PI * 2);
  ctx.fill();
}

function stringLights(ctx, lit, time) {
  ctx.strokeStyle = '#120c26';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.quadraticCurveTo(480, 110, 960, 36);
  ctx.stroke();
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = t * 960;
    const y = 40 + (110 - 40) * 4 * t * (1 - t) * 0.9 + 6;
    const glow = lit ? 1 : 0.55 + 0.2 * Math.sin(time / 700 + i);
    ctx.fillStyle = lit ? '#ffd98f' : `rgba(255, 190, 110, ${glow})`;
    ctx.beginPath();
    ctx.arc(x, y + 8, 5, 0, Math.PI * 2);
    ctx.fill();
    if (lit) {
      const g = ctx.createRadialGradient(x, y + 8, 1, x, y + 8, 16);
      g.addColorStop(0, 'rgba(255, 210, 130, 0.8)');
      g.addColorStop(1, 'rgba(255, 210, 130, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y + 8, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function awning(ctx) {
  // Striped canopy over the stall, the stall's roof.
  const stripes = ['#a63a3a', '#f2d8a7'];
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = stripes[i % 2];
    const x = 120 + i * 60;
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x + 60, 128);
    ctx.lineTo(x + 52, 178);
    ctx.lineTo(x + 8, 178);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7e2a2a';
  ctx.fillRect(120, 172, 720, 10);
  // Scalloped edge.
  ctx.fillStyle = '#f2d8a7';
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(150 + i * 60, 182, 14, 0, Math.PI);
    ctx.fill();
  }
  // Wooden posts.
  ctx.fillStyle = '#4a2c1c';
  ctx.fillRect(132, 182, 12, 220);
  ctx.fillRect(816, 182, 12, 220);
}

function drawLantern(ctx, state, time) {
  const { x, y } = { x: 480, y: 188 };
  // Hanging cord from the awning.
  ctx.strokeStyle = '#2c1c12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 128);
  ctx.lineTo(x, y - 34);
  ctx.stroke();
  // Brass cap and rings.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x - 16, y - 38, 32, 10);
  ctx.beginPath();
  ctx.arc(x, y - 38, 8, 0, Math.PI * 2);
  ctx.fill();
  // Glass body.
  const glow = state.lit ? 1 : 0;
  if (state.lit) {
    const g = ctx.createRadialGradient(x, y, 6, x, y, 190);
    g.addColorStop(0, 'rgba(255, 200, 110, 0.55)');
    g.addColorStop(0.5, 'rgba(255, 170, 80, 0.18)');
    g.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 190, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = state.lit ? '#ffe9b0' : '#3a2c22';
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 28);
  ctx.lineTo(x + 26, y - 28);
  ctx.lineTo(x + 20, y + 30);
  ctx.lineTo(x - 20, y + 30);
  ctx.closePath();
  ctx.fill();
  if (state.lit) {
    // Flame.
    const flick = Math.sin(time / 120) * 3;
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 9, 16 + flick, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.ellipse(x, y + 10, 4.5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass frame bars and base.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 28);
  ctx.lineTo(x - 20, y + 30);
  ctx.moveTo(x + 26, y - 28);
  ctx.lineTo(x + 20, y + 30);
  ctx.moveTo(x, y - 28);
  ctx.lineTo(x, y + 30);
  ctx.stroke();
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x - 24, y + 30, 48, 8);
}

function drawCharacter(ctx, state, time) {
  // Mbah Sari, the stall owner: read by silhouette — headscarf bun,
  // shawl shoulders, warm rim light from the lantern side.
  const cx = 610;
  ctx.save();
  // Body / shawl.
  ctx.fillStyle = '#2a1a3a';
  ctx.beginPath();
  ctx.moveTo(cx - 58, 460);
  ctx.bezierCurveTo(cx - 62, 380, cx - 48, 340, cx - 30, 322);
  ctx.lineTo(cx + 30, 322);
  ctx.bezierCurveTo(cx + 48, 340, cx + 62, 380, cx + 58, 460);
  ctx.closePath();
  ctx.fill();
  // Shawl drape.
  ctx.fillStyle = '#3d2a55';
  ctx.beginPath();
  ctx.moveTo(cx - 44, 340);
  ctx.quadraticCurveTo(cx, 372, cx + 44, 340);
  ctx.lineTo(cx + 30, 322);
  ctx.lineTo(cx - 30, 322);
  ctx.closePath();
  ctx.fill();
  // Arms resting on the counter.
  ctx.fillStyle = '#241633';
  ctx.beginPath();
  ctx.ellipse(cx - 46, 400, 14, 34, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 46, 400, 14, 34, -0.5, 0, Math.PI * 2);
  ctx.fill();
  // Head with headscarf.
  ctx.fillStyle = '#31204a';
  ctx.beginPath();
  ctx.arc(cx, 288, 30, 0, Math.PI * 2);
  ctx.fill();
  // Scarf bun.
  ctx.beginPath();
  ctx.arc(cx - 4, 262, 14, 0, Math.PI * 2);
  ctx.fill();
  // Face: shadowed, one warm cheek catching the lantern light.
  ctx.fillStyle = '#c98d5f';
  ctx.beginPath();
  ctx.ellipse(cx - 4, 292, 20, 22, 0, -0.4, Math.PI * 1.4);
  ctx.fill();
  ctx.fillStyle = '#1c1228';
  ctx.beginPath();
  ctx.arc(cx - 12, 288, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 4, 288, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // A small, warm smile and the knot of her scarf.
  ctx.strokeStyle = '#1c1228';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx - 4, 298, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#3d2a55';
  ctx.beginPath();
  ctx.arc(cx - 2, 316, 7, 0, Math.PI * 2);
  ctx.fill();
  // Rim light on the lantern side.
  ctx.strokeStyle = state.lit ? 'rgba(255, 205, 120, 0.95)' : 'rgba(255, 170, 100, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, 288, 30, Math.PI * 0.9, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 30, 322);
  ctx.quadraticCurveTo(cx - 52, 360, cx - 56, 420);
  ctx.stroke();
  ctx.restore();
  // Gentle breathing.
  void time;
}

function drawCounter(ctx, state) {
  // Counter top.
  ctx.fillStyle = '#6b4426';
  ctx.fillRect(96, 392, 768, 16);
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(96, 392, 768, 5);
  // Counter front planks.
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(96, 408, 768, 52);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(96 + i * 128, 408);
    ctx.lineTo(96 + i * 128, 460);
    ctx.stroke();
  }
  // Steaming pot on the stove, left side.
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.ellipse(168, 380, 52, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d3844';
  ctx.fillRect(116, 356, 104, 26);
  ctx.fillStyle = '#544e5c';
  ctx.beginPath();
  ctx.ellipse(168, 356, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stove glow.
  ctx.fillStyle = 'rgba(255, 120, 50, 0.5)';
  ctx.beginPath();
  ctx.ellipse(168, 398, 40, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Steam curls.
  ctx.strokeStyle = 'rgba(240, 230, 220, 0.45)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(148 + i * 20, 352);
    ctx.bezierCurveTo(142 + i * 20, 332, 156 + i * 20, 322, 148 + i * 20, 306);
    ctx.stroke();
  }
  // Menu board hanging on the right post.
  ctx.fillStyle = '#2c1e14';
  ctx.fillRect(836, 210, 92, 96);
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 3;
  ctx.strokeRect(836, 210, 92, 96);
  ctx.fillStyle = '#f2d8a7';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MENU', 882, 232);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Soto 12', 882, 254);
  ctx.fillText('Nasi Goreng 15', 882, 272);
  ctx.fillText('Es Teh 5', 882, 290);
}

function drawDrawer(ctx, state) {
  const d = HOTSPOTS.find((h) => h.id === 'drawer');
  // Drawer face on the counter front.
  ctx.fillStyle = '#7a4a26';
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 3;
  ctx.strokeRect(d.x, d.y, d.w, d.h);
  if (state.drawerOpen) {
    // Open drawer: dark inside, oil bottle visible on the counter.
    ctx.fillStyle = '#1c120a';
    ctx.fillRect(d.x + 6, d.y + 6, d.w - 12, d.h - 12);
    ctx.fillStyle = '#4a7a3a';
    ctx.beginPath();
    ctx.ellipse(d.x + d.w / 2, d.y - 14, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2c4a22';
    ctx.fillRect(d.x + d.w / 2 - 6, d.y - 40, 12, 10);
    ctx.fillStyle = '#f2e3b0';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MINYAK', d.x + d.w / 2, d.y - 16);
  } else {
    // Brass knob and keyhole.
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath();
    ctx.arc(d.x + d.w / 2, d.y + d.h / 2, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241608';
    ctx.beginPath();
    ctx.arc(d.x + d.w / 2, d.y + d.h / 2 + 16, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(d.x + d.w / 2 - 2, d.y + d.h / 2 + 16, 4, 8);
  }
}

function drawBasket(ctx, state) {
  const b = HOTSPOTS.find((h) => h.id === 'basket');
  // Woven bamboo basket with krupuk and banana leaves.
  ctx.fillStyle = '#a87c3a';
  ctx.beginPath();
  ctx.moveTo(b.x, b.y + 18);
  ctx.lineTo(b.x + b.w, b.y + 18);
  ctx.lineTo(b.x + b.w - 8, b.y + b.h);
  ctx.lineTo(b.x + 8, b.y + b.h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 38, 12, 0.6)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(b.x + 4, b.y + 18 + i * 13);
    ctx.lineTo(b.x + b.w - 4, b.y + 18 + i * 13);
    ctx.stroke();
  }
  // Krupuk peeking out, and leaves.
  ctx.fillStyle = '#f2d8a7';
  for (const [kx, ky, r] of [[b.x + 24, b.y + 8, 12], [b.x + 52, b.y + 2, 14], [b.x + 80, b.y + 8, 11]]) {
    ctx.beginPath();
    ctx.arc(kx, ky, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#4a7a3a';
  ctx.beginPath();
  ctx.ellipse(b.x + 14, b.y + 16, 18, 6, -0.4, 0, Math.PI * 2);
  ctx.fill();
  if (!state.basketSearched) {
    // A glint of brass hidden among the krupuk.
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(b.x + 52, b.y + 6, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function hotspotGlow(ctx, ui, time) {
  const pulse = 0.5 + 0.3 * Math.sin(time / 350);
  for (const h of HOTSPOTS) {
    const active = ui.hover === h.id || ui.focus === h.id;
    if (!active) continue;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 215, 130, ${0.55 + pulse * 0.4})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    if (h.kind === 'circle') {
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r + 6, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);
    }
    ctx.restore();
    // Label tag above the hotspot.
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(h.label).width + 18;
    const lx = Math.max(8, Math.min(W - tw - 8, (h.kind === 'circle' ? h.x : h.x + h.w / 2) - tw / 2));
    const ly = (h.kind === 'circle' ? h.y - h.r : h.y) - 34;
    ctx.fillStyle = 'rgba(20, 12, 32, 0.92)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, tw, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#ffd98f';
    ctx.textAlign = 'center';
    ctx.fillText(h.label, lx + tw / 2, ly + 17);
  }
  // Idle hint: soft sparkles over hotspots the player has not tried yet.
  if (!ui.hover) {
    ctx.fillStyle = `rgba(255, 220, 150, ${0.25 + pulse * 0.2})`;
    for (const h of HOTSPOTS) {
      const cx = h.kind === 'circle' ? h.x : h.x + h.w / 2;
      const cy = h.kind === 'circle' ? h.y - h.r - 6 : h.y - 10;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function winBanner(ctx, state, time) {
  if (!state.won) return;
  const glow = 0.75 + 0.2 * Math.sin(time / 500);
  ctx.save();
  ctx.fillStyle = `rgba(20, 10, 4, ${0.45})`;
  ctx.fillRect(0, 0, W, SCENE_H);
  ctx.fillStyle = `rgba(255, 205, 110, ${glow})`;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PESANAN TERAKHIR SELESAI', W / 2, 190);
  ctx.fillStyle = '#ffe9b0';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Lentera menyala — Warung Senja buka lagi!', W / 2, 228);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#f2d8a7';
  ctx.fillText('Tekan R untuk bermain lagi', W / 2, 262);
  ctx.restore();
}

export function drawScene(ctx, state, ui, time) {
  ctx.clearRect(0, 0, W, H);
  skyGradient(ctx);
  stars(ctx, time);
  settingSun(ctx);
  distantRoofs(ctx);
  banyanTree(ctx);
  stringLights(ctx, state.lit, time);
  awning(ctx);
  drawCharacter(ctx, state, time);
  drawCounter(ctx, state);
  drawDrawer(ctx, state);
  drawBasket(ctx, state);
  drawLantern(ctx, state, time);
  // Warm light spill across the counter once the lantern is lit.
  if (state.lit) {
    const g = ctx.createRadialGradient(480, 200, 10, 480, 200, 320);
    g.addColorStop(0, 'rgba(255, 200, 110, 0.22)');
    g.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(120, 120, 720, 340);
  }
  hotspotGlow(ctx, ui, time);
  winBanner(ctx, state, time);
}

// The inventory strip: two slots at the bottom of the screen. Empty
// slots read as waiting places; collected objects draw as small painted
// icons with their names. Clicking a slot selects the object.

import { inventoryList } from './state.js';

export const STRIP = { x: 24, y: 566, w: 912, h: 62 };
const SLOT = { w: 200, h: 48 };

export function slotRect(index) {
  return {
    x: STRIP.x + 130 + index * (SLOT.w + 16),
    y: STRIP.y + 7,
    w: SLOT.w,
    h: SLOT.h,
  };
}

export function drawKeyIcon(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(6, 3);
  ctx.lineTo(20, 14);
  ctx.moveTo(15, 9);
  ctx.lineTo(18, 13);
  ctx.moveTo(18, 12);
  ctx.lineTo(21, 16);
  ctx.stroke();
  ctx.restore();
}

export function drawOilIcon(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Squat green bottle with a neck and a label.
  ctx.fillStyle = '#4a7a3a';
  ctx.beginPath();
  ctx.moveTo(-8, -14);
  ctx.lineTo(8, -14);
  ctx.lineTo(11, 0);
  ctx.lineTo(9, 14);
  ctx.lineTo(-9, 14);
  ctx.lineTo(-11, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c4a22';
  ctx.fillRect(-4, -20, 8, 7);
  ctx.fillStyle = '#f2e3b0';
  ctx.fillRect(-8, -4, 16, 10);
  ctx.fillStyle = '#7a4a26';
  ctx.font = 'bold 7px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', 0, 4);
  ctx.restore();
}

export function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#1c1426';
  ctx.beginPath();
  ctx.roundRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h, 10);
  ctx.fill();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', STRIP.x + 14, STRIP.y + 38);
  const items = inventoryList(state);
  for (let i = 0; i < 2; i++) {
    const r = slotRect(i);
    const item = items[i];
    const selected = item && state.selectedItem === item.id;
    ctx.fillStyle = selected ? '#4a3416' : '#2c2138';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd76a' : '#6b5636';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    if (item) {
      if (item.id === 'key') drawKeyIcon(ctx, r.x + 26, r.y + 24, 1.1);
      if (item.id === 'oil') drawOilIcon(ctx, r.x + 26, r.y + 24, 1.1);
      ctx.fillStyle = '#f5e6c8';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillText(item.name, r.x + 52, r.y + 21);
      ctx.fillStyle = '#b09a70';
      ctx.font = '11px Georgia, serif';
      ctx.fillText(selected ? 'dipilih — klik lentera' : 'klik untuk memilih', r.x + 52, r.y + 38);
    } else {
      ctx.fillStyle = '#6b5a44';
      ctx.font = 'italic 13px Georgia, serif';
      ctx.fillText('— kosong —', r.x + 52, r.y + 30);
    }
  }
  ctx.fillStyle = '#8a7a5c';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Klik hotspot • 1/2/3 pilih hotspot • R mulai lagi', STRIP.x + STRIP.w - 12, STRIP.y + 38);
  ctx.restore();
}

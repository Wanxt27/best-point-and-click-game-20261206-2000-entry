// Mouse and keyboard input: hover glow, click hotspots and inventory
// slots, keyboard play (1/2/3, Tab, Enter, R, Escape).

import { HOTSPOTS, activateHotspot, activateItem, inventoryList, restart } from './state.js';
import { slotRect } from './inventory.js';

export function hotspotAt(state, x, y) {
  for (const h of HOTSPOTS) {
    if (h.kind === 'circle') {
      const dx = x - h.x;
      const dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) return h.id;
    } else if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      return h.id;
    }
  }
  return null;
}

export function itemAt(state, x, y) {
  const items = inventoryList(state);
  for (let i = 0; i < items.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return items[i].id;
  }
  return null;
}

export function attachInput(canvas, state, ui, onChange) {
  const toLogical = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 960,
      y: ((event.clientY - rect.top) / rect.height) * 640,
    };
  };

  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = toLogical(event);
    ui.hover = hotspotAt(state, x, y) ?? itemAt(state, x, y);
    canvas.style.cursor = ui.hover ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    ui.hover = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', (event) => {
    const { x, y } = toLogical(event);
    const hotspot = hotspotAt(state, x, y);
    if (hotspot) {
      activateHotspot(state, hotspot);
      onChange();
      return;
    }
    const item = itemAt(state, x, y);
    if (item) {
      activateItem(state, item);
      onChange();
      return;
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === '1' || event.key === '2' || event.key === '3') {
      const id = HOTSPOTS[Number(event.key) - 1].id;
      ui.focus = id;
      activateHotspot(state, id);
      onChange();
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const current = HOTSPOTS.findIndex((h) => h.id === ui.focus);
      ui.focus = HOTSPOTS[(current + 1) % HOTSPOTS.length].id;
      onChange();
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && ui.focus) {
      event.preventDefault();
      activateHotspot(state, ui.focus);
      onChange();
      return;
    }
    if (event.key === 'Escape') {
      state.selectedItem = null;
      ui.focus = null;
      onChange();
      return;
    }
    if (event.key === 'r' || event.key === 'R') {
      restart(state);
      ui.focus = null;
      onChange();
    }
  });
}

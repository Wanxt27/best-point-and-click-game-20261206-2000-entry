// Screenshot presets: deterministic game states for the four renders
// the entry hands in, reached through the same state the player reaches
// by playing (?shot=1..4). Shot 1 opening, shot 2 a dialogue line open,
// shot 3 the inventory holding both objects, shot 4 the solved ending.

import { say, setObjective } from './state.js';

export function applyShot(state, shot) {
  if (shot === '2') {
    // Mid-game: the lantern has been tried, the key found, dialogue open.
    state.talkedLantern = true;
    state.hasKey = true;
    state.basketSearched = true;
    say(state, 'Mbah Sari', 'Lentera ini mati karena kehabisan minyak. Minyaknya kusimpan di laci — dan lacinya terkunci.');
    setObjective(state, 'Buka laci kayu itu dengan kunci kuningan.');
    return;
  }
  if (shot === '3') {
    // Both objects collected: key from the basket, oil from the drawer.
    state.talkedLantern = true;
    state.hasKey = true;
    state.basketSearched = true;
    state.drawerOpen = true;
    state.hasOil = true;
    state.selectedItem = 'oil';
    say(state, 'Mbah Sari', 'Minyak tanah ada di laci itu. Ambil dulu, Nak. Lalu pilih botolnya dan sentuh lentera.');
    setObjective(state, 'Minyak tanah didapat. Pilih botolnya di inventory, lalu klik lentera.');
    return;
  }
  if (shot === '4') {
    // Solved: the lantern burns, the last order is finished.
    state.talkedLantern = true;
    state.hasKey = true;
    state.basketSearched = true;
    state.drawerOpen = true;
    state.hasOil = true;
    state.lit = true;
    state.won = true;
    say(state, 'Mbah Sari', 'Terang! Terang lagi! Pesanan terakhir bisa dimasak — warung ini buka lagi, Nak. Terima kasih!');
    setObjective(state, 'Pesanan terakhir selesai — Warung Senja buka lagi!');
  }
}

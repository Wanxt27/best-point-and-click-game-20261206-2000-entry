// Game state and the puzzle chain for Warung Senja.
//
// One scene, three hotspots, two inventory objects, one puzzle:
// the hanging lantern is dark. Find the brass key in the bamboo
// basket, open the locked drawer, take the kerosene oil, then use
// the oil on the lantern to light it and finish the last order.

export const HOTSPOTS = [
  { id: 'lantern', label: 'Lentera Tua', kind: 'circle', x: 480, y: 188, r: 62 },
  { id: 'drawer', label: 'Laci Kayu', kind: 'rect', x: 246, y: 398, w: 128, h: 74 },
  { id: 'basket', label: 'Keranjang Bambu', kind: 'rect', x: 726, y: 372, w: 104, h: 72 },
];

export const ITEMS = {
  key: { id: 'key', name: 'Kunci Kuningan', hint: 'Kunci kecil berkarat — pas untuk laci.' },
  oil: { id: 'oil', name: 'Minyak Tanah', hint: 'Botol minyak tanah, masih setengah penuh.' },
};

export function freshState() {
  return {
    talkedLantern: false,
    hasKey: false,
    basketSearched: false,
    drawerOpen: false,
    hasOil: false,
    selectedItem: null, // 'key' | 'oil' | null
    lit: false,
    won: false,
    // Dialogue currently shown: { speaker, text }.
    dialogue: {
      speaker: 'Mbah Sari',
      text: 'Selamat datang di Warung Senja, Nak. Tapi lentera kami mati... gelap begini, siapa yang mau mampir?',
    },
    objective: 'Cari cara untuk menyalakan lentera.',
    moves: 0,
  };
}

// Say a line. Mbah Sari remembers what the player has done: lines
// below change with the flags, so the same hotspot answers differently
// as the story advances.
export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function setObjective(state, text) {
  state.objective = text;
}

function lanternLine(state) {
  if (state.lit) return 'Terang lagi! Warung Senja hidup kembali, Nak.';
  if (state.hasOil && state.selectedItem === 'oil') {
    return 'Minyaknya dituang... sekarang nyalakan, Nak!';
  }
  if (state.hasOil) return 'Lampunya butuh minyak — dan minyaknya sudah di tanganmu. Pilih botolnya di bawah, lalu sentuh lentera.';
  if (state.drawerOpen) return 'Minyak tanah ada di laci itu. Ambil dulu, Nak.';
  if (state.hasKey) return 'Lentera ini mati karena kehabisan minyak. Minyaknya kusimpan di laci — dan lacinya terkunci.';
  return 'Lampunya mati, Nak. Sudah tiga malam warung ini gelap. Minyak tanahnya entah di mana.';
}

function basketLine(state) {
  if (!state.basketSearched) return 'Di dasar keranjang... ada kunci kuningan! Pasti kunci laci itu.';
  return 'Keranjangnya tinggal krupuk dan daun pisang. Kuncinya sudah kau ambil.';
}

function drawerLine(state) {
  if (state.drawerOpen) return 'Laci sudah terbuka. Botol minyak tanahnya ada di situ.';
  if (!state.hasKey) return 'Terkunci rapat. Gembok kecil ini minta kunci kuningan.';
  return 'Kuncinya cocok! Di dalam laci: botol minyak tanah.';
}

export function inventoryList(state) {
  const list = [];
  if (state.hasKey) list.push(ITEMS.key);
  if (state.hasOil) list.push(ITEMS.oil);
  return list;
}

// Activate a hotspot. Returns true when the click did something.
export function activateHotspot(state, id) {
  state.moves += 1;
  if (id === 'lantern') {
    state.talkedLantern = true;
    if (state.lit) {
      say(state, 'Mbah Sari', lanternLine(state));
      return true;
    }
    if (state.hasOil && state.selectedItem === 'oil') {
      state.lit = true;
      state.won = true;
      state.selectedItem = null;
      say(state, 'Mbah Sari', 'Terang! Terang lagi! Pesanan terakhir bisa dimasak — warung ini buka lagi, Nak. Terima kasih!');
      setObjective(state, 'Pesanan terakhir selesai — Warung Senja buka lagi!');
      return true;
    }
    say(state, 'Mbah Sari', lanternLine(state));
    if (!state.hasOil && !state.hasKey) setObjective(state, 'Lentera kehabisan minyak. Cari minyak tanah di sekitar warung.');
    if (state.hasKey && !state.drawerOpen) setObjective(state, 'Buka laci kayu itu dengan kunci kuningan.');
    if (state.hasOil && state.selectedItem !== 'oil') setObjective(state, 'Pilih botol minyak di inventory, lalu klik lentera.');
    return true;
  }
  if (id === 'basket') {
    if (!state.basketSearched) {
      // Say the find line BEFORE setting the flag: basketLine reads it.
      say(state, 'Kamu', 'Di dasar keranjang... ada kunci kuningan! Pasti kunci laci itu.');
      state.basketSearched = true;
      state.hasKey = true;
      setObjective(state, 'Kunci kuningan didapat. Coba buka laci kayu di bawah meja.');
    } else {
      say(state, 'Kamu', basketLine(state));
    }
    return true;
  }
  if (id === 'drawer') {
    if (state.drawerOpen) {
      say(state, 'Mbah Sari', drawerLine(state));
      return true;
    }
    if (!state.hasKey) {
      say(state, 'Mbah Sari', drawerLine(state));
      setObjective(state, 'Laci terkunci. Cari kuncinya di sekitar warung.');
      return true;
    }
    // Say the unlock line BEFORE opening the drawer: drawerLine reads it.
    say(state, 'Mbah Sari', 'Kuncinya cocok! Di dalam laci: botol minyak tanah.');
    state.drawerOpen = true;
    state.hasOil = true;
    setObjective(state, 'Minyak tanah didapat. Pilih botolnya di inventory, lalu klik lentera.');
    return true;
  }
  return false;
}

// Click an inventory slot. Selecting the oil arms it for the lantern;
// selecting the key just reminds the player what it opens.
export function activateItem(state, itemId) {
  state.moves += 1;
  if (itemId === 'oil') {
    state.selectedItem = state.selectedItem === 'oil' ? null : 'oil';
    if (state.selectedItem === 'oil') {
      say(state, 'Kamu', 'Botol minyak tanah dipilih. Sekarang klik lentera untuk menuangnya.');
    } else {
      say(state, 'Kamu', 'Botol minyak disimpan lagi.');
    }
    return true;
  }
  if (itemId === 'key') {
    state.selectedItem = state.selectedItem === 'key' ? null : 'key';
    say(state, 'Kamu', state.drawerOpen
      ? 'Kunci kuningan — sudah membuka laci. Tugasnya selesai.'
      : 'Kunci kuningan — pasti untuk laci kayu di bawah meja.');
    return true;
  }
  return false;
}

export function restart(state) {
  const fresh = freshState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

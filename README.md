[![Make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Wanxt27/best-point-and-click-game-20261206-2000-entry/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Wanxt27/best-point-and-click-game-20261206-2000-entry/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# Warung Senja — Pesanan Terakhir

A point and click game for the [Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000) bounty on make.fun.

Dusk has fallen over a small Indonesian food stall. The hanging lantern is dark, the last customer is waiting, and Mbah Sari the stall owner cannot cook in the dark. Find the brass key, open the locked drawer, take the kerosene oil, and light the lantern — so the last order can be served and Warung Senja opens again.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static HTTP server). No network needed; the whole scene is painted procedurally on canvas.

- **Click** the three hotspots: the old lantern, the wooden drawer, and the bamboo basket. Hovering one shows its name; the cursor turns into a pointer.
- **Dialogue** advances with every click — Mbah Sari remembers what you have done, so the same hotspot answers differently as the story moves on.
- **Inventory** (bottom strip) holds two objects: the brass key and the kerosene oil. Click an object to select it.
- **Puzzle chain:** search the basket to find the brass key → unlock the drawer with it → take the kerosene oil → select the oil in the inventory → click the lantern to light it and finish the last order.
- **Keyboard:** `1`/`2`/`3` activate the hotspots, `Tab` cycles them, `Enter` activates the focused one, `Esc` deselects, `R` restarts.

## Files

- `game/index.html` — the page; loads the game from `game/src/`.
- `game/src/main.js` — entry point, canvas setup, render loop.
- `game/src/state.js` — game state, the puzzle chain, and the dialogue lines.
- `game/src/scene.js` — the painted dusk scene: sky, stall, lantern, Mbah Sari.
- `game/src/dialogue.js` — the dialogue box and objective hint.
- `game/src/inventory.js` — the inventory strip and the key/oil icons.
- `game/src/input.js` — mouse and keyboard input, hotspot hit-testing.
- `game/src/shots.js` — deterministic states for the four screenshots.
- `screenshots/` — four real renders of the game: opening, dialogue, inventory with both objects, win state.
- `main.ts` — the entry program: copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see `LICENSE`.

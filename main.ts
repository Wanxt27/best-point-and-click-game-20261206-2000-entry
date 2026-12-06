// Warung Senja — entry program (make.fun program/v1).
//
// Copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from the
// vendored kit library. Node 22 standard library only.
//
// The output directory itself is never removed: only the three entries
// this program owns (game/, screenshots/, dossier.json) are cleared
// before each run, so repeated runs write byte-identical output.

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
} as const;

function clearOwnedEntries(dir: string): void {
  for (const name of ['game', 'screenshots', 'dossier.json']) {
    const target = join(dir, name);
    if (existsSync(target)) {
      rmSync(target, { recursive: true, force: true });
    }
  }
}

function copyTree(source: string, target: string): void {
  const stat = statSync(source);
  if (!stat.isDirectory()) {
    throw new Error(`expected a directory to copy: ${source}`);
  }
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

function verifyOutput(dir: string): void {
  const indexPath = join(dir, 'game', 'index.html');
  const dossierPath = join(dir, 'dossier.json');
  if (!existsSync(indexPath)) throw new Error('verification failed: /output/game/index.html missing');
  const dossierText = readFileSync(dossierPath, 'utf8');
  const dossier = JSON.parse(dossierText) as { schema?: unknown };
  if (dossier.schema !== 'makefun/dossier/v1') {
    throw new Error('verification failed: dossier.json is not a makefun/dossier/v1 dossier');
  }
  const indexBytes = statSync(indexPath).size;
  const dossierBytes = statSync(dossierPath).size;
  console.log(`Warung Senja: game/index.html ${indexBytes} bytes, dossier.json ${dossierBytes} bytes, written to ${dir}`);
}

function main(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!statSync(gameDir).isDirectory()) throw new Error('game/ is missing from the repository');
  if (!statSync(shotsDir).isDirectory()) throw new Error('screenshots/ is missing from the repository');

  mkdirSync(OUTPUT_DIR, { recursive: true });
  clearOwnedEntries(OUTPUT_DIR);
  copyTree(gameDir, join(OUTPUT_DIR, 'game'));
  copyTree(shotsDir, join(OUTPUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);
  verifyOutput(OUTPUT_DIR);
}

main();

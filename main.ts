// Lantern Coast — hand-in program (Node 22).
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json there with the kit's buildDossier,
// under this competition's caps. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing beside main.ts — nothing to hand in.');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('main.ts: dossier.json written to ' + outDir);

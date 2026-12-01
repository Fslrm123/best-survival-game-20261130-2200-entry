// EMBER ISLE hand-in program (Node 22, standard library only).
//
// The game itself is plain static files under game/ (an index.html plus ES modules, no network,
// no build step). This program is only the courier: it copies game/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there, using the kit's vendored
// buildDossier so the bytes match what the scorer rebuilds. Paths resolve from this module's own
// location, never from the working directory, so the grader can run it from anywhere.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

/** The directory this file lives in: the repository root, wherever the grader mounts it. */
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

/** Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else. */
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The scorer's caps, passed through so this program refuses exactly what the scorer refuses. */
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
  const shotsSource = join(repoRoot, 'screenshots');
  const shotsTarget = join(outputDir, 'screenshots');
  mkdirSync(shotsTarget, { recursive: true });
  if (existsSync(shotsSource)) cpSync(shotsSource, shotsTarget, { recursive: true });
}

function writeDossier(): void {
  try {
    writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    // A refusal is the entry's fault, not a crash: say what the dossier builder objected to and
    // fail the run so a local check surfaces it before anything is submitted.
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  }
}

copyEntry();
writeDossier();

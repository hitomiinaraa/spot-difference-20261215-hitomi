// Handed in with a quiet gallery note: pause, breathe, and let the pairs confess slowly.
// Second Glance - hand-in program (Node 22, standard library only).
//
// The game is the static site under game/ beside this file: open
// game/index.html through any static server and it plays offline, with no
// network request, no build step and no installed packages. This program
// copies game/ and screenshots/ into the output directory (MAKEFUN_OUTPUT_DIR
// locally, /output in the grader) and writes dossier.json there using the
// vendored make.fun library, under the same caps the scorer applies.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty: at most four screenshots of 256 KiB
// each, a game tree of at most 993 entries and 48 MiB, paths up to 1000
// bytes, and a 160 KiB cap on the dossier's source text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function countTree(root: string): { entries: number; bytes: number } {
  let entries = 0;
  let bytes = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      entries += 1;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile()) bytes += statSync(path).size;
    }
  };
  walk(root);
  return { entries, bytes };
}

// A plain-language preflight so a refused hand-in says exactly what to fix,
// instead of leaving the maker to guess from a single library error.
function preflightProblems(): string[] {
  const problems: string[] = [];
  const gameDir = join(here, 'game');
  const shotsDir = join(here, 'screenshots');

  if (!existsSync(join(gameDir, 'index.html'))) {
    problems.push('game/index.html is missing: the page a browser opens must sit at the root of game/.');
  } else {
    const tree = countTree(gameDir);
    if (tree.entries > caps.game_max_files) {
      problems.push(`game/ holds ${tree.entries} files and directories; the cap is ${caps.game_max_files}.`);
    }
    if (tree.bytes > caps.game_max_bytes) {
      problems.push(`game/ weighs ${tree.bytes} bytes; the cap is ${caps.game_max_bytes}.`);
    }
  }

  if (!existsSync(shotsDir)) {
    problems.push('screenshots/ is missing: it should hold 3 or 4 PNG or JPEG renders of the game.');
  } else {
    const shots = readdirSync(shotsDir)
      .filter((name) => !name.startsWith('.'))
      .sort();
    if (shots.length < 3 || shots.length > caps.screenshots.max) {
      problems.push(`screenshots/ holds ${shots.length} images (${shots.join(', ') || 'none'}); it must hold 3 or ${caps.screenshots.max}.`);
    }
    for (const name of shots) {
      const bytes = statSync(join(shotsDir, name)).size;
      if (bytes > caps.screenshots.max_bytes) {
        problems.push(`screenshots/${name} is ${bytes} bytes; each screenshot may be at most ${caps.screenshots.max_bytes}.`);
      }
      if (!/\.(png|jpe?g)$/i.test(name)) {
        problems.push(`screenshots/${name} is not named as a PNG or JPEG image.`);
      }
    }
  }
  return problems;
}

const problems = preflightProblems();
if (problems.length > 0) {
  console.error('main.ts: this entry would be refused; nothing was handed in.');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exitCode = 1;
} else {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
  try {
    const dossier = buildDossier(outputDir, caps);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    console.log(`Second Glance handed in: game/, screenshots/ and dossier.json (${Buffer.byteLength(dossier)} bytes) written to ${outputDir}`);
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error('main.ts: the dossier library refused this entry; no dossier.json was written.');
    console.error(`  ${error.message}`);
    console.error('Check the screenshot sizes and count, the game/ tree size, and that every file the page loads lives inside game/.');
    process.exitCode = 1;
  }
}

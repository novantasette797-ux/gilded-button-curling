import { cp, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

// Give the contest runner's destination priority over the local override.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';

// A new build may start with none of the parent directories in place.
await mkdir(outputDir, { recursive: true });

// Resolve both source trees beside this module so the launch directory can vary.
const game = new URL('./game/', import.meta.url);
const screenshots = new URL('./screenshots/', import.meta.url);

// Preserve the directory names that the dossier builder scans.
await cp(game, join(outputDir, 'game'), { recursive: true });
await cp(screenshots, join(outputDir, 'screenshots'), { recursive: true });

// Apply the submission limits to the staged copies once both transfers finish.
const dossier = await buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

// Indent the report so individual entries are easy to inspect.
const report = JSON.stringify(dossier, null, 2);
await writeFile(join(outputDir, 'dossier.json'), report + '\n', 'utf8');

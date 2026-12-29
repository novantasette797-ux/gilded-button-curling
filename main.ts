import { cp, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

// Let the contest runner choose the destination ahead of the local override.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';

// A clean runner may have none of the parent directories yet.
await mkdir(outputDir, { recursive: true });

// Anchor sources to this module so launching from another directory works too.
const game = new URL('./game/', import.meta.url);
const screenshots = new URL('./screenshots/', import.meta.url);

// Preserve the relative paths used by the game and the screenshot gallery.
await cp(game, join(outputDir, 'game'), { recursive: true });
await cp(screenshots, join(outputDir, 'screenshots'), { recursive: true });

// Inspect the staged copies with the entry's text, image and game budgets.
const dossier = await buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144
  },
  game_max_files: 993,
  game_max_bytes: 50331648
});

// Keep the report beside the folders it describes for easy inspection.
await writeFile(join(outputDir, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');

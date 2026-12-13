/**
 * Saltbell Ledger - A polished 2D fishing simulation game featuring a bright flooded bell-tower lake,
 * three unique fishing spots, dawn-to-dusk clock, twelve species with realistic art and patterns,
 * read-the-fish tension fights, day ledger, and tackle shop.
 */

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { rmSync, mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-game.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Clean previous copies there first
mkdirSync(outputDir, { recursive: true });
rmSync(join(outputDir, 'game'), { recursive: true, force: true });
rmSync(join(outputDir, 'screenshots'), { recursive: true, force: true });
rmSync(join(outputDir, 'dossier.json'), { force: true });

// Copy game/ and screenshots/ from beside itself (anchored to import.meta.url, never cwd)
cpSync(join(__dirname, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(__dirname, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

// Write dossier.json via buildDossier from ./vendor/makefun-game.ts with required caps
const dossierBytes = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});

writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
console.log('Successfully generated dossier.json and copied game/ and screenshots/ to', outputDir);

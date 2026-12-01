// Entrypoint contract: read MAKEFUN_OUTPUT_DIR (or /output), copy game/ and screenshots/,
// write dossier.json, normalize copied modes to 0644/0755, and never chmod the output directory itself.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, chmodSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), buildDossier(out, CAPS));

// Normalize copied files and child directories. Never change the output directory itself.
function normalizeTree(dir: string): void {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) {
      normalizeTree(path);
      try { chmodSync(path, 0o755); } catch { /* best effort in restricted filesystems */ }
    } else {
      try { chmodSync(path, 0o644); } catch { /* best effort in restricted filesystems */ }
    }
  }
}
normalizeTree(out);

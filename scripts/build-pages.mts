#!/usr/bin/env node
/**
 * @file scripts/build-pages.mts
 * @description Exports the static GitHub Pages bundle for
 * `https://awesome-os.github.io/cap-showcase-games/` (`index.html`, `.nojekyll`,
 * and `games/*.html`).
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listShowcaseGames, renderShowcaseLauncherHtml } from '../src/index.mts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'dist', 'pages');
const outGamesDir = join(outDir, 'games');
mkdirSync(outGamesDir, { recursive: true });

const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8')) as {
  version?: string;
};

const games = listShowcaseGames();
for (const game of games) {
  copyFileSync(join(root, 'games', game.fileName), join(outGamesDir, game.fileName));
}

const indexHtml = renderShowcaseLauncherHtml({
  gamesBaseUrl: './games',
  version: manifest.version,
});

writeFileSync(join(outDir, '.nojekyll'), '', 'utf8');
writeFileSync(join(outDir, 'index.html'), indexHtml, 'utf8');

console.log(
  JSON.stringify({
    ok: true,
    outDir,
    gamesCopied: games.map((g) => g.fileName),
  }),
);

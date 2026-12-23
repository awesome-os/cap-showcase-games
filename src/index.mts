/**
 * @file src/index.mts
 * @description Awesome-OS Showcase Games catalog, HTML loader, and dark-glass launcher renderer.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export type ShowcaseGameId = 'kraken-barrel-3d' | 'cozy-village' | 'sky-drift';

export interface ShowcaseGameEntry {
  readonly id: ShowcaseGameId;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly engine: string;
  readonly controls: string;
  readonly fileName: string;
  readonly relativePath: string;
  readonly accent: string;
  readonly tags: readonly string[];
}

export interface ShowcaseLauncherOptions {
  readonly title?: string;
  readonly subtitle?: string;
  readonly gamesBaseUrl?: string;
  readonly version?: string;
}

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const gamesDir = join(rootDir, 'games');

const SHOWCASE_GAMES: readonly ShowcaseGameEntry[] = Object.freeze([
  Object.freeze({
    id: 'kraken-barrel-3d',
    title: 'Kraken Barrel 3D',
    subtitle: '3D Pirate Wave Runner',
    description:
      'Carve across stormy 3D ocean swells in a pirate barrel, dodge kraken tentacles and sea mines, and chain wave-boost combos at 60 FPS.',
    engine: 'Three.js / WebGL',
    controls: 'Arrow Keys / WASD / Touch',
    fileName: 'kraken-barrel-3d.html',
    relativePath: 'games/kraken-barrel-3d.html',
    accent: '#38bdf8',
    tags: Object.freeze(['3D', 'WebGL', 'Arcade', 'Wave Runner']),
  }),
  Object.freeze({
    id: 'cozy-village',
    title: 'Cozy Village',
    subtitle: 'Living Isometric Diorama',
    description:
      'Explore an interactive day-to-night isometric village with wandering townsfolk, glowing lanterns, drifting clouds, and gentle ambient life.',
    engine: 'HTML5 2D Canvas',
    controls: 'Pointer Click / Time-of-Day Toggles',
    fileName: 'cozy-village.html',
    relativePath: 'games/cozy-village.html',
    accent: '#f59e0b',
    tags: Object.freeze(['Isometric', 'Sandbox', 'Diorama', 'Relaxing']),
  }),
  Object.freeze({
    id: 'sky-drift',
    title: 'Sky Drift',
    subtitle: 'Alpine Glider',
    description:
      'Soar through sunlit alpine ridges, ride thermal updrafts, thread glowing rings, and chase high-altitude glide streaks.',
    engine: 'HTML5 2D Canvas',
    controls: 'Pointer / Arrow Keys / Space',
    fileName: 'sky-drift.html',
    relativePath: 'games/sky-drift.html',
    accent: '#a78bfa',
    tags: Object.freeze(['Arcade', 'Glider', 'Endless', 'High Score']),
  }),
]);

export function listShowcaseGames(): readonly ShowcaseGameEntry[] {
  return SHOWCASE_GAMES.map((game) => ({
    ...game,
    tags: [...game.tags],
  }));
}

export function getShowcaseGame(id: ShowcaseGameId): ShowcaseGameEntry {
  const found = SHOWCASE_GAMES.find((game) => game.id === id);
  if (!found) {
    throw new RangeError(`Unknown showcase game id: "${String(id)}"`);
  }
  return { ...found, tags: [...found.tags] };
}

export function getShowcaseGameHtml(id: ShowcaseGameId): string {
  const entry = getShowcaseGame(id);
  return readFileSync(join(gamesDir, entry.fileName), 'utf8');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeBaseUrl(baseUrl: string): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return './games';
  return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}

export function renderShowcaseLauncherHtml(
  options: ShowcaseLauncherOptions = {},
): string {
  const title = options.title ?? 'Awesome-OS Showcase Games';
  const subtitle =
    options.subtitle ??
    'Self-contained WebGL & HTML5 Canvas showcase experiences running natively on Awesome-OS GPU surfaces.';
  const gamesBaseUrl = normalizeBaseUrl(options.gamesBaseUrl ?? './games');
  const versionBadge = options.version
    ? `<span class="badge badge-mono">${escapeHtml(options.version)}</span>`
    : '';

  const cardsHtml = SHOWCASE_GAMES.map((game) => {
    const href = `${gamesBaseUrl}/${game.fileName}`;
    const tagsHtml = game.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');
    return `      <article class="card" style="--accent: ${escapeHtml(game.accent)}">
        <div class="card-glow"></div>
        <div class="card-top">
          <span class="engine-pill">${escapeHtml(game.engine)}</span>
          <span class="game-id">${escapeHtml(game.id)}</span>
        </div>
        <h2>${escapeHtml(game.title)}</h2>
        <p class="card-sub">${escapeHtml(game.subtitle)}</p>
        <p class="card-desc">${escapeHtml(game.description)}</p>
        <div class="tags">${tagsHtml}</div>
        <div class="card-footer">
          <span class="controls">Controls: ${escapeHtml(game.controls)}</span>
          <a class="play-btn" href="${escapeHtml(href)}">Play Now &rarr;</a>
        </div>
      </article>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root {
      color-scheme: dark;
      --bg-0: #050914;
      --bg-1: #0b1326;
      --glass: rgba(15, 23, 42, 0.58);
      --glass-border: rgba(148, 163, 184, 0.22);
      --text-primary: #f8fafc;
      --text-secondary: #94a3b8;
      --cyan: #38bdf8;
      --violet: #a78bfa;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      color: var(--text-primary);
      background:
        radial-gradient(900px 520px at 12% -10%, rgba(56, 189, 248, 0.22), transparent 60%),
        radial-gradient(800px 480px at 88% 8%, rgba(167, 139, 250, 0.18), transparent 62%),
        linear-gradient(160deg, var(--bg-0) 0%, var(--bg-1) 100%);
    }
    .shell {
      max-width: 1168px;
      margin: 0 auto;
      padding: 40px 24px 64px;
    }
    header.hero {
      background: var(--glass);
      border: 1px solid var(--glass-border);
      border-radius: 22px;
      padding: 32px 36px;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      box-shadow: 0 24px 60px rgba(2, 6, 23, 0.55);
      margin-bottom: 28px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }
    .eyebrow {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: var(--cyan);
      margin-bottom: 8px;
    }
    h1 {
      font-size: clamp(26px, 4vw, 38px);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.1;
      margin-bottom: 10px;
    }
    .hero-sub {
      color: var(--text-secondary);
      font-size: 15px;
      max-width: 640px;
      line-height: 1.55;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }
    .badge {
      padding: 7px 13px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #e0f2fe;
    }
    .badge-mono {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      background: rgba(148, 163, 184, 0.12);
      border-color: rgba(148, 163, 184, 0.28);
      color: #cbd5e1;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 22px;
    }
    .card {
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: var(--glass);
      border: 1px solid var(--glass-border);
      border-radius: 20px;
      padding: 24px;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      box-shadow: 0 18px 44px rgba(2, 6, 23, 0.45);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: var(--accent);
      box-shadow: 0 24px 54px rgba(2, 6, 23, 0.65);
    }
    .card-glow {
      position: absolute;
      inset: 0 0 auto 0;
      height: 3px;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
      opacity: 0.9;
    }
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
    }
    .engine-pill {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: var(--accent);
    }
    .game-id {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 11px;
      color: var(--text-secondary);
    }
    h2 {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.02em;
      margin-bottom: 4px;
    }
    .card-sub {
      font-size: 13px;
      font-weight: 600;
      color: var(--accent);
      margin-bottom: 12px;
    }
    .card-desc {
      font-size: 14px;
      color: #cbd5e1;
      line-height: 1.55;
      margin-bottom: 16px;
      flex: 1;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-bottom: 18px;
    }
    .tag {
      font-size: 11px;
      font-weight: 600;
      padding: 4px 9px;
      border-radius: 8px;
      background: rgba(148, 163, 184, 0.12);
      border: 1px solid rgba(148, 163, 184, 0.2);
      color: #e2e8f0;
    }
    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-top: 14px;
      border-top: 1px solid rgba(148, 163, 184, 0.16);
    }
    .controls {
      font-size: 12px;
      color: var(--text-secondary);
    }
    .play-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      padding: 9px 16px;
      border-radius: 12px;
      background: var(--accent);
      color: #04101c;
      white-space: nowrap;
      transition: filter 0.15s ease, transform 0.15s ease;
    }
    .play-btn:hover {
      filter: brightness(1.1);
      transform: translateY(-1px);
    }
    footer.foot {
      margin-top: 32px;
      text-align: center;
      font-size: 12px;
      color: var(--text-secondary);
    }
    footer.foot a {
      color: var(--cyan);
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <awesome-os-nav active="play" src="https://awesome-os.github.io/nav.json"></awesome-os-nav>
  <main class="shell">
    <header class="hero">
      <div>
        <div class="eyebrow">io.github.awesome-os.cap-showcase-games</div>
        <h1>${escapeHtml(title)}</h1>
        <p class="hero-sub">${escapeHtml(subtitle)}</p>
      </div>
      <div class="badges">
        <span class="badge">${SHOWCASE_GAMES.length} Playable Titles</span>
        <span class="badge">Zero Dependencies</span>
        ${versionBadge}
      </div>
    </header>
    <section class="grid" aria-label="Showcase Games">
${cardsHtml}
    </section>
    <footer class="foot">
      Powered by <a href="https://github.com/awesome-os/cap-showcase-games" target="_blank" rel="noopener">Awesome-OS Showcase Games Capability</a> &middot; Apache-2.0
    </footer>
  </main>
  <script src="https://awesome-os.github.io/nav.js" defer></script>
</body>
</html>
`;
}

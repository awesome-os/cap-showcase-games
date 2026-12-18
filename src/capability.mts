/**
 * @file src/capability.mts
 * @description Native Capability entrypoint (`io.github.awesome-os.cap-showcase-games`).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getShowcaseGameHtml,
  listShowcaseGames,
  renderShowcaseLauncherHtml,
  type ShowcaseGameId,
  type ShowcaseLauncherOptions,
} from './index.mts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const capabilityManifest = JSON.parse(
  readFileSync(join(root, 'manifest.json'), 'utf8'),
) as Record<string, unknown>;

export function createShowcaseGamesCapability() {
  return {
    'games.list': () => listShowcaseGames(),
    'games.getHtml': (id: ShowcaseGameId) => getShowcaseGameHtml(id),
    'games.renderLauncher': (options?: ShowcaseLauncherOptions) =>
      renderShowcaseLauncherHtml({
        version:
          typeof capabilityManifest.version === 'string'
            ? capabilityManifest.version
            : undefined,
        ...options,
      }),
  };
}

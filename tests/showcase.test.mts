import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  getShowcaseGameHtml,
  listShowcaseGames,
  renderShowcaseLauncherHtml,
  type ShowcaseGameId,
} from '../src/index.mts';
import {
  capabilityManifest,
  createShowcaseGamesCapability,
} from '../src/capability.mts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('all showcase game HTML files exist and contain valid standalone HTML documents', () => {
  const games = listShowcaseGames();
  assert.deepEqual(
    games.map((g) => g.id),
    ['kraken-barrel-3d', 'cozy-village', 'sky-drift'],
  );

  for (const game of games) {
    const filePath = join(root, 'games', game.fileName);
    assert.ok(existsSync(filePath), `Expected ${filePath} to exist`);
    const html = getShowcaseGameHtml(game.id);
    assert.ok(html.length > 2000, `Expected ${game.fileName} to be non-trivial HTML`);
    assert.match(html, /^\s*<!doctype html>/i);
    assert.match(html, /<html\b/i);
    assert.match(html, /<\/html>\s*$/i);
    assert.match(html, /<title>.*<\/title>/is);
  }

  assert.throws(
    () => getShowcaseGameHtml('non-existent-game' as ShowcaseGameId),
    RangeError,
  );
});

test('renderShowcaseLauncherHtml produces a sleek dark-glass launcher with XSS escaping', () => {
  const html = renderShowcaseLauncherHtml({
    title: 'Awesome-OS <Arcade> Showcase',
    version: '0.0.0-t11111111.22222222.33333333.0',
  });

  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('backdrop-filter: blur(18px)'));
  assert.ok(html.includes('Awesome-OS &lt;Arcade&gt; Showcase'));
  assert.ok(!html.includes('<Arcade>'));
  assert.ok(html.includes('./games/kraken-barrel-3d.html'));
  assert.ok(html.includes('./games/cozy-village.html'));
  assert.ok(html.includes('./games/sky-drift.html'));
  assert.ok(html.includes('0.0.0-t11111111.22222222.33333333.0'));
  assert.ok(!/\bpackages?\b/i.test(html));
});

test('Native Capability facade, manifest.json, and prebuilt/manifest conform to SemVer-Triplet Algebra', () => {
  assert.equal(capabilityManifest.id, 'io.github.awesome-os.cap-showcase-games');
  assert.equal(capabilityManifest.license, 'Apache-2.0');
  assert.equal(capabilityManifest.isolation, 'section');
  assert.deepEqual(capabilityManifest.kinds, ['service']);
  assert.deepEqual(capabilityManifest.osCaps, ['OUTPUTS', 'GPU_SURFACE_EXPORT']);
  assert.deepEqual(capabilityManifest.provides, [
    'games.list',
    'games.getHtml',
    'games.renderLauncher',
  ]);
  assert.equal(capabilityManifest.prebuilt, 'prebuilt/manifest');
  assert.match(
    String(capabilityManifest.version),
    /^0\.0\.0-t[a-f0-9]{8}\.[a-f0-9]{8}\.[a-f0-9]{8}\.0$/,
  );

  const cap = createShowcaseGamesCapability();
  const listed = cap['games.list']();
  assert.equal(listed.length, 3);

  const krakenHtml = cap['games.getHtml']('kraken-barrel-3d');
  assert.ok(krakenHtml.includes('Kraken Barrel'));

  const launcherHtml = cap['games.renderLauncher']();
  assert.ok(launcherHtml.includes('Kraken Barrel 3D'));
  assert.ok(launcherHtml.includes('Cozy Village'));
  assert.ok(launcherHtml.includes('Sky Drift'));

  const prebuiltText = readFileSync(join(root, 'prebuilt', 'manifest'), 'utf8');
  assert.match(prebuiltText, /^abi=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^signature=[a-f0-9]{8}$/m);
  assert.match(prebuiltText, /^impl=[a-f0-9]{8}$/m);
});

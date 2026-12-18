# Awesome-OS Showcase Games Capability (`io.github.awesome-os.cap-showcase-games`)

Zero-dependency Awesome-OS capability bundling self-contained HTML5 Canvas and WebGL showcase games with a dark-glass launcher UI.

## Included Showcase Games

- **Kraken Barrel 3D** (`games/kraken-barrel-3d.html`) — 3D Pirate Wave Runner powered by Three.js / WebGL.
- **Cozy Village** (`games/cozy-village.html`) — Interactive living isometric village diorama.
- **Sky Drift** (`games/sky-drift.html`) — High-altitude alpine glider arcade game.

## Provided Capability Operations

- `games.list` — Returns metadata for all bundled showcase games.
- `games.getHtml` — Loads and returns the standalone HTML document for a given showcase game ID.
- `games.renderLauncher` — Generates the dark-glass showcase launcher HTML page.

## Build & Verify

```bash
npm run build:prebuilt
node scripts/build-pages.mts
npm test
```

## License

Apache-2.0 — see [LICENSE](./LICENSE).

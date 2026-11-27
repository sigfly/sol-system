# SOL — Solar System Explorer

**A standalone interactive 3D atlas of our solar system, with real date-dependent astronomical positions.** Explore the Sun, eight planets, Earth's Moon and dwarf planet Pluto using a modern WebGL 2 browser. No installation, server, account or internet connection is required to run the built application.

![SOL orbital overview](screenshots/overview.png)

## Get SOL

**[Download index.html directly](https://raw.githubusercontent.com/sigfly/sol-system/main/index.html)** and open it from the local filesystem. Alternatively download the `sol-offline` artifact from [GitHub Actions](https://github.com/sigfly/sol-system/actions/workflows/build.yml), extract it and open `index.html`. The standalone file is roughly 9 MiB; all textures, code and ephemeris coefficients are embedded. GitHub may require sign-in for Actions artifacts. The repository's root `index.html` is the tested standalone build; the editable source is under `src/`.

## Explore

- **Drag** to orbit, **scroll** or pinch to zoom. Click a body or use the searchable navigator; double-click a body or press **Fly to object** for a cinematic approach. **Track** follows the selected body at the current regional zoom level.
- **Overview**, **Ecliptic**, and **Side-on** give whole-system views; **Earth–Moon system** opens the local satellite geometry. The target labels remain selectable in true scale even if a body is smaller than one pixel.
- **Free flight**: drag to look, WASD to move, Q/E vertically, Shift for a boost, wheel for speed; Esc returns to overview. Touch devices have on-screen directional controls. H hides/restores the UI; the Show controls button also restores it. Capture PNG exports the rendered scene without UI.
- **Time**: the simulation starts at the device's current instant. Use pause, forward/reverse, speed (real time to ten years per second), direct UTC date entry, timeline, calendar increment/decrement buttons, event presets and NOW. Space toggles pause; F toggles flight. Range: 1900–2100 inclusive.
- **Display**: switch Explorer and True Scale, change the maximum radius exaggeration and quality, set night-side fill; independently enable orbit paths, lunar orbit, names, markers, ecliptic plane, grid, axes, direction arrows, measurement line, stars and atmospheric effects.
- **Telemetry**: static physical statistics, instantaneous heliocentric speed, physical Sun/Earth distances, geometric light time, and separation from any second body. All measurements are independent of visualization scale.

![Saturn and rings](screenshots/saturn.png)

## Reproduce the build

Requirements: Node.js 22+; internet for initial npm dependency installation only. The exact image assets are included in `assets/`. No raw NASA data download is required to reproduce the standard edition.

```sh
npm ci
npm test
npm run build
```

Open `dist/index.html`. The build checks SHA-256 hashes, embeds the image assets and bundles Three.js and Astronomy Engine with esbuild into a classic script. No CDN, external stylesheet, dynamic import, network fetch or web server is required at runtime. A reproducible build is pinned by `package-lock.json`.

Run the offline browser acceptance test (Chromium):

```sh
npx playwright install chromium
npm run smoke
```

`CHROMIUM_PATH` can point to a local browser executable. The smoke test intercepts and blocks HTTP/HTTPS requests, opens the file URL, checks the clock, determinism, positions, texture load, fly-to, tracking, true-scale measurements, forward/reverse rates, mobile layout and console errors, and captures PNGs under `screenshots/`. `npm test` runs independently without a browser or network. To refresh the archived NASA/JPL reference vectors, run `node tools/horizons.mjs` (requires curl and internet).

## Architecture

| Module | Purpose |
| --- | --- |
| `src/astronomy.js` | Body registry and physical constants; Astronomy Engine geometric heliocentric J2000 positions; IAU pole and spin orientation; deterministic state/velocity functions |
| `src/main.js` | Camera-relative rendering, scale and orbit geometry, clock and navigation, WebGL shaders, UI and measurements |
| `src/index.html`, `src/style.css` | Responsive navigation console and offline help |
| `assets/` | Vendored, attributed equirectangular photos and composited maps |
| `tools/build.mjs` | Verified asset embedding, code bundling, standalone HTML generation |
| `tools/horizons.mjs`, `tests/` | Independent reference retrieval, accuracy regression and offline browser checks |

All astronomical positions are double-precision AU vectors. A fixed rotation from equatorial J2000 into J2000 ecliptic followed by `(x, z, -y)` gives a right-handed, Y-up frame. Rendering is relative to the active camera target or free-flight camera, and positions are re-evaluated for the selected instant, not integrated frame by frame. A logarithmic depth buffer and distance-aware clipping permit close-ups. Relative orbital distances never change between scale modes. In Explorer mode radii are enlarged adaptively at long range, bounded by the selected maximum, and become physical near the body; in the local Earth–Moon system both radii are physical. True Scale always uses actual mean radii. Orbit paths are sampled from the same model over one orbital period (Moon relative to Earth). At rapid playback their refresh is rate-limited; paths are illustrative instantaneous orbit guides, not exact long-term closed ellipses.

## Scientific integrity

See [ACCURACY.md](ACCURACY.md) for the measured JPL Horizons comparisons, including date range and per-body errors. This is an **educational visual explorer, not a precision ephemeris, spacecraft-navigation tool, surface atlas, or eclipse path predictor.** All orbit and illumination calculations use geometric rather than apparent positions. Globe longitude alignment, spherical shapes, texture colors, static Earth clouds, Sun halo, starfield and simplified shadow/atmosphere treatment have limitations. The Solar System Scope textures are based on mission imagery and can fill unobserved regions; the Pluto grayscale map retains unmapped areas. A displayed historical event is only the astronomical configuration, not the associated spacecraft trajectory or observer's sky.

## Credits and technical lineage

SOL follows the offline, reproducible, scientific-asset-first approach of the existing [Bennu Rover](https://github.com/sigfly/bennu-rover), [Luna Moon Atlas](https://github.com/sigfly/luna-moon) and [Ares Mars Atlas](https://github.com/sigfly/ares-mars). Their README, source structure, build scripts, adaptive quality and network-blocking test patterns were examined; no existing repository was modified and no source code from those projects is copied into SOL.

Full sources and license information: [ASSETS.md](ASSETS.md). Third-party materials retain their own licenses. SOL application source is MIT-licensed. See [LICENSE](LICENSE).

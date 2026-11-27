# SOL — Ephemeris and validation report

## Model and scope

The shipped version uses [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy), `HelioVector` and `HelioState`. Positions are geometric heliocentric vectors in equatorial J2000, rotated by `Rotation_EQJ_ECL` to J2000 ecliptic, then mapped to the right-handed Three.js frame `(x, z, -y)`. Physical distances use a fixed astronomical unit of 149,597,870.7 km. The astronomical model and all telemetry use AU/km before any radius exaggeration. `RotationAxis` supplies the IAU pole orientation and prime meridian spin (including retrograde rotations). The image UV meridians are approximate, not calibrated cartographic georeferencing.

Simulation dates are stored as Unix milliseconds, interpreted as UTC and passed to Astronomy Engine's astronomical-time conversion. The engine's UT input is represented by UTC at UI precision; TT is estimated using its built-in ΔT model. Historical dates before modern UTC are proleptic UTC for convenient date entry. Calendar time is not a spacecraft-grade leap-second chronology. Geometric positions omit light-time/aberration corrections; the measured light-travel time is geometric separation divided by the speed of light.

UI time is clamped to **1900-01-01 through 2100-12-31 inclusive**. Paths use model samples over an entire body orbital period around the date; some outer-planet/Pluto orbit guide samples extend outside the UI range. They are not part of the date-range validation. This application is not an official JPL ephemeris or approved mission navigation software.

## Independent Horizons validation

On 2026-11-27, `tools/horizons.mjs` requested geometric Cartesian vectors in AU/day, with target body center, Sun center (500@10), J2000 ecliptic reference plane, and TDB epochs matching the engine's TT to within approximately 2 ms. The reference responses from [NASA/JPL Horizons API](https://ssd.jpl.nasa.gov/api/horizons.api) are archived in `tests/horizons-reference.json` (including source kernel, epoch, vector and measured error). No online query occurs during use or ordinary tests/builds.

Five sampled UTC instants: 1900-01-01 00:00, 1969-07-20 20:17, 2000-01-01 12:00, 2026-11-27 00:00 and 2100-12-31 00:00. Each of ten non-Sun bodies was compared (50 vectors). The Sun is the defined geometric origin. Values below are Euclidean heliocentric position residuals, rounded to kilometres; relative residual is the maximum fractional heliocentric radius error across the five samples.

| Body | Maximum error (km) | RMS (km) | Max relative residual |
| --- | ---: | ---: | ---: |
| Mercury | 3,851 | 2,934 | 0.00815% |
| Venus | 3,498 | 2,022 | 0.00325% |
| Earth | 2,186 | 1,164 | 0.00149% |
| Moon (heliocentric) | 2,182 | 1,164 | 0.00149% |
| Mars | 3,324 | 2,421 | 0.00144% |
| Jupiter | 28,300 | 20,448 | 0.00381% |
| Saturn | 101,963 | 66,287 | 0.00698% |
| Uranus | 180,516 | 111,236 | 0.00606% |
| Neptune | 391,186 | 310,929 | 0.00862% |
| Pluto | 312,566 | 174,629 | 0.00427% |

Earth's heliocentric residual is shared by its satellite; subtracting the Earth's vector from the Moon's in both sources gives relative Earth–Moon vector errors of 9.0, 11.9, 10.7, 12.0 and 11.3 km at those five epochs. These results demonstrate useful visualization accuracy, not a guaranteed maximum over every unsampled instant. A/JPL model differences, planet-center vs. system-barycenter distinctions and epoch assumptions contribute to differences. The regression thresholds in `tests/astronomy.test.mjs` are intentionally wider than observed maxima; they catch accidental model/reference/frame changes, not establish guaranteed ephemeris bounds.

## Physics and rendering limitations

- Mean-radius spheres approximate planets. Oblateness, terrain elevation, fine topography, gravitational light bending and individual cloud motions are not modeled. The Sun's differential rotation is simplified by the IAU nominal spin.
- Physically directed illumination uses current Sun-to-body vectors. A configurable shadow fill makes dark hemispheres navigable. Earth's cloud map is a static illustrative composite, not weather at the selected date. Earth/Moon mutual umbra/penumbra and Saturn ring/planet occlusion are approximate ray-based shading with simple apparent-Sun angular size, not radiative-transfer or geographically validated eclipse predictions.
- Saturn rings use a real-derived radial map and an equatorial plane perpendicular to Saturn's IAU pole. Ring optical properties and inner/outer limits are approximated; the fainter rings of other planets are omitted.
- The seeded starfield and procedural Sun corona are illustrative, not a measured star catalog or time-varying solar activity. Texture map longitude offsets and display colors are not precision-georeferenced.
- Pluto is a dwarf planet with genuine but incomplete grayscale New Horizons imagery. Unmapped regions are not reconstructed. Other moons, asteroids and spacecraft are intentionally omitted rather than presenting invented positions/imagery.
- Browser/GPU performance varies; quality changes mesh tessellation and pixel ratio, while GPU mipmaps choose texture LOD. Fixed 2K maps (1K Pluto; radial ring map) cap memory and keep the file compact. Cast shadows are analytic rather than expensive full-system shadow maps. No validated physical collision simulator is included; go-to performs a physical body clearance check.

## Test coverage

`npm test`: JPL regression, same-instant determinism, finite coordinates/velocities and unit poles, relative lunar vector accuracy, date limits and retrograde metadata. `npm run smoke`: file URL and no HTTP(S), all 11 actual textures load and triangles render, startup device time, frozen pause, historical events and identical same-time positions, reverse and forward rates, NOW, scale independence, Earth/Moon system, fly-to all 11 objects, high-speed tracking, free movement and compact viewport. Screenshots are browser-produced evidence, not mockups. The test environment uses Chromium software WebGL; hardware-device benchmark FPS has not been claimed.

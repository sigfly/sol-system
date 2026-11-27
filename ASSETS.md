# Scientific data, asset credits and licenses

## Astronomy and physical constants

- [Astronomy Engine](https://github.com/cosinekitty/astronomy), version 2.1.19, © Don Cross, MIT. Supplies positions, state vectors, time conversion, frame transformations and rotational axes. Engine source is bundled with license notices.
- [NASA/JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) and [API documentation](https://ssd-api.jpl.nasa.gov/doc/horizons.html). Independent numerical reference vectors, downloaded for the validation report; not a runtime service.
- [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) and [NASA Solar System](https://science.nasa.gov/solar-system/) — approximate mean radii, masses, sidereal periods, obliquities and eccentricities. Numerical metadata are rounded educational values.
- IAU Working Group on Cartographic Coordinates and Rotational Elements, [2015 report](https://astropedia.astrogeology.usgs.gov/download/Docs/WGCCRE/WGCCRE2015reprint.pdf), implemented by Astronomy Engine. Neither the orientation model nor map alignment has been independently cartographically validated in SOL.

## Global imagery

The original 2K assets from [Solar System Scope — Solar Textures](https://www.solarsystemscope.com/textures/) are vendored unmodified under **Creative Commons Attribution 4.0 International ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))**. Credit: Solar System Scope; maps are derived from NASA mission data and imagery (including Blue Marble for Earth). The provider describes color enhancement and plausible filling of uncharted areas; these maps are scientific-image-derived visualizations, not uniformly calibrated measurements. Earth cloud data are static; solar photosphere imagery is illustrative of a general Sun surface, not a date-specific observation. The renderer shades the maps according to the current Sun direction.

| Embedded file | Original Solar System Scope download |
| --- | --- |
| earth.jpg | `2k_earth_daymap.jpg` |
| earth_clouds.jpg | `2k_earth_clouds.jpg` |
| sun.jpg | `2k_sun.jpg` |
| mercury.jpg | `2k_mercury.jpg` |
| venus_atmosphere.jpg | `2k_venus_atmosphere.jpg` |
| moon.jpg | `2k_moon.jpg` |
| mars.jpg | `2k_mars.jpg` |
| jupiter.jpg | `2k_jupiter.jpg` |
| saturn.jpg | `2k_saturn.jpg` |
| saturn_ring.png | `2k_saturn_ring_alpha.png` |
| uranus.jpg | `2k_uranus.jpg` |
| neptune.jpg | `2k_neptune.jpg` |

Original download base: `https://www.solarsystemscope.com/textures/download/`. See `assets/SHA256SUMS` for exact original bytes.

**Pluto:** `pluto.jpg` is the 1024×512 grayscale thumbnail of the 2017 New Horizons global mosaic; public domain as explicitly stated by [USGS Astrogeology](https://www.usgs.gov/media/images/pluto-global-mosaic-new-horizons-july-2017). Credit NASA / Johns Hopkins University Applied Physics Laboratory / Southwest Research Institute / Lunar and Planetary Institute / New Horizons Team. [Original JPEG](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/thumbnails/image/Pluto_NewHorizons_Global_Mosaic_300m_Jul2017_1024.jpg). This real incomplete map is displayed without fabricated surface detail.

## Libraries and illustrative graphics

- [Three.js](https://github.com/mrdoob/three.js), r180, MIT, © three.js authors.
- [esbuild](https://github.com/evanw/esbuild), development bundler, MIT. [Playwright](https://github.com/microsoft/playwright), automated browser test, Apache-2.0. These are not runtime dependencies.
- SOL's illustrative random-seed stars, solar halo, simple atmosphere and geometric overlay shaders are part of the MIT-licensed source. They are **not** scientific imagery or star data.

No endorsement by NASA, JPL, USGS or any other contributor is implied. Copyright and license notices for included software and the above data credits are included in the standalone HTML. The MIT license for application source does not relicense the assets.

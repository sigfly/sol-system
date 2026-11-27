import * as A from 'astronomy-engine';

export const AU=149597870.7, DAY=86400000, LIGHT=299792.458;
export const MIN=Date.UTC(1900,0,1), MAX=Date.UTC(2100,11,31,23,59,59);
// Equatorial J2000 → ecliptic J2000 → right-handed Y-up renderer.
const eqToEcl=A.Rotation_EQJ_ECL();
export const ecliptic=v=>{const q=A.RotateVector(eqToEcl,v);return [q.x,q.z,-q.y]};
export function position(name,ms){return ecliptic(A.HelioVector(A.Body[name],new Date(ms)))}
export function orientation(name,ms){const a=A.RotationAxis(A.Body[name],new Date(ms)),ra=a.ra*Math.PI/12;const node=ecliptic(new A.Vector(-Math.sin(ra),Math.cos(ra),0,a.north.t));return {north:ecliptic(a.north),node,spin:a.spin,ra:a.ra,dec:a.dec}}
export function velocity(name,ms){const a=A.HelioState(A.Body[name],new Date(ms));return Math.hypot(a.vx,a.vy,a.vz)*AU/86400}
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const clampTime=t=>Math.max(MIN,Math.min(MAX,t));
export const bodies=[
 ['Sun','Star',695700,1.9885e30,0,25.38,7.25,0,'#ffce82','sun.jpg','The star at the centre of our solar system contains nearly all of its mass.'],
 ['Mercury','Terrestrial planet',2439.4,3.3011e23,87.969,58.646,0.034,0.2056,'#b4aba1','mercury.jpg','A cratered, airless world with extreme temperature swings.'],
 ['Venus','Terrestrial planet',6051.8,4.8675e24,224.701,-243.025,177.36,0.0068,'#dfc18c','venus_atmosphere.jpg','Sulfuric acid clouds conceal a hot, rocky surface beneath a dense atmosphere.'],
 ['Earth','Terrestrial planet',6371,5.9722e24,365.256,0.99727,23.44,0.0167,'#72b8ee','earth.jpg','Our ocean world, home to life and the only planet with a known biosphere.'],
 ['Moon','Natural satellite',1737.4,7.342e22,27.322,27.322,6.68,0.0549,'#b9b8b1','moon.jpg','Earth’s tidally locked companion, sculpted by billions of years of impacts.'],
 ['Mars','Terrestrial planet',3389.5,6.4171e23,686.98,1.02596,25.19,0.0934,'#ea936e','mars.jpg','A cold desert world with enormous volcanoes, canyons and polar caps.'],
 ['Jupiter','Gas giant',69911,1.8982e27,4332.59,0.41354,3.13,0.0489,'#e4c8ac','jupiter.jpg','The largest planet, with turbulent cloud belts and a colossal storm.'],
 ['Saturn','Gas giant',58232,5.6834e26,10759.22,0.444,26.73,0.0565,'#e8d096','saturn.jpg','A gas giant surrounded by a spectacular system of icy rings.'],
 ['Uranus','Ice giant',25362,8.6810e25,30688.5,-0.71833,97.77,0.0457,'#a2d8de','uranus.jpg','An ice giant whose rotation axis is tipped almost into its orbital plane.'],
 ['Neptune','Ice giant',24622,1.02413e26,60182,0.67125,28.32,0.0113,'#648ddc','neptune.jpg','A distant ice giant with powerful winds and a deep blue atmosphere.'],
 ['Pluto','Dwarf planet',1188.3,1.303e22,90560,-6.38723,122.53,0.2488,'#b5aaa0','pluto.jpg','A small Kuiper belt world with nitrogen ice and a heart-shaped basin. Unmapped terrain is left dark in the grayscale New Horizons mosaic.']
].map(([name,kind,radius,mass,period,rotation,tilt,ecc,color,texture,description])=>({name,kind,radius,mass,period,rotation,tilt,ecc,color,texture,description}));

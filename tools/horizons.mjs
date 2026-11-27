// Optional independent reference refresh. Requires internet access at build time.
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {MakeTime} from 'astronomy-engine';
import {bodies,position,AU} from '../src/astronomy.js';
const ids={Sun:10,Mercury:199,Venus:299,Earth:399,Moon:301,Mars:499,Jupiter:599,Saturn:699,Uranus:799,Neptune:899,Pluto:999};
const dates=['1900-01-01T00:00:00Z','1969-07-20T20:17:00Z','2000-01-01T12:00:00Z','2026-11-27T00:00:00Z','2100-12-31T00:00:00Z'];
const jds=dates.map(d=>2451545+MakeTime(new Date(d)).tt); // TT approximates TDB to <2 ms.
const samples=[];
for(const b of bodies.filter(b=>b.name!=='Sun')){
 const params=new URLSearchParams({format:'json',COMMAND:`'${ids[b.name]}'`,EPHEM_TYPE:'VECTORS',CENTER:"'500@10'",TLIST:`'${jds.join(',')}'`,OUT_UNITS:'AU-D',REF_PLANE:'ECLIPTIC',VEC_TABLE:'2',CSV_FORMAT:'YES'});
 const data=JSON.parse(execFileSync('curl',['-fsSL','--max-time','90','https://ssd.jpl.nasa.gov/api/horizons.api?'+params],{encoding:'utf8'}));
 const rows=data.result.split('$$SOE')[1]?.split('$$EOE')[0].trim().split('\n');if(!rows||rows.length!==dates.length)throw Error(data.result);
 const source=data.result.match(/Target body name:.*?\{source: (.*?)\}/)?.[1]||'Horizons';
 for(let i=0;i<dates.length;i++){const row=rows[i].split(',').map(s=>s.trim());const [x,y,z]=row.slice(2,5).map(Number);if(![x,y,z].every(Number.isFinite))throw Error(row);const reference=[x,z,-y];const actual=position(b.name,Date.parse(dates[i]));const errorKm=Math.hypot(...reference.map((q,k)=>q-actual[k]))*AU;samples.push({body:b.name,date:dates[i],jdTDB:Number(row[0]),source,reference,errorKm});}
 console.log(b.name,Math.max(...samples.filter(s=>s.body===b.name).map(s=>s.errorKm)).toFixed(0),'km max');
}
writeFileSync(new URL('../tests/horizons-reference.json',import.meta.url),JSON.stringify({retrieved:new Date().toISOString(),note:'Geometric heliocentric J2000 ecliptic coordinates in AU, transformed to X,Z,-Y renderer frame. TT used as TDB within 2 ms.',samples},null,2)+'\n');

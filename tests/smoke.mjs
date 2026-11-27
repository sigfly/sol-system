import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--no-sandbox']});
const errors=[],network=[];await mkdir(root+'screenshots',{recursive:true});
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await page.route(/^https?:/,route=>{network.push(route.request().url());return route.abort();});
const snap=()=>page.evaluate(()=>window.SOL.snapshot());const wait=ms=>page.waitForTimeout(ms);
async function screenshot(name){await wait(350);await page.screenshot({path:root+`screenshots/${name}.png`});}
async function click(sel){await page.locator(sel).click();await wait(250);}
async function fly(name){await click(`.object[data-body="${name}"]`);await click('#fly');await page.waitForFunction(n=>window.SOL.snapshot().focus===n&&window.SOL.snapshot().mode==='orbit',name,{timeout:15000});await screenshot(name.toLowerCase());}
try{
 await page.goto(pathToFileURL(root+'dist/index.html').href);await page.waitForFunction(()=>window.SOL?.snapshot().positions.Earth,{timeout:20000});await wait(1500);
 assert.ok(Math.abs((await snap()).time-Date.now())<20000);assert.equal(Object.keys((await snap()).positions).length,11);await page.waitForFunction(()=>Object.values(window.SOL.snapshot().textures).every(Boolean));assert.ok((await snap()).renderedTriangles>1000);await screenshot('overview');
 await click('#pause');const stopped=(await snap()).time;await wait(500);assert.equal((await snap()).time,stopped);
 await page.locator('#events').selectOption('1969-07-20T20:17:00Z');await wait(350);const historical=await snap();assert.equal(historical.time,Date.parse('1969-07-20T20:17:00Z'));assert.equal(historical.paused,true);
 await page.locator('#events').selectOption('2024-04-08T18:17:00Z');await wait(350);assert.notDeepEqual((await snap()).positions,historical.positions);
 await page.locator('#events').selectOption('1969-07-20T20:17:00Z');await wait(350);assert.deepEqual((await snap()).positions,historical.positions);
 await page.locator('#rate').selectOption('86400');await click('#forward');await wait(500);assert.ok((await snap()).time>historical.time);await click('#reverse');const reverse=(await snap()).time;await wait(500);assert.ok((await snap()).time<reverse);await click('#now');assert.ok(Math.abs((await snap()).time-Date.now())<20000);await click('#pause');
 await fly('Earth');const earth=(await snap()).positions.Earth;await click('#settingsToggle');await page.locator('#scale').selectOption('true');await wait(350);let s=await snap();assert.deepEqual(s.positions.Earth,earth);assert.ok(Math.abs(s.radius.Earth-6371/149597870.7)<1e-12);await click('#settingsClose');await screenshot('true-scale-earth');await click('#settingsToggle');await page.locator('#scale').selectOption('explorer');await click('#settingsClose');
 await click('#earthMoon');await screenshot('earth-moon-system');await fly('Moon');await fly('Saturn');await fly('Sun');await fly('Mars');await fly('Mercury');await fly('Venus');await fly('Jupiter');await fly('Uranus');await fly('Neptune');await fly('Pluto');await page.locator('#rate').selectOption('315576000');await click('#forward');await wait(1000);assert.equal((await snap()).focus,'Pluto');assert.ok((await snap()).positions.Pluto.every(Number.isFinite));await click('#now');await click('#pause');await click('#overview');await click('#flight');const f=await snap();assert.equal(f.mode,'free');await page.keyboard.down('w');await wait(600);await page.keyboard.up('w');assert.notDeepEqual((await snap()).camera,f.camera);await page.keyboard.press('Escape');assert.equal((await snap()).mode,'orbit');
 await page.setViewportSize({width:390,height:844});await wait(400);assert.ok(await page.locator('#clock').isVisible());await screenshot('mobile');
 assert.deepEqual(network,[]);assert.deepEqual(errors,[]);console.log('PASS: offline requests blocked; eleven bodies; UTC clock, pause, deterministic event, forward/reverse, NOW, true scale, fly-to Earth/Moon/Saturn/Sun/Mars/Pluto, free flight, mobile. No browser errors.');
}finally{if(errors.length)console.error(errors);await browser.close();}

import {build} from 'esbuild';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url).pathname;process.chdir(root);
for(const line of (await readFile('assets/SHA256SUMS','utf8')).trim().split('\n')){const [expected,name]=line.trim().split(/\s+/);const actual=createHash('sha256').update(await readFile(name)).digest('hex');if(actual!==expected)throw Error(`Asset digest mismatch: ${name}`);}
const bundle=await build({entryPoints:['src/main.js'],bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,write:false,legalComments:'inline'});
const assets={};for(const name of (await readdir('assets')).sort()){if(!/\.(jpg|png)$/.test(name))continue;assets[name]=`data:image/${name.endsWith('.png')?'png':'jpeg'};base64,${(await readFile(join('assets',name))).toString('base64')}`;}
const notices=[await readFile('LICENSE','utf8'),await readFile('ASSETS.md','utf8'),await readFile('node_modules/three/LICENSE','utf8')].join('\n\n');
const html=(await readFile('src/index.html','utf8')).replace('<head>',`<head>\n<!-- Source and asset credits\n${notices.replace(/-->/g,'-- >')}\n-->`).replace('__CSS__',await readFile('src/style.css','utf8')).replace('__ASSETS__',JSON.stringify(assets)).replace('__JS__',()=>bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'));
await mkdir('dist',{recursive:true});await writeFile('dist/index.html',html);console.log(`Built dist/index.html (${(Buffer.byteLength(html)/1048576).toFixed(2)} MiB)`);

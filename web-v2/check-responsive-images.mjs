import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,fs.existsSync(path.join(here,'../dist/ui.js'))?'../dist':'../v2');
let count=0;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(f.endsWith('.html'))for(const m of fs.readFileSync(f,'utf8').matchAll(/srcset="([^"]+)"/g)){for(const variant of m[1].split(',')){const url=variant.trim().split(' ')[0];if(!fs.existsSync(path.resolve(path.dirname(f),url)))throw Error(f+' '+url);count++}}}}
walk(root);console.log('Verified srcset candidates:',count);

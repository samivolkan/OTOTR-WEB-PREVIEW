import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=process.argv[2]||'v2';
const areas=JSON.parse(fs.readFileSync('web-v2/data/service-areas.json','utf8'));
const routes={
 'bursa-nilufer-oto-ekspertiz':'bursa/nilufer/oto-ekspertiz',
 'bursa-inegol-oto-ekspertiz':'bursa/inegol/oto-ekspertiz',
 'kocaeli-gebze-oto-ekspertiz':'kocaeli/gebze/oto-ekspertiz'
};
for(const [key,route] of Object.entries(routes)){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 assert.match(html,/Hizmet bölgeleri/);
 for(const [i,area] of areas[key].entries()){
  assert.ok(html.includes('href="#hizmet-bolgesi-'+i+'"'));
  assert.ok(html.includes('id="hizmet-bolgesi-'+i+'"'));
  assert.ok(html.includes(area.name));
  assert.ok(html.includes(encodeURIComponent(area.origin)));
 }
}
console.log('3 şube ve 17 hizmet bölgesi doğrulandı.');

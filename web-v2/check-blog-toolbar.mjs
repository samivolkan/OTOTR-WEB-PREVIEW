import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(process.argv[2]||'v2');
let count=0, labels;
for(const folder of ['blog','kiyi/blog','yazar','kiyi/yazar']){
 const base=path.join(root,folder);
 for(const file of fs.readdirSync(base,{recursive:true}).filter(f=>path.basename(f)==='index.html')){
  const full=path.join(base,file),html=fs.readFileSync(full,'utf8');
  const tools=[...html.matchAll(/<div class="blog-tools">([\s\S]*?)<\/form>/g)];
  assert.equal(tools.length,1,full);
  const toolbar=tools[0][1];
  const links=[...toolbar.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
  const current=links.map(m=>m[2]);
  labels??=current;
  assert.deepEqual(current,labels,full);
  assert.equal(links.length,7,full);
  for(const [,url] of links){
   const dest=path.resolve(path.dirname(full),url,'index.html');
   assert.ok(fs.existsSync(dest),dest);
  }
  const action=toolbar.match(/<form[^>]*action="([^"]+)"/)?.[1];
  assert.ok(action&&fs.existsSync(path.resolve(path.dirname(full),action,'index.html')),full);
  assert.match(toolbar,/<input[^>]*type="search"[^>]*name="q"/);
  count++;
 }
}
console.log(count+' blog, kategori ve yazar sayfasında ortak araç çubuğu doğrulandı.');

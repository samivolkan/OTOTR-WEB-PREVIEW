import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=process.argv[2]||'dist';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const readState=html=>JSON.parse(html.match(/<script id="public-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const files=fs.readdirSync(root,{recursive:true}).filter(p=>path.basename(p)==='index.html'&&!p.split(path.sep).includes('yonetim'));
let total=0;
for(const file of files){
 const html=read(file),s=readState(html);
 assert.equal((html.match(/id="mobile-appearance"/g)||[]).length,1,file);
 assert.match(html,/<a class="chat"[^>]*wa\.me\/\d+\?text=/,file);
 if(s.path!=='yayin'){
  assert(!s.assets,file);
  assert(s.items.every(x=>x.kind==='branch'||x.details.noindex===true),file);
  assert.equal(s.items.filter(x=>x.kind==='branch').length,3,file);
  assert(Buffer.byteLength(JSON.stringify(s))<4000,file);
  total++;
 }else assert(s.assets&&s.items.some(x=>x.kind==='blog'),file);
}
const article=read('blog/ikinci-el-arac-alirken-ekspertiz-oncesi-yapilmasi-gerekenler/index.html');
const articleMain=article.split('<main id="icerik">')[1].split('</main>')[0];
for(const key of ['tramer-temiz-ama-boyali-cikti','boya-kalinligi-kac-mikron','obd-ariza-taramasi-nedir']){
 assert.match(articleMain,new RegExp('<a href="(?:\\.\\.\\/)+blog/'+key+'/">[^<]+</a>'));
 assert(fs.existsSync(path.join(root,'blog',key,'index.html')),key);
}
const home=read('index.html');
assert(home.indexOf('id="customer-review-title"')<home.indexOf('id="uzmanlik-rehberi"'));
const booking=read('randevu/index.html');
assert.match(booking,/id="appointment-hours"[^>]*role="status"/);
assert.match(booking,/name="preferredTime" required/);
console.log(total+' published-route HTML payloads: <=4KB, three branch contacts, mobile theme selection and WhatsApp links. Three contextual article links, review order and form status passed.');

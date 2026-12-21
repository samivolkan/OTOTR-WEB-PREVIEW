export const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const slug=s=>String(s||'').toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mobile=s=>'90'+String(s).replace(/\D/g,'').slice(-10);
export function route(i){
 return i.kind==='blog'?'blog/'+slug(i.slug):slug(i.details.city)+'/'+slug(i.details.district)+'/oto-ekspertiz';
}
export function href(i,root,known){
 return root+(known.has(route(i))?route(i)+'/':'yayin/?tur='+i.kind+'&amp;slug='+slug(i.slug));
}
export function paragraphs(body){
 return String(body||'').split(/\n\s*\n/).filter(Boolean).map(x=>x.startsWith('## ')?'<h2>'+h(x.slice(3))+'</h2>':'<p>'+h(x).replaceAll('\n','<br>')+'</p>').join('');
}
const asset=(src,files)=>src?.startsWith("assets/")?files+src:(src||"");
const imported=(markup,base,files)=>String(markup||"").replace(/(href|src)="(?!https?:|tel:|mailto:|#|\.\.\/)([^"]+)"/g,(_,attr,p)=>attr+'="'+(p==='./'?base||'./':p.startsWith('assets/')?files+p:base+p)+'"');
const imageVariants={"migrated/28d78af0-280c-49e1-a45b-2a8671482a32.webp":[1600,900,"28d78af0-280c-49e1-a45b-2a8671482a32-640.webp"],"migrated/710f1a3e-5412-44b0-890d-eadbd7457887.webp":[1600,739,"710f1a3e-5412-44b0-890d-eadbd7457887-640.webp"],"migrated/24b4f857-a6f4-412f-9fea-d04b41f6b7bc.webp":[1600,900,"24b4f857-a6f4-412f-9fea-d04b41f6b7bc-640.webp"],"migrated/34d80fa2-0a3b-454b-a7c1-9e259c264902.webp":[1600,900,"34d80fa2-0a3b-454b-a7c1-9e259c264902-640.webp"],"migrated/ed94fc35-db2b-421b-ba20-1981545eb94e.webp":[1200,630,"ed94fc35-db2b-421b-ba20-1981545eb94e-640.webp"],"migrated/591eb9e8-d95f-482b-8e34-a166bd207e4e.webp":[1500,1000,"591eb9e8-d95f-482b-8e34-a166bd207e4e-640.webp"],"migrated/15ec09ca-40ec-40db-8874-e8420916b3f2.webp":[1000,1000,"15ec09ca-40ec-40db-8874-e8420916b3f2-640.webp"],"migrated/rapor-ornegi.jpg":[1200,1001,"rapor-ornegi-640.webp"],"migrated/c3f55a0d-4755-4b04-97db-dbb297bae951.webp":[1600,900,"c3f55a0d-4755-4b04-97db-dbb297bae951-640.webp"],"migrated/02eec109-23aa-44e5-8138-75114a9d422f.webp":[1600,900,"02eec109-23aa-44e5-8138-75114a9d422f-640.webp"],"migrated/1f5ce3d0-acb3-41c5-b51d-3b34b2a18220.webp":[1600,900,"1f5ce3d0-acb3-41c5-b51d-3b34b2a18220-640.webp"],"migrated/865e239a-6fa0-4a56-b2c2-f51c0b933eaf.webp":[1600,900,"865e239a-6fa0-4a56-b2c2-f51c0b933eaf-640.webp"],"migrated/58802149-1349-41c1-97d5-c1e6d7c02ee5.webp":[1585,992,"58802149-1349-41c1-97d5-c1e6d7c02ee5-640.webp"],"migrated/04c7216f-6e17-4e6b-9223-04f06870dbc5.webp":[1586,992,"04c7216f-6e17-4e6b-9223-04f06870dbc5-640.webp"],"migrated/5214e258-e6a7-4661-9b64-7aa2ec390b22.webp":[1200,630,"5214e258-e6a7-4661-9b64-7aa2ec390b22-640.webp"],"migrated/7b8d326b-ce32-4ade-9014-9570f4bddf58.webp":[1600,900,"7b8d326b-ce32-4ade-9014-9570f4bddf58-640.webp"],"migrated/959fb597-faa8-434d-a967-24e148408adc.webp":[1200,630,"959fb597-faa8-434d-a967-24e148408adc-640.webp"],"migrated/e4db50c0-24f9-4293-865e-d873ce7e8c95.webp":[1200,630,"e4db50c0-24f9-4293-865e-d873ce7e8c95-640.webp"],"migrated/bdc4e10a-4c08-4b0a-a4c9-8e255aa342cb.webp":[1600,900,"bdc4e10a-4c08-4b0a-a4c9-8e255aa342cb-640.webp"],"migrated/c7971132-e187-4477-91f7-051704ad8c5f.webp":[1200,630,"c7971132-e187-4477-91f7-051704ad8c5f-640.webp"],"migrated/0eb62461-7a6e-4644-84f2-64d7fefe2a64.webp":[1600,900,"0eb62461-7a6e-4644-84f2-64d7fefe2a64-640.webp"],"migrated/801d08ae-4712-4d4e-96e3-a9abd587da71.webp":[1600,900,"801d08ae-4712-4d4e-96e3-a9abd587da71-640.webp"],"migrated/7b9cd2a6-ff8d-4a6a-bdc6-40f71d1121b2.webp":[1600,900,"7b9cd2a6-ff8d-4a6a-bdc6-40f71d1121b2-640.webp"],"migrated/4dec0cf1-34e9-4342-9c19-515fb0ead78a.webp":[1600,900,"4dec0cf1-34e9-4342-9c19-515fb0ead78a-640.webp"],"migrated/a52192d0-f66d-43a2-92a2-bfe192b86e0b.webp":[1600,900,"a52192d0-f66d-43a2-92a2-bfe192b86e0b-640.webp"],"migrated/ototr-konsept-subesi.jpeg":[1600,900,"ototr-konsept-subesi-640.webp"],"migrated/811808d3-c19f-4ca4-bf69-94fbbea9a3ed.webp":[1200,630,"811808d3-c19f-4ca4-bf69-94fbbea9a3ed-640.webp"],"migrated/dbf27431-bfa5-40e6-aeaf-c8d3de51a592.webp":[1600,900,"dbf27431-bfa5-40e6-aeaf-c8d3de51a592-640.webp"],"migrated/04599cd6-c810-4bad-a36d-46ba69a737c0.webp":[1600,900,"04599cd6-c810-4bad-a36d-46ba69a737c0-640.webp"],"hero.webp":[1536,1024,"hero-640.webp"],"c1.webp":[1600,900,"c1-640.webp"],"nilufer.webp":[1600,739,"nilufer-640.webp"],"kiyi.webp":[1536,1024,"kiyi-640.webp"],"rapor.jpg":[1200,1001,"rapor-640.webp"]};
const figure=(src,alt,card=false,primary=false,options={})=>{
 if(!src)return '';
 const match=src.match(/^(.*assets\/)(.+)$/),newsAsset=match&&/^news\/.+\.webp$/.test(match[2]),v=match&&(imageVariants[match[2]]||(newsAsset?[1600,900,match[2].replace(/\.webp$/,'-640.webp')]:null));
 const responsive=v?' srcset="'+h(match[1]+(newsAsset?'':'thumbs/')+v[2])+' 640w, '+h(src)+' '+v[0]+'w" sizes="'+(card?'(max-width: 760px) 90vw, (max-width: 1050px) 45vw, 30vw':'(max-width: 760px) 90vw, (max-width: 1100px) 65vw, 760px')+'"':'';
 const dimensions=v||(/assets\/news\//.test(src)?[1600,900]:[1000,560]);
 return `<figure${options.className?' class="'+h(options.className)+'"':''}><img src="${h(src)}"${responsive} alt="${h(alt)}" width="${Number(options.width)>0?Number(options.width):dimensions[0]}" height="${Number(options.height)>0?Number(options.height):dimensions[1]}" decoding="async" loading="${primary?'eager':'lazy'}"${primary?' fetchpriority="high"':''}>${options.caption?'<figcaption>'+h(options.caption)+'</figcaption>':''}</figure>`;
};
export const isNews=x=>x.kind==='blog'&&(x.details?.contentType==='news'||x.details?.category==='Sektörden Haberler');
function dateValue(value){
 const input=String(value||'').trim();
 if(!input)return '';
 const normalized=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(input)?input+':00+03:00':/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(input)?input+'+03:00':input;
 return Number.isFinite(Date.parse(normalized))?normalized:'';
}
function dateLabel(value){
 const stamp=dateValue(value);
 return stamp?new Date(stamp).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Istanbul'}):'';
}
const timeTag=value=>dateValue(value)?'<time datetime="'+h(dateValue(value))+'">'+h(dateLabel(value))+'</time>':'';
function publicationDates(x){
 const published=dateValue(x.details.publishAt)||dateValue(x.created_at)||dateValue(x.updated_at);
 const updated=dateValue(x.updated_at)||published;
 return {published,modified:Date.parse(updated)>=Date.parse(published)?updated:published};
}
function sourceList(d){
 const list=Array.isArray(d.sources)?d.sources:[];
 const legacy=d.sourceUrl?[{title:d.sourceName,url:d.sourceUrl,publishedAt:d.sourceDate}]:[];
 const seen=new Set();
 return [...list,...legacy].flatMap(source=>{
  if(!source||typeof source.url!=='string')return [];
  try{
   const url=new URL(source.url);
   if(!['https:','http:'].includes(url.protocol)||seen.has(url.href))return [];
   seen.add(url.href);
   return [{title:String(source.title||url.hostname),url:url.href,host:url.hostname.replace(/^www\./,''),publishedAt:dateValue(source.publishedAt)}];
  }catch{return []}
 });
}
function newsBadge(d){
 const labels={taslak:'Taslak',yayımlandı:'Yayımlandı',yürürlükte:'Yürürlükte',veri:'Veri ve istatistik'};
 const status=Object.hasOwn(labels,d.newsStatus)?d.newsStatus:'haber';
 return '<span class="news-status" data-news-status="'+h(status)+'">'+h(d.statusLabel||labels[status]||'Sektör gündemi')+'</span>';
}
function newsMeta(d,modified){
 const rows=[['Kaynak yayımı',timeTag(d.sourcePublishedAt||d.sourceDate)],['Yürürlük',timeTag(d.effectiveAt||d.effectiveDate)||(d.newsStatus==='taslak'?'Kesinleşmedi':'')],['Kaynak kontrolü',timeTag(d.checkedAt)],['Son güncelleme',timeTag(modified)]];
 return '<dl class="news-meta" aria-label="Haber tarihleri">'+rows.filter(([,value])=>value).map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
}
function newsSources(d){
 const sources=sourceList(d);
 if(!sources.length)return '';
 return '<section class="news-sources" id="haber-kaynaklari" aria-labelledby="haber-kaynaklari-baslik"><div class="news-section-label">KAYNAK DOSYASI</div><h2 id="haber-kaynaklari-baslik">Kaynaklar ve referanslar</h2><p>Haberdeki bilgi ve tarihleri aşağıdaki kaynak metinlerden inceleyebilirsiniz.</p><ol>'+sources.map(s=>'<li><a href="'+h(s.url)+'" target="_blank" rel="noopener noreferrer">'+h(s.title)+'<span class="news-source-arrow" aria-hidden="true">↗</span><span class="news-sr-only"> (yeni sekmede açılır)</span></a><div class="news-source-meta"><span>'+h(s.host)+'</span>'+(s.publishedAt?timeTag(s.publishedAt):'')+'</div></li>').join('')+'</ol></section>';
}
function newsTables(markup){
 let index=0;
 return String(markup).replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi,table=>'<div class="news-table-scroll" role="region" aria-label="Haber tablosu '+(++index)+', yatay kaydırılabilir" tabindex="0">'+table+'</div>');
}
function newsSidebar(d,base){
 const copy=d.newsStatus==='veri'?['Rakamları bağlamıyla okuyun','Veri dönemi, kapsam ve ölçüm yöntemi; bir istatistiği yorumlamanın başlangıç noktalarıdır.']:d.newsStatus==='taslak'?['Taslağın gelişimini izliyoruz','Görüşe açılan metnin kapsamı değişebilir. Kesin hükümler, yürürlük ve geçiş tarihleri resmî yayımla değerlendirilir.']:['Kapsam ve tarih birlikte','Bir gelişmeyi değerlendirirken etkilenen araç veya işlem grubunu, yayım tarihini ve geçiş koşullarını birlikte inceleyin.'];
 return '<aside class="office news-sidebar" aria-label="Haber okuma rehberi"><span class="kicker">OTOTR BAKIŞI</span><h2>'+copy[0]+'</h2><p>'+copy[1]+'</p><div class="news-sidebar-note"><strong>Tarafsız Rapor, Gerçek Güvence.</strong><p>Kaynağa dayalı bilgi, açık teknik değerlendirme.</p></div><div class="news-sidebar-links">'+(sourceList(d).length?'<a class="text-action" href="#haber-kaynaklari">Kaynakları incele</a>':'')+'<a class="text-action" href="'+base+'sektorden-haberler/">Tüm sektör haberleri</a></div></aside>';
}
const pairs=text=>String(text||'').split('\n').filter(x=>x.includes('|')).map(x=>x.split('|').map(h));
function serviceAreaSection(d){
 const areas=Array.isArray(d.serviceAreas)?d.serviceAreas:[];
 if(!areas.length||!d.address)return '';
 const links=areas.map(({name:area},i)=>'<a href="#hizmet-bolgesi-'+i+'">'+h(area)+'</a>').join('');
 const entries=areas.map(({name:area,origin},i)=>{
  const directions='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(origin+', T\u00fcrkiye')+'&destination='+encodeURIComponent(d.address);
  return '<div class="service-area-entry" id="hizmet-bolgesi-'+i+'"><h3>'+h(area)+'</h3><p>Bu bölgeden şubeye gelmek için adresi kontrol edip yol tarifi alabilirsiniz.</p><a class="text-action" href="'+h(directions)+'" target="_blank" rel="noopener noreferrer">Yol tarifi al</a></div>';
 }).join('');
 return '<section class="service-areas" aria-labelledby="hizmet-bolgeleri"><h2 id="hizmet-bolgeleri">Hizmet bölgeleri</h2><p>Çevre bölgelerden gelen ziyaretçiler için şube ulaşım seçenekleri.</p><nav class="service-area-links" aria-label="Hizmet bölgeleri">'+links+'</nav>'+entries+'</section>';
}
function questions(d){return pairs(d.questions).map(([q,...a])=>`<details><summary>${q}</summary><p>${a.join(' ')}</p></details>`).join('')}
export const phone=s=>'tel:+'+mobile(s);
export const wa=s=>'https://wa.me/'+mobile(s);
export const branchData=x=>{let d=x.details;return {id:+d.bookingId,city:d.city,town:d.district,address:d.address,phone:d.phone,wa:d.whatsapp,map:d.mapsUrl,lat:+d.lat,lon:+d.lon,hours:d.weekdays,weekend:'Cumartesi '+d.saturday+' · Pazar '+d.sunday,slug:x.slug}};
export function lineup(rows,base,known,full=false){
 return rows.filter(x=>x.kind==='branch').map(x=>`<article class="station"><div class="station-header"><b><a href="${href(x,base,known)}">${h(x.details.city)} · ${h(x.details.district)}</a></b><a class="station-detail" href="${href(x,base,known)}">Şubeyi incele</a></div>${full?'<div class="station-facts"><p>'+h(x.details.address)+'</p><p>Hafta içi: '+h(x.details.weekdays)+'<br>Cumartesi: '+h(x.details.saturday)+' · Pazar: '+h(x.details.sunday)+'</p></div>':''}<div class="station-actions"><a class="station-call" href="${phone(x.details.phone)}" aria-label="${h(x.details.district)} şubesini ara, ${h(x.details.phone)}"><span>${h(x.details.phone)}</span></a><a class="station-map" href="${h(x.details.mapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${h(x.details.district)} şubesinin konumunu aç">Konum</a></div></article>`).join('');
}
const editorialImage=(p,files)=>asset(p.details.image,files)||files+'assets/'+(/nilufer/.test(p.slug)?'nilufer.webp':/inegol/.test(p.slug)?'kiyi.webp':/gebze/.test(p.slug)?'hero.webp':/rapor/i.test(p.details.category)?'rapor.jpg':/paket/i.test(p.details.category)?'c1.webp':/randevu/i.test(p.details.category)?'hero.webp':'c1.webp');
export function cards(posts,base,known,files=base,editorial=false){
 return posts.map(p=>{
  const news=isNews(p),d=p.details,published=news?publicationDates(p).published:'';
  const cover=editorial?figure(editorialImage(p,files),d.image?d.alt:'',true):figure(asset(d.image,files),d.alt,true);
  const meta=news?'<div class="news-card-tags"><span class="news-topic">'+h(d.topic||d.category)+'</span>'+newsBadge(d)+'</div>':'<span>'+h(d.category)+' · '+h(d.author)+'</span>';
  const footer=news?'<div class="news-card-meta">'+timeTag(published)+(Number(d.readingMinutes)>0?'<span>'+Math.round(Number(d.readingMinutes))+' dk okuma</span>':'')+'</div>':'';
  return `<a class="story${editorial?' editorial-story':''}${news?' news-card':''}" href="${href(p,base,known)}">${cover}${meta}<h3>${h(p.title)}</h3><p>${h(p.summary)}</p>${footer}<strong class="story-read-button">${news?'Haberi oku':'Yazıyı oku'}</strong></a>`;
 }).join('')||'<p>Henüz yayımlanmış yazı yok.</p>';
}
export function contact(b){
 const d=b.details;
 return `<aside class="office"><span class="kicker">${h(d.district)} ŞUBESİ</span><h2>Şubeye ulaşın</h2><p>${h(d.address)}</p><a class="num" href="${phone(d.phone)}">${h(d.phone)}</a>
 ${d.secondPhone?'<a class="num" href="'+phone(d.secondPhone)+'">'+h(d.secondPhone)+'</a>':''}
 <dl><dt>Hafta içi</dt><dd>${h(d.weekdays)}</dd><dt>Cumartesi</dt><dd>${h(d.saturday)}</dd><dt>Pazar</dt><dd>${h(d.sunday)}</dd></dl>${d.notice?'<p><strong>'+h(d.notice)+'</strong></p>':''}
 <button class="btn primary" data-panel="book" data-location="${+d.bookingId}">Randevu Al</button>
 <div><a class="btn secondary compact" href="${h(d.mapsUrl)}" target="_blank" rel="noopener noreferrer">Yol Tarifi</a>
 <a href="${wa(d.whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></aside>`
}
export function detail(x,rows,base,known,files=base){
 const d=x.details,isBranch=x.kind==='branch',news=isNews(x),b=isBranch?x:rows.find(i=>i.kind==='branch'&&i.slug===x.scope);
 const local=rows.filter(i=>i.kind==='blog'&&i.scope===x.scope&&i.slug!==x.slug);
 const normalLinks=local.concat(rows.filter(i=>i.kind==='blog'&&!i.scope&&i.slug!==x.slug&&!local.includes(i)));
 const newsLinks=rows.filter(i=>isNews(i)&&i.slug!==x.slug).sort((a,b)=>Number(b.details.topic===d.topic)-Number(a.details.topic===d.topic));
 const links=(news?[...new Set([...newsLinks,...normalLinks])]:normalLinks).slice(0,3);
 const other=b&&!isBranch?`<a class="text-action" href="${href(b,base,known)}">${h(b.title)}</a>`:'';
 const img=asset(d.image,files)||(!isBranch?editorialImage(x,files):'');
 const dates=news?publicationDates(x):null;
 const stamp=news?dates.published:d.publishAt?d.publishAt+':00+03:00':x.created_at||x.updated_at;
 const date=stamp?new Date(stamp).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Istanbul'}):'';
 const body=x.html?imported(x.html,base,files):paragraphs(x.body);
 const byline=news?'<div class="byline news-byline"><span>'+h(d.author||'OtoTR Editör Ekibi')+'</span>'+timeTag(stamp)+(Number(d.readingMinutes)>0?'<span>'+Math.round(Number(d.readingMinutes))+' dk okuma</span>':'')+'</div>':'<div class="byline">'+h(d.author)+(date?' · '+date:'')+'</div>';
 return `<div class="wrap inside publication-layout${news?' news-publication':''}">
 <div class="info-layout"><article class="article publication-article${news?' news-article':''}">
 <div class="kicker"><span class="stripes"></span>${isBranch?'OtoTR Ekspertiz':h(d.category)}</div>
 ${news?'<div class="news-heading-tags"><span class="news-topic">'+h(d.topic||d.category)+'</span>'+newsBadge(d)+'</div>':''}
 <h1>${h(x.title)}</h1>${isBranch?'':byline}
 <p class="intro">${h(d.intro||x.summary)}</p>${news?newsMeta(d,dates.modified):''}${figure(img,d.alt,false,true,news?{className:'news-cover',caption:d.imageCaption,width:d.imageWidth,height:d.imageHeight}:{})}${x.scope&&x.kind==='branch'&&/temsili/i.test(d.alt||'')?'<p class="subnote">'+h(d.alt)+'</p>':''}${news?'<div class="news-body">'+newsTables(body)+'</div>':body}
 ${news&&d.editorComment?'<section class="news-comment news-opinion"><h2>OtoTR yorumu</h2><p>'+h(d.editorComment)+'</p></section>':''}
 ${d.contentImage?figure(asset(d.contentImage,files),d.caption)+'<p class="subnote">'+h(d.caption)+'</p>':''}
 ${d.services?'<h2>Kontrol kapsamı</h2><p>'+h(d.services)+'</p>':''}
 ${d.facilities?'<h2>Şube olanakları</h2>'+paragraphs(d.facilities):''}
 ${d.gallery?'<div class="photos">'+d.gallery.split('\n').filter(s=>s.includes('|')).map(row=>{const [src,alt]=row.split('|').map(s=>s.trim());return figure(asset(src,files),alt)}).join('')+'</div>':''}
 ${d.transport?'<h2>Ulaşım</h2>'+paragraphs(d.transport):''}
${isBranch?serviceAreaSection(d):''}
 ${questions(d)}${imported(d.supplementalHtml,base,files)}${news?newsSources(d):''}<div class="morelinks${news?' news-morelinks':''}">${news?'<a href="'+base+'sektorden-haberler/">Tüm sektör haberleri</a><a href="'+base+'blog/">Ekspertiz rehberleri</a>':other+'<a href="'+base+'paketler/">Paketleri karşılaştırın</a><a href="'+base+'rapor-sorgula/">Raporunuza ulaşın</a>'}</div>
 </article>${news?newsSidebar(d,base):b?contact(b):'<aside class="office editorial-help"><h2>Ekspertiz öncesi</h2><p>İhtiyacınıza uygun paketi karşılaştırıp şubenizi seçin.</p><button class="btn primary" data-panel="book">Randevu Al</button><div><a href="'+base+'subeler/">Şubeler</a><a href="'+base+'paketler/">Fiyatlar</a></div></aside>'}</div>
 ${links.length?'<section class="related"><h2>'+(isBranch?'Şubeden ve merkezden':news?'İlgili haberler ve rehberler':'İlgili rehberler')+'</h2><div class="stories">'+cards(links,base,known,files,true)+'</div></section>':''}</div>`
}
export function schema(x,origin,assetOrigin=origin){
 const d=x.details,url=origin+route(x),image=(d.shareImage||d.image)?new URL(d.shareImage||d.image,assetOrigin).href:undefined,news=isNews(x),dates=news?publicationDates(x):null;
 const published=news?dates.published:d.publishAt?d.publishAt+':00+03:00':x.created_at;
 const value=x.kind==='blog'?{'@type':news?'NewsArticle':'BlogPosting','@id':url+'#article',headline:x.title,author:{'@type':/dereligil/i.test(d.author)?'Person':'Organization',name:d.author||(news?'OtoTR Editör Ekibi':''),...(/dereligil/i.test(d.author)?{url:origin+'yazar/esat-dereligil'}:{})},publisher:{'@type':'Organization','@id':origin+'#ototr',name:'OtoTR Ekspertiz'},dateModified:news?dates.modified:Date.parse(published)>Date.parse(x.updated_at)?published:x.updated_at,datePublished:published,mainEntityOfPage:url,...(news?{articleSection:d.topic||d.category,citation:sourceList(d).map(s=>s.url),isAccessibleForFree:true}:{})}
 :{'@type':'AutomotiveBusiness','@id':url+'#branch',parentOrganization:{'@id':origin+'#ototr'},mainEntityOfPage:url,name:'OtoTR Ekspertiz '+d.city+' '+d.district,telephone:'+'+mobile(d.phone),address:{'@type':'PostalAddress',streetAddress:d.address,addressLocality:d.district,addressRegion:d.city,addressCountry:'TR'},geo:{'@type':'GeoCoordinates',latitude:+d.lat,longitude:+d.lon},hasMap:d.mapsUrl,openingHoursSpecification:[[d.weekdays,['Monday','Tuesday','Wednesday','Thursday','Friday']],[d.saturday,['Saturday']],[d.sunday,['Sunday']]].filter(([time])=>time!=='Kapalı').map(([time,dayOfWeek])=>({'@type':'OpeningHoursSpecification',dayOfWeek,opens:time.split('-')[0],closes:time.split('-')[1]}))};
 return {'@context':'https://schema.org',...value,url,inLanguage:'tr-TR',description:x.summary,image};
}

export function frontPosts(posts){
 const latest=posts.filter(p=>!p.scope||p.details.featured).sort((a,b)=>Date.parse(b.updated_at)-Date.parse(a.updated_at));
 const featured=latest.find(p=>p.details.featured);
 return [...new Set([...(featured?[featured]:[]),...latest])].slice(0,3)
}

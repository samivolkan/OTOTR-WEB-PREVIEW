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
const figure=(src,alt,card=false,primary=false)=>{
 if(!src)return '';
 const match=src.match(/^(.*assets\/)(.+)$/),v=match&&imageVariants[match[2]];
 const responsive=v?' srcset="'+h(match[1]+'thumbs/'+v[2])+' 640w, '+h(src)+' '+v[0]+'w" sizes="'+(card?'(max-width: 760px) 90vw, (max-width: 1050px) 45vw, 30vw':'(max-width: 760px) 90vw, (max-width: 1100px) 65vw, 760px')+'"':'';
 return `<figure><img src="${h(src)}"${responsive} alt="${h(alt)}" width="${v?v[0]:1000}" height="${v?v[1]:560}" decoding="async" loading="${primary?'eager':'lazy'}"${primary?' fetchpriority="high"':''}></figure>`;
};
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
 return posts.map(p=>`<a class="story${editorial?' editorial-story':''}" href="${href(p,base,known)}">${editorial?figure(editorialImage(p,files),p.details.image?p.details.alt:'',true):figure(asset(p.details.image,files),p.details.alt,true)}<span>${h(p.details.category)} · ${h(p.details.author)}</span><h3>${h(p.title)}</h3><p>${h(p.summary)}</p><strong class="story-read-button">Yazıyı oku</strong></a>`).join('')||'<p>Henüz yayımlanmış yazı yok.</p>';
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
 const d=x.details,isBranch=x.kind==='branch',b=isBranch?x:rows.find(i=>i.kind==='branch'&&i.slug===x.scope);
 const local=rows.filter(i=>i.kind==='blog'&&i.scope===x.scope&&i.slug!==x.slug);
 const links=local.concat(rows.filter(i=>i.kind==='blog'&&!i.scope&&i.slug!==x.slug&&!local.includes(i))).slice(0,3);
 const other=b&&!isBranch?`<a class="text-action" href="${href(b,base,known)}">${h(b.title)}</a>`:'';
 const img=asset(d.image,files)||(!isBranch?editorialImage(x,files):'');
 const stamp=d.publishAt?d.publishAt+':00+03:00':x.created_at||x.updated_at;
 const date=stamp?new Date(stamp).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Istanbul'}):'';
 return `<div class="wrap inside publication-layout">
 <div class="info-layout"><article class="article publication-article">
 <div class="kicker"><span class="stripes"></span>${isBranch?'OtoTR Ekspertiz':h(d.category)}</div>
 <h1>${h(x.title)}</h1>${isBranch?'':'<div class="byline">'+h(d.author)+(date?' · '+date:'')+'</div>'}
 <p class="intro">${h(d.intro||x.summary)}</p>${figure(img,d.alt,false,true)}${x.scope&&x.kind==='branch'&&/temsili/i.test(d.alt||'')?'<p class="subnote">'+h(d.alt)+'</p>':''}${x.html?imported(x.html,base,files):paragraphs(x.body)}
 ${d.category==='Sektörden Haberler'?'<section class="news-comment"><h2>OtoTR yorumu</h2><p>'+h(d.editorComment)+'</p>'+(d.effectiveDate?'<p>Yürürlük tarihi · '+h(d.effectiveDate)+'</p>':'')+(d.sourceDate?'<p>Kaynak yayın tarihi · '+h(d.sourceDate)+'</p>':'')+( /^https:\/\//i.test(d.sourceUrl||'')?'<p>Kaynak · <a class="text-action" href="'+h(d.sourceUrl)+'" rel="noopener noreferrer" target="_blank">'+h(d.sourceName)+'</a></p>':'')+'</section>':''}
 ${d.contentImage?figure(asset(d.contentImage,files),d.caption)+'<p class="subnote">'+h(d.caption)+'</p>':''}
 ${d.services?'<h2>Kontrol kapsamı</h2><p>'+h(d.services)+'</p>':''}
 ${d.facilities?'<h2>Şube olanakları</h2>'+paragraphs(d.facilities):''}
 ${d.gallery?'<div class="photos">'+d.gallery.split('\n').filter(s=>s.includes('|')).map(row=>{const [src,alt]=row.split('|').map(s=>s.trim());return figure(asset(src,files),alt)}).join('')+'</div>':''}
 ${d.transport?'<h2>Ulaşım</h2>'+paragraphs(d.transport):''}
${isBranch?serviceAreaSection(d):''}
 ${questions(d)}${imported(d.supplementalHtml,base,files)}<div class="morelinks">${other}<a href="${base}paketler/">Paketleri karşılaştırın</a><a href="${base}rapor-sorgula/">Raporunuza ulaşın</a></div>
 </article>${b?contact(b):'<aside class="office editorial-help"><h2>Ekspertiz öncesi</h2><p>İhtiyacınıza uygun paketi karşılaştırıp şubenizi seçin.</p><button class="btn primary" data-panel="book">Randevu Al</button><div><a href="'+base+'subeler/">Şubeler</a><a href="'+base+'paketler/">Fiyatlar</a></div></aside>'}</div>
 ${links.length?'<section class="related"><h2>'+(isBranch?'Şubeden ve merkezden':'İlgili rehberler')+'</h2><div class="stories">'+cards(links,base,known,files,true)+'</div></section>':''}</div>`
}
export function schema(x,origin,assetOrigin=origin){
 const d=x.details,url=origin+route(x),image=(d.shareImage||d.image)?new URL(d.shareImage||d.image,assetOrigin).href:undefined;
 const published=d.publishAt?d.publishAt+':00+03:00':x.created_at;
 const value=x.kind==='blog'?{'@type':'BlogPosting','@id':url+'#article',headline:x.title,author:{'@type':/dereligil/i.test(d.author)?'Person':'Organization',name:d.author,...(/dereligil/i.test(d.author)?{url:origin+'yazar/esat-dereligil'}:{})},publisher:{'@type':'Organization','@id':origin+'#ototr',name:'OtoTR Ekspertiz'},dateModified:Date.parse(published)>Date.parse(x.updated_at)?published:x.updated_at,datePublished:published,mainEntityOfPage:url}
 :{'@type':'AutomotiveBusiness','@id':url+'#branch',parentOrganization:{'@id':origin+'#ototr'},mainEntityOfPage:url,name:'OtoTR Ekspertiz '+d.city+' '+d.district,telephone:'+'+mobile(d.phone),address:{'@type':'PostalAddress',streetAddress:d.address,addressLocality:d.district,addressRegion:d.city,addressCountry:'TR'},geo:{'@type':'GeoCoordinates',latitude:+d.lat,longitude:+d.lon},hasMap:d.mapsUrl,openingHoursSpecification:[[d.weekdays,['Monday','Tuesday','Wednesday','Thursday','Friday']],[d.saturday,['Saturday']],[d.sunday,['Sunday']]].filter(([time])=>time!=='Kapalı').map(([time,dayOfWeek])=>({'@type':'OpeningHoursSpecification',dayOfWeek,opens:time.split('-')[0],closes:time.split('-')[1]}))};
 return {'@context':'https://schema.org',...value,url,inLanguage:'tr-TR',description:x.summary,image};
}

export function frontPosts(posts){
 const latest=posts.filter(p=>!p.scope||p.details.featured).sort((a,b)=>Date.parse(b.updated_at)-Date.parse(a.updated_at));
 const featured=latest.find(p=>p.details.featured);
 return [...new Set([...(featured?[featured]:[]),...latest])].slice(0,3)
}

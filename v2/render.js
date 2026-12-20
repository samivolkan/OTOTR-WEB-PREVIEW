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
const figure=(src,alt)=>src?`<figure><img src="${h(src)}" alt="${h(alt)}" width="1000" height="560" loading="lazy"></figure>`:'';
const pairs=text=>String(text||'').split('\n').filter(x=>x.includes('|')).map(x=>x.split('|').map(h));
function questions(d){return pairs(d.questions).map(([q,...a])=>`<details><summary>${q}</summary><p>${a.join(' ')}</p></details>`).join('')}
export const phone=s=>'tel:+'+mobile(s);
export const wa=s=>'https://wa.me/'+mobile(s);
export const branchData=x=>{let d=x.details;return {id:+d.bookingId,city:d.city,town:d.district,address:d.address,phone:d.phone,wa:d.whatsapp,map:d.mapsUrl,lat:+d.lat,lon:+d.lon,hours:d.weekdays,weekend:'Cumartesi '+d.saturday+' · Pazar '+d.sunday,slug:x.slug}};
export function lineup(rows,base,known){
 return rows.filter(x=>x.kind==='branch').map(x=>`<a class="station" href="${href(x,base,known)}"><b>${h(x.details.city)} · ${h(x.details.district)}</b><span>${h(x.details.phone)}</span><span>Şubeyi incele</span></a>`).join('');
}
export function cards(posts,base,known){
 return posts.map(p=>`<a class="story" href="${href(p,base,known)}">${figure(p.details.image,p.details.alt)}<span>${h(p.details.category)} · ${h(p.details.author)}</span><h3>${h(p.title)}</h3><p>${h(p.summary)}</p><strong>Yazıyı oku</strong></a>`).join('')||'<p>Henüz yayımlanmış yazı yok.</p>';
}
export function contact(b){
 const d=b.details;
 return `<aside class="office"><span class="kicker">${h(d.district)} ŞUBESİ</span><h2>Şubeye ulaşın</h2><p>${h(d.address)}</p><a class="num" href="${phone(d.phone)}">${h(d.phone)}</a>
 ${d.secondPhone?'<a class="num" href="'+phone(d.secondPhone)+'">'+h(d.secondPhone)+'</a>':''}
 <dl><dt>Hafta içi</dt><dd>${h(d.weekdays)}</dd><dt>Cumartesi</dt><dd>${h(d.saturday)}</dd><dt>Pazar</dt><dd>${h(d.sunday)}</dd></dl>${d.notice?'<p><strong>'+h(d.notice)+'</strong></p>':''}
 <button class="btn primary" data-panel="book" data-location="${+d.bookingId}">Randevu Al</button>
 <div><a href="${h(d.mapsUrl)}" target="_blank" rel="noopener noreferrer">Yol Tarifi</a>
 <a href="${wa(d.whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></aside>`
}
export function detail(x,rows,base,known,files=base){
 const d=x.details,isBranch=x.kind==='branch',b=isBranch?x:rows.find(i=>i.kind==='branch'&&i.slug===x.scope);
 const local=rows.filter(i=>i.kind==='blog'&&i.scope===x.scope&&i.slug!==x.slug);
 const links=local.concat(rows.filter(i=>i.kind==='blog'&&!i.scope&&i.slug!==x.slug&&!local.includes(i))).slice(0,3);
 const other=b&&!isBranch?`<a class="text-action" href="${href(b,base,known)}">${h(b.title)}</a>`:'';
 const img=isBranch&&x.slug==='bursa-nilufer-oto-ekspertiz'&&d.image?.endsWith('710f1a3e-5412-44b0-890d-eadbd7457887.webp')?files+'assets/nilufer.webp':d.image;
 const stamp=d.publishAt?d.publishAt+':00+03:00':x.updated_at;
 const date=stamp?new Date(stamp).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Istanbul'}):'';
 return `<div class="wrap inside"><div class="crumb"><a href="${base||'./'}">Ana Sayfa</a> / <a href="${base}${isBranch?'subeler':'blog'}/">${isBranch?'Şubeler':'Blog'}</a>${isBranch&&known.has(route(x))?' / <a href="'+base+slug(d.city)+'/oto-ekspertiz/">'+h(d.city)+'</a>':''}</div>
 <div class="info-layout"><article class="article">
 <div class="kicker"><span class="stripes"></span>${isBranch?'OtoTR Ekspertiz':h(d.category)}</div>
 <h1>${h(x.title)}</h1>${isBranch?'':'<div class="byline">'+h(d.author)+(date?' · '+date:'')+'</div>'}
 <p class="intro">${h(d.intro||x.summary)}</p>${figure(img,d.alt)}${paragraphs(x.body)}
 ${d.contentImage?figure(d.contentImage,d.caption)+'<p class="subnote">'+h(d.caption)+'</p>':''}
 ${d.services?'<h2>Kontrol kapsamı</h2><p>'+h(d.services)+'</p>':''}
 ${d.facilities?'<h2>Şube olanakları</h2>'+paragraphs(d.facilities):''}
 ${d.gallery?'<div class="photos">'+d.gallery.split('\n').filter(s=>s.includes('|')).map(row=>figure(...row.split('|').map(s=>s.trim()))).join('')+'</div>':''}
 ${d.transport?'<h2>Ulaşım</h2>'+paragraphs(d.transport):''}
 ${pairs(d.regions).map(([area,time,how])=>'<h3>'+area+'</h3><p>'+[time,how].filter(Boolean).join(' · ')+'</p>').join('')}
 ${questions(d)}<div class="morelinks">${other}<a href="${base}paketler/">Paketleri karşılaştırın</a><a href="${base}rapor-sorgula/">Raporunuza ulaşın</a></div>
 </article>${b?contact(b):'<aside class="office"><h2>Ekspertiz öncesi</h2><p>İhtiyacınıza uygun paketi karşılaştırıp şubenizi seçin.</p><button class="btn primary" data-panel="book">Randevu Al</button><div><a href="'+base+'subeler/">Şubeler</a><a href="'+base+'paketler/">Fiyatlar</a></div></aside>'}</div>
 ${links.length?'<section class="related"><h2>'+(isBranch?'Şubeden ve merkezden':'İlgili rehberler')+'</h2><div class="stories">'+cards(links,base,known)+'</div></section>':''}</div>`
}
export function schema(x,origin){
 const d=x.details,url=origin+route(x),image=d.shareImage||d.image||undefined;
 const published=d.publishAt?d.publishAt+':00+03:00':x.created_at;
 const value=x.kind==='blog'?{'@type':'BlogPosting',headline:x.title,author:{'@type':'Organization',name:d.author},publisher:{'@type':'Organization',name:'OtoTR Ekspertiz'},dateModified:Date.parse(published)>Date.parse(x.updated_at)?published:x.updated_at,datePublished:published,mainEntityOfPage:url}
 :{'@type':'AutomotiveBusiness',name:'OtoTR Ekspertiz '+d.city+' '+d.district,telephone:'+'+mobile(d.phone),address:{'@type':'PostalAddress',streetAddress:d.address,addressLocality:d.district,addressRegion:d.city,addressCountry:'TR'},geo:{'@type':'GeoCoordinates',latitude:+d.lat,longitude:+d.lon},hasMap:d.mapsUrl,openingHoursSpecification:[[d.weekdays,['Monday','Tuesday','Wednesday','Thursday','Friday']],[d.saturday,['Saturday']],[d.sunday,['Sunday']]].filter(([time])=>time!=='Kapalı').map(([time,dayOfWeek])=>({'@type':'OpeningHoursSpecification',dayOfWeek,opens:time.split('-')[0],closes:time.split('-')[1]}))};
 return {'@context':'https://schema.org',...value,url,description:x.summary,image};
}

export function frontPosts(posts){
 const latest=posts.filter(p=>!p.scope||p.details.featured).sort((a,b)=>Date.parse(b.updated_at)-Date.parse(a.updated_at));
 const featured=latest.find(p=>p.details.featured);
 return [...new Set([...(featured?[featured]:[]),...latest])].slice(0,3)
}

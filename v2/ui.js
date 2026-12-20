import {frontPosts,branchData,phone,wa,slug,contact,lineup,cards,href,detail,route,h,schema} from './render.js';
let base=document.body.dataset.root;
const files=document.body.dataset.files||base;
const coast=document.documentElement.dataset.design==='kiyi';
const state=JSON.parse(document.getElementById('public-data').textContent);
const known=new Set(state.routes);
let records=state.items;

const $ = (q,el=document)=>el.querySelector(q);
const $$ = (q,el=document)=>[...el.querySelectorAll(q)];
const drawn = {
  phone:'<path d="M6.3 3H4a2 2 0 0 0-2 2.2C3 14 10 21 18.8 22a2 2 0 0 0 2.2-2v-2.4a2 2 0 0 0-1.4-1.9l-3.1-1a2 2 0 0 0-2 .5L13 16.6A16 16 0 0 1 7.4 11L9 9.5a2 2 0 0 0 .4-2l-1.1-3A2 2 0 0 0 6.3 3Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4M16.5 3v4M3 10h18m-13 5.3 2.6 2.4 5.1-4.8"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 12h8m-8 4h5"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.35"/>',
  shield:'<path d="M12 2.3c3 2.1 6 3 8.5 3v6.2c0 4.8-4 8.8-8.5 10.2C7.4 20.3 3.5 16.4 3.5 11.5V5.3c2.5 0 5.5-.9 8.5-3Z"/><path d="m8.5 12 2.4 2.4 4.9-5"/>',
  scan:'<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M3 12h18M8 9h8m-8 6h8"/>',
  wheel:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M2 11q10-4 20 0M12 14v8M3 12q7 2 8 10m2 0q1-8 8-10"/>',
  disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 5h.01m7 7h.01M12 19h.01M5 12h.01"/>',
  engine:'<path d="M3 9v7m0-3h3m0-5h2l2-2h5l2 3h2v2h3v6h-3v2H9l-3-3Zm4-5h5m-2.5 0v3"/>',
  compare:'<rect x="2" y="4" width="8" height="16" rx="2"/><rect x="14" y="4" width="8" height="16" rx="2"/><path d="M5 9h2m-2 4h2m10-4h2m-2 4h2"/>',
  location:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
  pin:'<path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  store:'<path d="M4 12v9h16v-9M2 9l2-6h16l2 6M2 9a3.33 3.33 0 0 0 6.67 0 3.33 3.33 0 0 0 6.66 0A3.33 3.33 0 0 0 22 9ZM8.67 9l.8-6m5.86 6-.8-6M9.5 21v-6h5v6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  done:'<path d="m5 12 5 5L20 7"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  qr:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm12 0h-1v3h3v4h4v-2m0-5v1h-2m-5 6v-1M6.5 6.5h.1m11 0h.1m-11 11h.1"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l3 2"/>'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+drawn[name]+'</svg>';}
$$('i[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const urlBase='https://ototr.com';
const packages=[
  {name:'Temel',price:'6.500',time:25,desc:'Kaporta, motor ve yürüyen aksamın durumunu öğrenmek isteyenler için.',features:['Kaporta ve boya ölçümü','Motor, şanzıman ve alt mekanik kontrolü','Yol testi ve dyno','OBD arıza taraması ve hasar kaydı sorgusu']},
  {name:'Uzman',price:'7.500',time:30,desc:'Temel paketin kontrollerine fren, süspansiyon ve güvenlik donanımlarını ekler.',features:['Temel paketteki tüm kontroller','Fren ve süspansiyon testleri','İç ve dış donanım, fiziksel airbag kontrolü','Conta kaçak testi ve üç aşamalı kilometre kontrolü']},
  {name:'Dolu Dolu',price:'12.500',time:40,desc:'Motorun durumunu ve aracın hasar geçmişini daha yakından incelemek isteyenler için.',features:['Uzman paketindeki teknik kontroller','Motor aşınma ve duman testleri','Mor ışık incelemesi','Tramer 360 ile hasar ve değişen parça detayları']},
  {name:'OtoTR 360 Güvence',price:'17.500',time:45,desc:'Kapsamlı ekspertizle birlikte uygun araçlara geri alım güvencesi sunar.',features:['Dolu Dolu paketindeki tüm kontroller','7 gün / 1.000 km geri alım güvencesi','En fazla 60 aylık ve 100.000 km’ye kadar araçlar','Güvence başvurusu yazılı koşullara göre değerlendirilir.']}
];
let branches=records.filter(x=>x.kind==='branch').map(branchData);
const points=[
  ['Kaporta & Boya','Boya kalınlığını parça parça ölçüyor, onarım izlerini ve değişen parçaları inceliyoruz.',['Boya kalınlığı ve lokal işlemler','Kaput, çamurluklar ve kapılar','Şasi, podye ve direkler'],0],
  ['İç Donanım','Kabin içindeki güvenlik ve konfor donanımlarını araçtaki mevcut ekipmana göre kontrol ediyoruz.',['Emniyet kemerleri ve uyarı lambaları','Cam, ayna ve klima kumandaları','Koltuklar ve iç döşemeler'],1],
  ['Fren & Süspansiyon','Fren kuvvetlerini ve süspansiyonun tekerlekler arasındaki dengesini değerlendiriyoruz.',['Ön ve arka aks fren kuvvetleri','Sağ ve sol tekerlekler arasındaki fark','Amortisör performansı'],1],
  ['Motor & Mekanik','Motorun çalışmasını, sıvı seviyelerini ve sızıntı izlerini inceliyor, bulguları rapora işliyoruz.',['Yağ ve soğutma sistemi','Rölanti ve motor sesi','Şanzıman ve alt mekanik'],0]
];
let chosen=2, branchId=state.branch||branches[0]?.id, tone=document.documentElement.dataset.tone, currentPoint=0;
const header=$('.header'), nav=$('#menu'), menuButton=$('.menu-button'), corp=$('#corporate'), corpButton=$('#kurumsal');
function openCorp(value){corp.hidden=!value;corpButton.setAttribute('aria-expanded',value)}
function openNav(value){nav.classList.toggle('open',value);menuButton.setAttribute('aria-expanded',value);menuButton.setAttribute('aria-label',value?'Menüyü kapat':'Menüyü aç');if(!value)openCorp(false)}
menuButton.onclick=()=>openNav(!nav.classList.contains('open'));
corpButton.onclick=()=>openCorp(corp.hidden);
document.addEventListener('click',event=>{
 if(!event.target.closest('.company'))openCorp(false);
 if(!header.contains(event.target)||event.target.closest('a, [data-panel]'))openNav(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!panel.open){if(!corp.hidden){openCorp(false);corpButton.focus()}else if(nav.classList.contains('open')){openNav(false);menuButton.focus()}}
});
function syncNav(){
 if(coast)header.classList.toggle('scrolled',scrollY>16);
 if(state.path)return;
 const links=$$('#menu>a[href^="#"]');
 const selected=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.34).at(-1);
 links.forEach(a=>{if(a===selected && $('#sorular').getBoundingClientRect().top>innerHeight*.34)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',syncNav,{passive:true});syncNav();
const choices=$$('.tones button[data-tone]');
const alternate=$('#classic-parts');
function mountLooks(){
 const sheet=$('link[href$="kiyi.css"]'),logo=$('.header .logo img'),car=$('.photograph img');
 const blocks=[$('.hero-copy .kicker'),$('.hero-copy p'),$('.gateways')];
 $$('i[data-i]',alternate.content).forEach(el=>el.outerHTML=icon(el.dataset.i));
 const other=[...alternate.content.children];
 const switcher=$('a.switch-look');
 const original={car:car.src,alt:car.alt,logo:logo.src};
 const nextCar=new Image(),nextLogo=new Image();
 nextCar.fetchPriority='low';nextLogo.fetchPriority='low';
 nextCar.src=files+'assets/hero.webp';nextLogo.src=files+'assets/ototr-logo.svg';
 return classic=>{
  // Replace only the visual elements. Branch, package and dialog state stay intact.
  sheet.disabled=classic;
  document.documentElement.classList.toggle('show-classic',classic);
  $('.horizon').hidden=classic;
  car.src=classic?nextCar.src:original.car;
  car.alt=classic?'Stüdyoda gümüş renkli spor otomobil':original.alt;
  logo.src=classic?nextLogo.src:original.logo;
  const source=classic?blocks:other,target=classic?other:blocks;
  source.forEach((el,i)=>el.replaceWith(target[i]));
  const previous=base;
  base=classic?files:document.body.dataset.root;
  for(const a of $$('a[href]')){
   const ref=a.getAttribute('href');
   if(a===switcher||!ref.startsWith(previous)||(previous!==files&&ref.startsWith(files)))continue;
   a.setAttribute('href',base+ref.slice(previous.length));
  }
  switcher.href=classic?'./':files;
  switcher.textContent=classic?'Kıyı tasarımı ↗':'Klasik tasarım ↗';
 };
}
const changeLook=alternate?mountLooks():null;
let transition, sequence=0;
function setTone(next,manual=false){
 if(!choices.some(b=>b.dataset.tone===next))return;
 const ticket=++sequence;
 const different=changeLook&&((tone==='klasik')!==(next==='klasik'));
 const apply=()=>{
  if(ticket!==sequence)return;
  if(different)changeLook(next==='klasik');
  tone=next;document.documentElement.dataset.tone=next;
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tone===next)));
  if(!coast)try{localStorage.setItem('ototr-tone',next)}catch{}
  if(coast){
   $('meta[name="theme-color"]').content=({kiyi:'#144e5d',bulut:'#273e64',cam:'#184e46',aksam:'#603d44',klasik:'#ffffff'})[next];
   if(manual){
    const url=new URL(location.href);
    if(next==='kiyi')url.searchParams.delete('renk');else url.searchParams.set('renk',next);
    history.replaceState(history.state,'',url);
   }
  }
 };
 if(manual&&different&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  transition?.skipTransition();
  transition=document.startViewTransition(apply);
 }else apply();
}
if(changeLook)setTone(new URLSearchParams(location.search).get('renk'));
if(!coast)try{setTone(localStorage.getItem('ototr-tone'))}catch{}
choices.forEach(b=>b.onclick=()=>setTone(b.dataset.tone,true));
function selectPoint(btn){
 currentPoint=Number(btn.dataset.point);
 $$('.point').forEach(b=>b.classList.toggle('active',b===btn))
}
$$('.point').forEach(b=>{
 b.addEventListener('mouseenter',()=>selectPoint(b));b.onfocus=()=>selectPoint(b);
 b.onclick=()=>{selectPoint(b);showPanel('point')};
});
function checks(items){return '<ul class="checks">'+items.map(label=>'<li>'+icon('done')+'<span>'+label+'</span></li>').join('')+'</ul>'}
function amount(i){return packages[i].price+' TL'}
function button(text,page,ico='calendar',style='primary'){return '<button class="btn '+style+'" data-panel="'+page+'">'+icon(ico)+text+'</button>'}
function official(path,text,ico='file',style='primary'){
 return '<a class="btn full '+style+'" href="'+urlBase+path+'" target="_blank" rel="noopener noreferrer">'+icon(ico)+text+'</a>';
}
if($('#package-list'))$('#package-list').innerHTML=packages.map((p,i)=>'<button class="select-row" data-pack="'+i+'"><span class="radio"></span><span class="copy">'+p.name+'<small>'+p.time+' dk</small></span><span class="rate">'+amount(i)+'</span></button>').join('');
function selectPackage(i){
 chosen=i;if(!$('#package-info'))return;const p=packages[i];
 $$('[data-pack]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.pack)===i));
 $('#package-info').innerHTML='<h3>'+p.name+'</h3><p>'+p.desc+'</p>'+checks(p.features)+(i===3?'<button class="text-action" data-panel="guarantee">Güvence koşullarını incele</button>':'')+button('Bu Paketle Randevu Al','book');
}
$$('[data-pack]').forEach(b=>b.onclick=()=>selectPackage(+b.dataset.pack));selectPackage(chosen);
const normalize=t=>t.toLocaleLowerCase('tr-TR').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const branchList=$('#branch-list'),branchInfo=$('#branch-info'),branchFilter=$('#branch-filter'),locationMsg=$('#location-message');
let distances=null;
function selectBranch(id){
 branchId=id;
 const b=branches.find(x=>x.id===id);if(!b)return;
 setDock(b);if(!branchInfo)return;
 $$('[data-branch]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.branch)===id));
 const record=records.find(x=>x.kind==='branch'&&+x.details.bookingId===id);
 branchInfo.hidden=false;
 branchInfo.innerHTML='<h3>'+h(b.city)+' '+h(b.town)+'</h3><p>'+h(b.address)+'</p><a class="call" href="'+phone(b.phone)+'">'+icon('phone')+h(b.phone)+'</a><p class="hours">Hafta içi '+h(b.hours)+'<br>'+h(b.weekend)+'</p><div class="actions">'+button('Randevu Al','book')+'<a class="btn secondary" href="'+h(b.map)+'" target="_blank" rel="noopener noreferrer">'+icon('map')+'Yol Tarifi</a></div><div class="morelinks"><a href="'+href(record,base,known)+'">Şube detayları</a><a href="'+wa(b.wa)+'" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>';
}
function renderBranches(nearest=false){
 if(!branchFilter)return;
 const search=normalize(branchFilter.value.trim());
 let list=branches.filter(b=>normalize([b.city,b.town,b.city,b.address].join(' ')).includes(search));
 if(distances)list.sort((a,b)=>distances[a.id]-distances[b.id]);
 branchList.innerHTML=list.map(b=>'<button class="select-row" data-branch="'+b.id+'">'+icon('pin')+'<span class="copy">'+h(b.town)+'<small>'+h(b.city)+(distances?' · '+distances[b.id].toLocaleString('tr-TR',{maximumFractionDigits:1})+' km (kuş uçuşu)':'')+'</small></span><span class="radio"></span></button>').join('');
 if(!list.length){
  branchInfo.hidden=true;setDock();
  branchList.innerHTML='<p>Bu bölgede şube bulunamadı.</p><button class="text-action" id="all-branches">Tüm şubeleri göster</button>';
  $('#all-branches').onclick=()=>{branchFilter.value='';renderBranches()};return;
 }
 $$('[data-branch]').forEach(b=>b.onclick=()=>selectBranch(+b.dataset.branch));
 selectBranch(nearest||!list.some(b=>b.id===branchId)?list[0].id:branchId)
}
if(branchFilter){
 branchFilter.oninput=()=>{locationMsg.hidden=true;renderBranches()};
 renderBranches();
}
function distance(lat,lon,b){
 const rad=Math.PI/180;
 const a=Math.sin((b.lat-lat)*rad/2)**2+Math.cos(lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-lon)*rad/2)**2;
 return 12742*Math.asin(Math.sqrt(a))
}
if($('#locate'))$('#locate').onclick=()=>{
 const btn=$('#locate');
 const done=msg=>{btn.disabled=false;locationMsg.hidden=false;locationMsg.textContent=msg};
 const fail=()=>done('Konum alınamadı. Şehir veya ilçe adıyla arayabilirsiniz.');
 if(!navigator.geolocation){fail();return}
 btn.disabled=true;locationMsg.textContent='En yakın şube belirleniyor…';locationMsg.hidden=false;
 navigator.geolocation.getCurrentPosition(({coords})=>{
  marked=true;distances=Object.fromEntries(branches.map(b=>[b.id,distance(coords.latitude,coords.longitude,b)]));branchFilter.value='';renderBranches(true);done('Şubeler size olan uzaklığa göre sıralandı.');
 },fail,{timeout:9000,maximumAge:300000});
};

const panel=$('#panel'), content=$('#panel-content'), title=$('#panel-title');
let reportSession=0;
const external=' target="_blank" rel="noopener noreferrer"';
function options(items,value){return items.map(([id,n])=>'<option value="'+id+'" '+(id===value?'selected':'')+'>'+h(n)+'</option>').join('')}
function openBooking(){
 title.textContent='Ekspertiz randevusu';
 if(!branches.length){content.innerHTML=official('/randevu','Güncel Randevu Takvimi');return}

 content.innerHTML='<p>Şubenizi ve paketinizi seçin. Gün ve saat için OtoTR randevu takvimine geçin.</p><div class="panel-fields">'+
 '<label class="field">Şube<select id="book-branch">'+options(branches.map(b=>[b.id,b.city+' / '+b.town]),branchId)+'</select></label>'+
 '<label class="field">Ekspertiz paketi<select id="book-pack">'+options(packages.map((p,i)=>[i,p.name+' · '+amount(i)]),chosen)+'</select></label>'+
 '<div class="summary-box" id="booking-summary" aria-live="polite"></div></div><a class="btn full primary" id="booking-link"'+external+'>'+icon('calendar')+'Uygun Saatleri Gör</a><p class="subnote">Randevu, takvimde bilgilerinizi doldurup onayladıktan sonra kesinleşir.</p>';
 const refresh=()=>{
  const i=+$('#book-pack').value, id=+$('#book-branch').value;
  const p=packages[i], b=branches.find(item=>item.id===id);
  const url=new URL('/randevu',urlBase);url.searchParams.set('branch',id);url.searchParams.set('package',i===3?'OTOTR 360 Güvence':p.name);
  $('#booking-link').href=url.href;
  $('#booking-summary').innerHTML='<span>Yaklaşık süre</span><b>'+p.time+' dk</b><span>KDV dahil tutar</span><b>'+amount(i)+'</b><span>Şube telefonu</span><b><a href="'+phone(b.phone)+'">'+h(b.phone)+'</a></b>';
  if(i===3)$('#booking-summary').insertAdjacentHTML('afterend','<a href="'+urlBase+'/geri-alim-garantisi" class="text-action" id="terms" '+external+'>Geri alım koşullarını inceleyin</a>');
 };
 const update=()=>{$('#terms')?.remove();refresh()};
 $('#book-pack').onchange=update;$('#book-branch').onchange=update;refresh();
 $('#booking-link').onclick=()=>{selectPackage(+$('#book-pack').value);if(branchFilter){marked=true;branchFilter.value='';branchId=+$('#book-branch').value;renderBranches()}};
}
function openCompare(){
 title.textContent='Paketleri karşılaştırın';
 const rows=[['Kaporta ve boya',0],['Motor ve alt mekanik',0],['OBD arıza taraması',0],['Yol testi ve dyno',0],['Fren ve süspansiyon',1],['İç ve dış donanım',1],['Fiziksel airbag kontrolü',1],['Conta kaçak testi',1],['Üç aşamalı KM kontrolü',1],['Motor aşınma testi',2],['Mor ışık ve duman testi',2],['Tramer 360',2],['Geri alım güvencesi',3]];
 content.innerHTML='<div class="table-box" tabindex="0" role="region" aria-label="Paket karşılaştırma tablosu"><table><thead><tr><th scope="col">Kontroller</th>'+packages.map((p,i)=>'<th scope="col">'+p.name+'<small>'+amount(i)+'</small></th>').join('')+'</tr></thead><tbody>'+rows.map(([label,from])=>'<tr><td>'+label+'</td>'+packages.map((p,i)=>i>=from?'<td aria-label="Dahil">'+icon('done')+'</td>':'<td aria-label="Kapsam dışı">—</td>').join('')+'</tr>').join('')+'<tr><td>Randevu</td>'+packages.map((p,i)=>'<td><button data-choose="'+i+'" aria-label="'+p.name+' paketini seç">Seç</button></td>').join('')+'</tr></tbody></table></div><p class="subnote">Fiyatlara KDV dahildir. 360 Güvence için <a class="text-action" style="display:inline" href="https://ototr.com/geri-alim-garantisi"'+external+'>uygunluk koşulları</a> geçerlidir.</p>';
}
function showPoint(){
 const [label,desc,items,idx]=points[currentPoint];
 title.textContent=label;content.innerHTML='<p>'+desc+'</p>'+checks(items)+'<p class="subnote">'+(idx===0?'Tüm ekspertiz paketlerinde yer alır.':'Uzman, Dolu Dolu ve OtoTR 360 Güvence paketlerinde yer alır.')+'</p><button class="btn primary full" id="explore">Paketleri İncele</button>';
 $('#explore').onclick=()=>{panel.close();selectPackage(idx);location.href=base+'paketler/'};
}
function openPartner(){
 title.textContent='Franchise başvurusu';
 content.innerHTML='<div class="tabs"><button aria-pressed="true" id="application">Ön Başvuru</button><button aria-pressed="false" id="partnership">Ön Görüşme</button></div><div id="partner-flow"></div>';
 const flow=$('#partner-flow');
 function update(apply){
  $('#application').setAttribute('aria-pressed',apply);$('#partnership').setAttribute('aria-pressed',!apply);
  if(apply){
   flow.innerHTML='<p class="panel-copy">OtoTR iş ortaklığı için hedef bölgenizi ve yatırım planınızı ön başvuru formunda paylaşın.</p>'+checks(['En az 100 m² cihaz alanı ve 5 m tavan yüksekliği','5 km sürüş mesafesinde bölge koruması','Merkezden kurulum ve eğitim desteği'])+official('/franchise#basvuru','Ön Başvuru Formunu Aç','store')+'<p class="subnote">Başvurunuzu ototr.com üzerindeki formdan doğrudan genel merkeze gönderirsiniz.</p>';
  }else{
   flow.innerHTML='<p class="panel-copy">Şube açmayı düşündüğünüz bölgeyi yazın. Genel merkezle görüşmek için mesajınızı hazırlayalım.</p><form id="contact-form" class="panel-form"><label class="field">Yatırım ili<input name="city" required maxlength="40" autocomplete="address-level1" placeholder="Örn. Bursa"></label><label class="field">İlçe<input name="district" required maxlength="55" autocomplete="address-level2" placeholder="Örn. Nilüfer"></label><label class="field">Lokasyon durumu<select name="place"><option>Yer arıyorum</option><option>Hazır bir yerim var</option><option>Mevcut işletmemi dönüştürmek istiyorum</option></select></label><button type="submit" class="btn full primary">WhatsApp’ta Devam Et</button></form><p class="subnote">Göndermeden önce mesajı WhatsApp’ta düzenleyebilirsiniz. Bu görüşme ön başvuru yerine geçmez.</p>';
   $('#contact-form').onsubmit=e=>{
    e.preventDefault();const form=e.currentTarget;
    for(const inp of $$('input',form)){if(!inp.value.trim()){inp.value='';inp.reportValidity();return}}
    const d=new FormData(form);
    const msg='Merhaba, '+d.get('city').trim()+' / '+d.get('district').trim()+' bölgesinde OtoTR franchise yatırımı hakkında görüşmek istiyorum. '+d.get('place')+'.';
    window.open('https://wa.me/905527415143?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')
   }
  }
 }
 $('#application').onclick=()=>update(true);$('#partnership').onclick=()=>update(false);update(true);
}
function openReport(){
 title.textContent='Online rapor';
 content.innerHTML='<div class="tabs"><button id="report-main" aria-pressed="true">Tam Rapor</button><button id="report-check" aria-pressed="false">Rapor Doğrulama</button></div><div id="report-flow"></div>';
 const flow=$('#report-flow');
 function render(full){
  const session=++reportSession;
  $('#report-main').setAttribute('aria-pressed',full);$('#report-check').setAttribute('aria-pressed',!full);
  if(!full){
   flow.innerHTML='<img class="report-hero" src="'+files+'assets/rapor.jpg" alt="Örnek OtoTR rapor kapağı"><p class="panel-copy">Rapor numaranız ve plakanızla kaydın teknik özetini doğrulayın. Tam rapora yalnızca size gönderilen bağlantı veya QR kodla erişebilirsiniz.</p>'+official('/rapor-sorgula','Raporu Doğrula')+'<p class="subnote">Rapor numarası her sayfanın üstünde ve son sayfadaki QR kodun altındadır.</p>';
   return;
  }
  flow.innerHTML='<p class="panel-copy">OtoTR’nin size gönderdiği özel bağlantıyı yapıştırın veya raporunuzdaki QR kodun fotoğrafını seçin.</p><form class="panel-form" id="report-link"><label class="field">Rapor bağlantısı<input type="text" inputmode="url" autocomplete="off" spellcheck="false" autocapitalize="off" id="private-url" placeholder="https://ototr.com/…" required></label><button class="btn primary full" type="submit">'+icon('file')+'Raporumu Aç</button></form><div class="or">veya</div><input type="file" id="codefile" hidden accept="image/jpeg,image/png,image/webp,image/heic,image/heif"><button class="btn secondary upload" id="upload">'+icon('qr')+'QR Kod Fotoğrafı Seç</button><p class="error" role="alert" id="code-error" hidden></p><p class="subnote">QR fotoğrafı yalnızca cihazınızda okunur. Bağlantı ve fotoğraf bu sitede saklanmaz.</p><button id="report-lost" class="text-action">Bağlantım yok, şubemi bul</button>';
  const field=$('#private-url'),error=$('#code-error'),file=$('#codefile'),upload=$('#upload');
  function message(msg){error.hidden=false;error.textContent=msg}
  function parseReport(value){
   let u;try{u=new URL(value.trim())}catch{return null}
   if(u.protocol!=='https:'||u.port||u.username||u.password||!['ototr.com','ototr.com.tr'].some(d=>u.hostname===d||u.hostname.endsWith('.'+d))||u.pathname==='/'&&!u.search&&!u.hash)return null;
   return u.href;
  }
  field.oninput=()=>{error.hidden=true};
  $('#report-link').onsubmit=e=>{
   e.preventDefault();const href=parseReport(field.value);
   if(!href){message('Size gönderilen, ototr.com veya ototr.com.tr alan adına ait tam HTTPS bağlantısını girin.');field.focus();return}
   window.open(href,'_blank','noopener,noreferrer')
  };
  $('#report-lost').onclick=()=>{panel.close();location.href=base+'subeler/'};
  upload.onclick=()=>file.click();
  file.onchange=async()=>{
   const img=file.files[0];if(!img)return;
   file.value='';error.hidden=true;upload.disabled=true;upload.textContent='Kod okunuyor…';field.value='';
   try{
    const data=await readPhoto(img);if(session!==reportSession)return;
    const link=data&&parseReport(data);
    if(!link){message(data?'Bu kod doğrulanabilir bir OtoTR bağlantısı içermiyor.':'QR kod okunamadı. Kodu yakından, net ve tam olarak gösteren bir fotoğraf seçin.');return}
    field.value=link;field.focus();field.select();
   }catch{message('Fotoğraf okunamadı. JPG veya PNG deneyin ya da size iletilen bağlantıyı kullanın.')}
   finally{upload.disabled=false;upload.innerHTML=icon('qr')+'QR Kod Fotoğrafı Seç'}
  };
 }
 $('#report-main').onclick=()=>render(true);$('#report-check').onclick=()=>render(false);render(true)
}
async function readPhoto(file){
 if(file.size>25*1024*1024)throw new Error('size');
 if(!window.jsQR)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=files+'assets/jsQR.js';s.onload=resolve;s.onerror=reject;document.head.append(s)});
 const bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');
 const scale=Math.min(1,2200/Math.max(bitmap.width,bitmap.height));const w=canvas.width=Math.ceil(bitmap.width*scale),h=canvas.height=Math.ceil(bitmap.height*scale);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,w,h);bitmap.close();
 const result=window.jsQR(ctx.getImageData(0,0,w,h).data,w,h);canvas.width=0;return result?.data;
}
function showPanel(page){
 reportSession++;content.innerHTML='';panel.dataset.page=page;
 switch(page){
 case 'point':showPoint();break;
 case 'book':openBooking();break;
 case 'compare':openCompare();break;
 case 'partner':openPartner();break;
 case 'report':openReport();break;
 case 'guarantee':
  title.textContent='Geri alım güvencesi';
  content.innerHTML='<p>OtoTR 360 Güvence paketinde, satın alma anında mevcut olup ekspertiz kapsamında incelenen ve raporda belirtilmeyen kritik kusurlar için geri alım başvurusu değerlendirilir.</p>'+checks(['7 gün / 1.000 km sınırı','En fazla 60 aylık araç','En fazla 100.000 km'])+'<p class="subnote">Her araç veya kusur kapsama girmez. Yayımlanan şartlar ve istisnalar geçerlidir. Bu güvence bir sigorta ürünü değildir.</p>'+official('/geri-alim-garantisi','Tüm Koşulları İncele','shield','secondary')+'<button class="text-action" data-choose="3">360 Güvence ile randevu al</button>';break;
 case 'about':
  title.textContent='OtoTR Ekspertiz';
  content.innerHTML='<img class="partner-photo" src="'+files+'assets/nilufer.webp" alt="OtoTR şube konsepti"><p>İkinci el araç alımında kaporta, motor, mekanik ve güvenlik kontrollerini yapıyor, ölçümleri ve bulguları tek bir dijital raporda topluyoruz. Nilüfer, İnegöl ve Gebze şubelerimizde aynı rapor düzenini kullanıyoruz.</p>'+official('/kurumsal','OtoTR’yi Tanıyın','store','secondary');break;
 default:return
 }
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;$('.close').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const panelButton=e.target.closest('[data-panel]'),packageButton=e.target.closest('[data-choose]');
 if(panelButton){if(panelButton.dataset.location)selectBranch(+panelButton.dataset.location);showPanel(panelButton.dataset.panel)}
 if(packageButton){selectPackage(+packageButton.dataset.choose);showPanel('book')}
});
$('.close').onclick=()=>panel.close();
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
panel.addEventListener('close',()=>{reportSession++;content.replaceChildren()});


// Quick actions are contextual on location pages. No location lookup until requested.
function setDock(branch){
 const d=$('.dock');
 if(!d)return;
 const number=branch?.phone||'0552 741 51 43';
 const label=branch?branch.town:'Genel merkez';
 const call=$('.dial',d),chat=$('.chat',d),maps=$('.drive',d);
 call.href=phone(number);chat.href=wa(branch?.wa||number);
 call.setAttribute('aria-label',label+' · Ara '+number);
 chat.setAttribute('aria-label',label+' · WhatsApp');
 maps.href=branch?.map||(state.path?base+'subeler/':'#subeler');
 maps.target=branch?'_blank':'_self';
 maps.setAttribute('aria-label',branch?label+' yol tarifi':'Konum için şube seçin');
 $('.docklabel',d).textContent='Ara';
 call.title=label+' · '+number;chat.title=label+' · WhatsApp';
}
function populate(rows){
 records=rows;
 branches=records.filter(x=>x.kind==='branch').map(branchData);
 const news=records.filter(x=>x.kind==='blog');
 const visibleBranch=branches.find(b=>b.id===branchId);
 branchId=visibleBranch?.id||branches[0]?.id;if(distances&&branches.some(b=>!(b.id in distances)))distances=null;
 if(branchList)renderBranches();
 if(branchInfo?.hidden||(!state.branch&&state.path!=='subeler'&&!marked&&(!branchList||!branchFilter.value)))setDock();
 else setDock(branches.find(b=>b.id===branchId));
 for(const place of $$('.lineup'))place.innerHTML=lineup(rows.filter(x=>!place.dataset.city||slug(x.details.city)===place.dataset.city),base,known);
 const latest=$('#news');
 if(latest){
  const articles=state.path==='blog'?news:frontPosts(news);
  latest.innerHTML=cards(articles,base,known);
 }
 const dest=$('#publication');
 if(dest){
  const q=new URLSearchParams(location.search),key=state.key||q.get('slug'),kind=state.kind||q.get('tur');
  const rec=rows.find(x=>x.slug===key&&x.kind===kind);
  if(rec){
   if(rec.body){
    dest.innerHTML=detail(rec,records,base,known,files);
    dest.dataset.updated=rec.updated_at;
    document.title=rec.details.seoTitle || rec.title+' | OtoTR Ekspertiz';
    $('meta[name="description"]').content=rec.details.seoDescription||rec.summary;
    if(rec.details.noindex)$('meta[name="robots"]').content='noindex,follow,noarchive';
    for(const [key,value] of Object.entries({title:document.title,description:$('meta[name="description"]').content,image:rec.details.shareImage||rec.details.image,url:'https://ototr.com/'+route(rec)}))if(value)$('meta[property="og:'+key+'"]').content=value;
    const ld=$('#record-schema');if(ld)ld.textContent=JSON.stringify(schema(rec,'https://ototr.com/'));
   }
   const slot=branches.find(b=>b.slug===rec.scope);if(slot)selectBranch(slot.id);
  }else{
   dest.innerHTML='<div class="wrap inside"><h1>Yayın bulunamadı</h1><p>Bu içerik yayından kaldırılmış olabilir.</p><a class="text-action" href="'+base+'">Ana sayfaya dön</a></div>';
   setDock();
  }
 }
 filterArticles()
}
let marked=false;
branchList?.addEventListener('click',e=>{if(e.target.closest('[data-branch]'))marked=true});
function filterArticles(){
 const q=$('#query-blog');if(!q)return;
 const match=normalize(q.value.trim());let n=0;
 for(const a of $$('.story')){
  const show=normalize(a.innerText||a.textContent).includes(match);
  a.hidden=!show;if(show)n++;
 }
 const archive=$('.blog-index h2');if(archive)archive.hidden=!$('.story:not([hidden])',archive.nextElementSibling);
 $('#story-count').textContent=n? n+' yazı':'Bu arama için yazı bulunamadı.';
}
$('#query-blog')?.addEventListener('input',filterArticles);
$('#forget')?.addEventListener('click',()=>{
 try{localStorage.removeItem('ototr-tone')}catch{}
 if(!coast)document.documentElement.dataset.tone='gumus';
 $('#forget').textContent='Renk tercihi sıfırlandı'
});
if(!state.branch&&state.path!=='subeler')setDock();
else setDock(branches.find(b=>b.id===(state.branch||branchId)));
filterArticles();
if(state.path==='yayin'){
 $('#publication').innerHTML='<div class="wrap inside"><p role="status">Yayın yükleniyor…</p></div>'
}
const api=window.OTOTR.api+'/content';
async function refreshPublic(){
 try{
  const response=await fetch(api,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(45000)});
  if(!response.ok)throw Error('network');
  const {items}=await response.json();
  if(!Array.isArray(items))throw Error('data');
  if(panel.open)panel.addEventListener('close',()=>populate(items),{once:true});else populate(items);
 }catch{
  if(state.path==='yayin'&&$('#publication [role=status]'))$('#publication').innerHTML='<div class="wrap inside"><p>Yayın servisine ulaşılamadı.</p><button class="text-action" id="retry">Tekrar Dene</button></div>';
  if($('#retry'))$('#retry').onclick=()=>location.reload();
 }
}
refreshPublic();
window.addEventListener('pageshow',e=>{if(e.persisted)refreshPublic()});


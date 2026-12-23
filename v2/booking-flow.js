import {packages} from './package-data.js?v=1';

const root=document.querySelector('.booking-flow');
if(root){
 const $=s=>root.querySelector(s);
 const base=document.body.dataset.files||'../';
 const data=JSON.parse(document.querySelector('#public-data').textContent);
 const photos={
  'bursa-nilufer-oto-ekspertiz':['assets/nilufer.webp',''],
  'bursa-inegol-oto-ekspertiz':['assets/migrated/c3f55a0d-4755-4b04-97db-dbb297bae951.webp',''],
  'kocaeli-gebze-oto-ekspertiz':['assets/migrated/ototr-konsept-subesi.jpeg','Temsili şube görseli']
 };
 const branches=data.items.filter(x=>x.kind==='branch'&&photos[x.slug]);
 // İnegöl has no published branch_id mapping in the current backend snapshot.
 const available=slug=>slug!=='bursa-inegol-oto-ekspertiz';
 const extra=[
  ['İlk genel kontrolü isteyenler için.','Kaporta, motor ve temel mekanik incelemeye odaklanır.'],
  ['Fren ve güvenlik kontrollerini de isteyenler için.','Temel pakete fren, süspansiyon ve güvenlik kontrollerini ekler.'],
  ['Motor ve hasar geçmişini ayrıntılı incelemek isteyenler için.','Motor aşınma, duman, mor ışık ve Tramer 360 incelemelerini ekler.'],
  ['Geri alım güvencesi koşullarını değerlendirmek isteyenler için.','Dolu Dolu kapsamına, uygun araçlar için geri alım güvencesini ekler.']
 ];
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=v=>String(v).toLocaleLowerCase('tr-TR').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
 const plusDays=(s,n)=>new Date(Date.parse(s+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
 const params=new URLSearchParams(location.search);
 const pi=params.get('paket');
 let pack=pi!==null&&/^[0-3]$/.test(pi)?+pi:null;
 let branch=branches.find(b=>b.slug===params.get('sube')&&available(b.slug))||null;
 let step=pack===null||branch?1:2, completed=false, last='',requestId='',busy=false;
 const form=$('#booking-form'),date=form.elements.preferredDate,time=form.elements.preferredTime;
 date.min=day();date.max=plusDays(day(),90);
 function summary(){
  const p=pack===null?null:packages[pack], d=branch?.details;
  const values=[['Paket',p?.name||'Seçilmedi'],['Şube',d?d.city+' · '+d.district:'Seçilmedi'],
   ['Süre',p?'Yaklaşık '+p.time+' dk':'—'],['Tutar',p?p.price+' TL':'—'],
   ['Tarih',date.value?date.value.split('-').reverse().join('.'):'Seçilmedi'],['Saat',time.value||'Seçilmedi']];
  $('#booking-summary-values').innerHTML=values.map(([k,v])=>'<div'+(k==='Tutar'?' class="booking-total"':'')+'><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('');
 }
 function go(n,focus=true){
  if(completed)return;
  step=n;
  if(n===1)renderPackages();
  changePack.hidden=n===1;
  root.querySelectorAll('[data-step-panel]').forEach(p=>p.hidden=+p.dataset.stepPanel!==n);
  root.querySelectorAll('[data-go-step]').forEach(b=>{
   const k=+b.dataset.goStep;b.disabled=(n===1&&k>1)||k===2&&pack===null||k===3&&(pack===null||!branch);
   if(k===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
  summary();
  if(focus){const h=$('[data-step-panel="'+n+'"] h2');h?.focus({preventScroll:true});root.scrollIntoView({behavior:'smooth',block:'start'})}
 }
 function renderPackages(){
  $('[data-step-panel="1"] .booking-intro').textContent=pack===null?'Kapsamları, süreleri ve fiyatları karşılaştırın.':
   'Seçili paket: '+packages[pack].name+'. İsterseniz başka bir paket seçebilirsiniz.';
  const icons=[
   '<path d="M3 13h18l-2-6H5zM5 13v5h3m11-5v5h-3M7 16h2m6 0h2"/>',
   '<path d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6"/>',
   '<path d="M4 12h4l2-7 4 14 2-7h4"/>',
   '<path d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM9 12l2 2 4-5"/>'
  ];
  $('#booking-packages').innerHTML=packages.map((p,i)=>{
   const selected=pack===i;
   return '<article data-card-pack="'+i+'" class="booking-card'+(selected?' booking-selected':'')+'">'+
    '<div class="package-card-top"><span class="package-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[i]+'</svg></span>'+
    '<div class="package-card-title"><h3>'+esc(p.name)+'</h3><strong>'+p.price+' TL</strong></div></div>'+
    '<div class="package-meta"><span class="package-duration">◷ Yaklaşık '+p.time+' dk</span>'+
    (selected?'<span class="booking-selected-label">✓ Seçili paket</span>':i===2?'<span class="package-popular">En çok tercih edilen</span>':'')+'</div>'+
    '<p class="package-audience">'+esc(extra[i][0])+'</p>'+
    '<div class="package-coverage"><b>Dahil olan kontroller</b><ul>'+p.features.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
    '<p class="package-difference"><b>Öne çıkan fark</b><span>'+esc(extra[i][1])+'</span></p>'+
    '<button class="btn primary" type="button" '+(selected?'data-continue-pack="true"':'data-select-pack="'+i+'"')+'>'+(selected?'Seçili Paketle Devam Et':'Bu Paketi Seç')+'</button></article>';
  }).join('');
 }
 const changePack=document.createElement('button');
 changePack.type='button';changePack.className='btn secondary booking-change-pack';
 changePack.textContent='Paketi değiştir';changePack.addEventListener('click',()=>go(1));
 $('.booking-summary').append(changePack);
 function renderBranches(){
  const q=norm($('#booking-search').value.trim());
  const filtered=branches.filter(b=>norm(b.details.city+' '+b.details.district+' '+b.details.address).includes(q));
  $('#booking-branches').innerHTML=filtered.map(b=>{
   const d=b.details,[photo,note]=photos[b.slug];
   return '<article class="booking-card"><img src="'+base+photo+'" alt="'+esc(d.city+' '+d.district+' şube görseli')+'" loading="lazy">'+
    (note?'<p class="booking-image-note">'+note+'</p>':'')+'<h3>'+esc(d.city+' · '+d.district)+'</h3><p>'+esc(d.address)+'</p>'+
    '<p>Hafta içi '+esc(d.weekdays)+'<br>Cumartesi '+esc(d.saturday)+'<br>Pazar '+esc(d.sunday)+'</p>'+
    (d.googleRatingVerified===true&&Number.isFinite(+d.googleRating)?'<p>Google '+esc(d.googleRating)+'/5</p>':'')+
    '<p><a href="'+esc(d.mapsUrl)+'" target="_blank" rel="noopener noreferrer">Yol tarifi ↗</a></p>'+
    (available(b.slug)?'<button type="button" class="btn primary" data-select-branch="'+esc(b.slug)+'">Bu Şubeyi Seç</button>':'<p class="booking-hint">Bu şube için online talep bağlantısı henüz etkin değil.</p>')+'</article>';
  }).join('')||'<p>Aramanıza uygun şube bulunamadı.</p>';
 }
 function times(){
  const previous=time.value;time.replaceChildren(new Option('Saat seçin',''));
  if(!date.value||!branch){$('#booking-hours').textContent='Saat seçenekleri için tarih seçin.';summary();return}
  const weekday=new Date(date.value+'T12:00:00Z').getUTCDay(),d=branch.details;
  const range=weekday===0?d.sunday:weekday===6?d.saturday:d.weekdays;
  const m=String(range||'').match(/^(\d{2}):(\d{2})\s*[-–]\s*(\d{2}):(\d{2})$/);
  const hint=$('#booking-hours');
  if(!m){hint.textContent='Şube bu gün kapalı veya çalışma saati bulunmuyor. Başka bir gün seçin.';summary();return}
  // The current intake service accepts half-hour slots within these windows.
  const weekend=weekday===0||weekday===6;
  const start=Math.max(+m[1]*60 + +m[2],weekend?540:510),end=Math.min(+m[3]*60 + +m[4],weekend?1020:1110);
  const nowParts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const now=+nowParts.hour*60 + +nowParts.minute;
  for(let i=Math.ceil(start/30)*30;i<end;i+=30){
   if(date.value===day()&&i<=now)continue;
   const t=String(Math.floor(i/60)).padStart(2,'0')+':'+String(i%60).padStart(2,'0');time.add(new Option(t,t));
  }
  time.add(new Option('Fark etmez','Fark etmez'));
  if([...time.options].some(o=>o.value===previous))time.value=previous;
  hint.textContent='Şube çalışma saatleri: '+range+'. Saat tercihiniz şube tarafından onaylanır.';
  summary();
 }
 root.addEventListener('click',e=>{
  const next=e.target.closest('[data-continue-pack]'),card=e.target.closest('[data-card-pack]'),b=e.target.closest('[data-select-branch]'),nav=e.target.closest('[data-go-step]'),back=e.target.closest('[data-back]');
  if(next){if(pack!==null){if(branch){times();go(3)}else go(2)}return}
  if(card){
   const i=+card.dataset.cardPack;
   if(pack!==i){pack=i;renderPackages();summary();$('#booking-packages [data-card-pack="'+i+'"] button')?.focus({preventScroll:true})}
   return;
  }
  if(b&&available(b.dataset.selectBranch)){branch=branches.find(x=>x.slug===b.dataset.selectBranch)||null;times();go(3)}
  if(nav&&!nav.disabled)go(+nav.dataset.goStep);
  if(back)go(+back.dataset.back);
 });
 $('#booking-search').addEventListener('input',renderBranches);
 $('#booking-locate').addEventListener('click',()=>{
  const msg=$('#booking-location-status');
  if(!navigator.geolocation){msg.textContent='Konum desteklenmiyor. İl veya ilçe ile arayabilirsiniz.';return}
  msg.textContent='Konum izni bekleniyor…';
  navigator.geolocation.getCurrentPosition(pos=>{
   const {latitude,longitude}=pos.coords;
   const distance=b=>Math.hypot((+b.details.lat-latitude), (+b.details.lon-longitude)*Math.cos(latitude*Math.PI/180));
   const nearest=[...branches].filter(b=>b.details.lat&&b.details.lon).sort((a,b)=>distance(a)-distance(b))[0];
   if(nearest){$('#booking-search').value=nearest.details.district;renderBranches();msg.textContent='Konumunuza en yakın şube gösteriliyor.'}
   else msg.textContent='Konuma göre şube bulunamadı.';
  },()=>{msg.textContent='Konum alınamadı. İl veya ilçe ile arayabilirsiniz.'},{timeout:10000,maximumAge:60000});
 });
 date.addEventListener('change',times);time.addEventListener('change',summary);
 const phone=form.elements.phone;
 function validatePhone(){
  const normalized=phone.value.replace(/[\s()+-]/g,'').replace(/^90/,'0');
  phone.setCustomValidity(!normalized||/^05\d{9}$/.test(normalized)?'':'Geçerli bir Türkiye cep telefonu girin.');
 }
 phone.addEventListener('input',validatePhone);
 form.addEventListener('submit',async e=>{
  e.preventDefault();validatePhone();if(busy||completed||pack===null||!branch||!form.reportValidity())return;
  const payload={fullName:form.elements.fullName.value.trim(),phone:form.elements.phone.value.trim(),
   brandModel:form.elements.brandModel.value.trim(),plate:form.elements.plate.value.trim(),
   preferredDate:date.value,preferredTime:time.value,branchSlug:branch.slug,
   service:pack===3?'OTOTR 360 Güvence':packages[pack].name,kvkkConsent:form.elements.kvkkConsent.checked};
  const signature=JSON.stringify(payload);
  if(signature!==last||!requestId){last=signature;requestId=crypto.randomUUID()}
  payload.requestId=requestId;
  const out=$('#booking-result'),submit=form.querySelector('[type=submit]');
  busy=true;submit.disabled=true;out.dataset.error='false';out.textContent='Talebiniz kaydediliyor…';
  try{
   const r=await fetch(window.OTOTR.intakeApi+'/appointment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
   const result=await r.json();
   if(!r.ok||result.ok!==true||typeof result.referenceNo!=='string'||!result.referenceNo)throw Error(result.error||'Kayıt onayı alınamadı. Yeniden deneyin.');
   completed=true;
   root.querySelectorAll('[data-step-panel]').forEach(p=>p.hidden=true);
   $('#booking-steps').hidden=true;
   const success=$('#booking-success');success.hidden=false;
   success.innerHTML='<h2 tabindex="-1">Randevu talebiniz alındı.</h2><p>Şubemiz tarih ve saat tercihinizi değerlendirerek sizinle iletişime geçecektir.</p><p><b>Talep numarası</b> '+esc(result.referenceNo)+'</p><p><b>Paket</b> '+esc(packages[pack].name)+'</p>';
   success.querySelector('h2').focus();out.textContent='';
  }catch(err){
   out.dataset.error='true';out.textContent=err.name==='TimeoutError'?'Bağlantı zaman aşımına uğradı. Aynı bilgilerle yeniden deneyin.':err.message==='Failed to fetch'?'Kayıt servisine ulaşılamadı. Talep onaylanmadı. Lütfen tekrar deneyin.':err.message;
  }finally{busy=false;submit.disabled=false}
 });
 renderBranches();times();go(step,false);
}

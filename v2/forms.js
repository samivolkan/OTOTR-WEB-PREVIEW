const form=document.querySelector('[data-intake]');
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
if(form){
 const kind={'randevu-form':'appointment','basvuru':'franchise','rapor-dogrulama':'report'}[form.dataset.intake];
 const out=form.querySelector('.intake-result'),btn=form.querySelector('button[type=submit]');
 // Use the same published branch hours that appear on its profile.
 function timeOptions(){
  const date=form.elements.preferredDate,time=form.elements.preferredTime,branch=form.elements.branchSlug;
  const selected=time.value,d=new Date(date.value+'T12:00:00Z'),day=d.getUTCDay();
  const rows=JSON.parse(document.querySelector('#public-data').textContent).items;
  const info=rows.find(x=>x.kind==='branch'&&x.slug===branch.value)?.details;
  const status=form.querySelector('#appointment-hours');
  const setStatus=(message)=>{status.textContent=message};
  time.replaceChildren(new Option('Saat seçin',''));
  if(!info||!date.value){setStatus('Saat seçenekleri için önce şube ve tarih seçin.');return}
  const range=day===0?info.sunday:day===6?info.saturday:info.weekdays;
  const match=String(range||'').match(/^(\d{2}):(\d{2})\s*[-–]\s*(\d{2}):(\d{2})$/);
  if(!match){setStatus(range==='Kapalı'?'Bu şube seçtiğiniz gün kapalı. Lütfen farklı bir tarih seçin.':'Bu tarih için saat bilgisi bulunamadı. Şubenizle iletişime geçin.');return}
  const start=+match[1]*60+ +match[2],end=+match[3]*60+ +match[4];
  for(let i=start;i<end;i+=30){const s=String(Math.floor(i/60)).padStart(2,'0')+':'+String(i%60).padStart(2,'0');time.add(new Option(s,s))}
  time.add(new Option('Fark etmez','Fark etmez'));
  if([...time.options].some(x=>x.value===selected))time.value=selected;
  setStatus('Şubenin yayınlanan çalışma saatleri: '+range+'. Müsaitlik şube tarafından onaylanır.');
 }
 if(kind==='franchise'){
  const region=form.elements.region,province=form.elements.province,district=form.elements.district,status=form.querySelector('#geography-status');
  let places=null;
  const reset=(el,label)=>{el.replaceChildren(new Option(label,''));el.disabled=true};
  const fill=(el,values,label)=>{reset(el,label);for(const v of values)el.add(new Option(v,v));el.disabled=!values.length};
  const cities=()=>{reset(district,'İlçe seçin');fill(province,places?Object.keys(places).filter(c=>places[c].region===region.value).sort((a,b)=>a.localeCompare(b,'tr')):[],'İl seçin')};
  const districts=()=>fill(district,places?.[province.value]?.districts||[],'İlçe seçin');
  region.addEventListener('change',cities);province.addEventListener('change',districts);
  form.addEventListener('reset',()=>queueMicrotask(()=>{cities()}));
  const submit=form.querySelector('[type=submit]');submit.disabled=true;
  fetch(new URL('./assets/turkey-districts.json',import.meta.url)).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{places=data;status.textContent='';cities();submit.disabled=false}).catch(()=>{status.textContent='İl ve ilçe listesi yüklenemedi. Sayfayı yenileyip tekrar deneyin.';region.disabled=true;form.querySelector('[type=submit]').disabled=true});
 }
 if(kind==='appointment'){
  const p=new URLSearchParams(location.search),b=form.elements.branchSlug,s=form.elements.service,d=form.elements.preferredDate;
  if([...b.options].some(x=>x.value===p.get('sube')))b.value=p.get('sube');
  if(p.has('paket')&&Number.isInteger(+p.get('paket'))&&+p.get('paket')>=0&&+p.get('paket')<4)s.selectedIndex=1+ +p.get('paket');
  d.min=today();d.max=new Date(Date.now()+90*86400000).toISOString().slice(0,10);
  d.addEventListener('change',timeOptions);b.addEventListener('change',timeOptions);timeOptions();
 }
 let last='',requestId='';
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const payload=Object.fromEntries(new FormData(form));
  for(const n of ['kvkkConsent','processingConsent','contactConsent'])if(form.elements[n])payload[n]=form.elements[n].checked;
  const signature=JSON.stringify(payload);if(signature!==last){last=signature;requestId=crypto.randomUUID()}
  payload.requestId=requestId;btn.disabled=true;out.dataset.error='false';out.textContent='İşlem yapılıyor…';
  try{
   const r=await fetch(window.OTOTR.intakeApi+'/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
   const result=await r.json();
   if(!r.ok||!result.ok)throw Error(result.error||'İşlem tamamlanamadı. Lütfen tekrar deneyin.');
   if(kind==='report'){
    const v=result.record||{};
    out.textContent='Rapor doğrulandı.'+[['Plaka',v.plate],['Tarih',v.date],['Şube',v.branch],['Paket',v.service],['Durum',v.status]].filter(x=>x[1]).map(([k,val])=>'\n'+k+': '+val).join('');
   }else{
    if(!result.referenceNo)throw Error('Kayıt onayı alınamadı. Lütfen yeniden deneyin.');
    out.textContent=(kind==='appointment'?'Randevu talebiniz alındı. Şubeniz tarih ve saat için sizinle iletişime geçecek.':'Başvurunuz alındı. Ekibimiz sizinle iletişime geçecek.')+'\nBaşvuru numaranız: '+result.referenceNo;
    form.reset();last='';requestId='';if(kind==='appointment')timeOptions();
   }
  }catch(err){out.dataset.error='true';out.textContent=err.name==='TimeoutError'?'Bağlantı zaman aşımına uğradı. Aynı bilgilerle yeniden deneyin.':(err.message==='Failed to fetch'?'Servise ulaşılamadı. Lütfen tekrar deneyin.':err.message)}
  finally{btn.disabled=false}
 });
}

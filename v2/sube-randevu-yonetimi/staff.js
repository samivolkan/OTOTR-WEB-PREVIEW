(()=>{
 const $=s=>document.querySelector(s), cfg=window.STAFF_CONFIG;
 const login=$('#login'), workspace=$('#workspace'), branch=$('#branch'), list=$('#requests'), msg=$('#message');
 let token='', generation=0;
 const node=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
 async function api(path,body,authenticated=true){
  const headers={'Content-Type':'application/json',apikey:cfg.key};
  if(authenticated)headers.Authorization='Bearer '+token;
  const r=await fetch(cfg.url+path,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
  const data=await r.json();
  if(!r.ok)throw Error(r.status===401?'Oturum sona erdi. Tekrar giriş yapın.':'İşlem tamamlanamadı. Yetkinizi ve bağlantıyı kontrol edin.');
  return data;
 }
 const rpc=(name,body)=>api('/rest/v1/rpc/'+name,body);
 function clear(){token='';generation++;list.replaceChildren();branch.replaceChildren();workspace.hidden=true;login.hidden=false}
 async function refresh(){
  const current=++generation;list.replaceChildren();msg.textContent='Talepler yükleniyor…';
  try{
   const rows=await rpc('ototr_booking_list_v1',{p_branch:branch.value});
   if(current!==generation)return;
   msg.textContent=rows.length?'':'Bu şube için web talebi bulunamadı.';
   rows.forEach(r=>{
    const card=node('article');card.append(node('h2',r.reference_no),node('p',r.full_name+' · '+r.phone),
     node('p',[r.service,r.brand_model,r.plate].filter(Boolean).join(' · ')),
     node('p','Tercih: '+r.preferred_date+' · '+r.preferred_time),
     node('p','Durum: '+({new:'Yeni',confirmed:'Onaylandı',declined:'Reddedildi'}[r.status]||r.status)));
    if(r.branch_decision?.date)card.append(node('p','Onaylanan: '+r.branch_decision.date+' · '+r.branch_decision.time));
    if(r.status==='new'){
     const controls=node('div');controls.className='decision';
     const dl=node('label','Onay tarihi'),date=node('input');date.type='date';date.value=r.preferred_date||'';dl.append(date);
     const tl=node('label','Onay saati'),time=node('input');time.type='time';time.step='1800';time.value=/^\d\d:\d\d$/.test(r.preferred_time)?r.preferred_time:'';tl.append(time);
     const accept=node('button','Onayla'),decline=node('button','Reddet');accept.type=decline.type='button';
     async function decide(status){
      if(status==='confirmed'&&(!date.reportValidity()||!time.reportValidity()||!date.value||!time.value)){msg.textContent='Onay için tarih ve saat seçin.';return}
      if(status==='declined'&&!confirm('Bu talebi reddetmek istiyor musunuz?'))return;
      accept.disabled=decline.disabled=true;
      try{await rpc('ototr_booking_decide_v1',{p_branch:branch.value,p_request:r.id,p_status:status,p_date:status==='confirmed'?date.value:null,p_time:status==='confirmed'?time.value:null});await refresh()}
      catch(e){msg.textContent=e.message;accept.disabled=decline.disabled=false}
     }
     accept.onclick=()=>decide('confirmed');decline.onclick=()=>decide('declined');
     controls.append(dl,tl,accept,decline);card.append(controls);
    }
    list.append(card);
   });
  }catch(e){if(current===generation)msg.textContent=e.message}
 }
 login.addEventListener('submit',async e=>{
  e.preventDefault();const button=login.querySelector('button');button.disabled=true;msg.textContent='Giriş yapılıyor…';
  try{
   const session=await api('/auth/v1/token?grant_type=password',{email:login.elements.email.value,password:login.elements.password.value},false);
   token=session.access_token;if(!token)throw Error('Oturum açılamadı.');
   const branches=await rpc('ototr_booking_branches_v1',{});
   if(!branches.length)throw Error('Bu hesap için yetkili şube bulunamadı.');
   branches.forEach(b=>{const o=node('option',b.city+' · '+b.district);o.value=b.id;branch.append(o)});
   login.reset();login.hidden=true;workspace.hidden=false;await refresh();
  }catch(e){clear();login.reset();msg.textContent=e.message}
  finally{button.disabled=false}
 });
 branch.onchange=refresh;$('#refresh').onclick=refresh;$('#logout').onclick=()=>{clear();msg.textContent='Oturum kapatıldı.'};
})();

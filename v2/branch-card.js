const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
 map:'<path d="m3 15 5-2 5 2 8-3v7l-8 3-5-2-5 2zM8 13v7m5-5v7"/><path d="M17 7c0 3-5 7-5 7s-5-4-5-7a5 5 0 0 1 10 0Z"/><circle cx="12" cy="7" r="1.5"/>',
 phone:'<path d="M22 16.9v2.6a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 2.5 4.2 2 2 0 0 1 4.5 2h2.6a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.6 9.5a16 16 0 0 0 6.9 6.9l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z"/>',
 chat:'<path d="M20.8 11.6a8.8 8.8 0 0 1-13 7.7L3 20.7l1.4-4.6a8.8 8.8 0 1 1 16.4-4.5Z"/><path d="m9 7 1.6 2.8-1.1 1.1a7.5 7.5 0 0 0 3.6 3.5l1.1-1.2 2.8 1.4c-.4 1.7-1.4 2.2-2.8 1.8-3.5-1-6.4-3.8-7.3-7.1C6.5 8 7.3 7.1 9 7Z"/>',
 store:'<path d="M4 10v11h16V10M2 8l3-5h14l3 5M2 8a3 3 0 0 0 5 2 3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 5-2M9 21v-7h6v7"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>'}
function minutes(t){const m=/^(\d{1,2}):(\d{2})$/.exec(t);return m?Number(m[1])*60+Number(m[2]):null}
function statusFor(d){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 const hours=parts.weekday==='Sat'?d.saturday:parts.weekday==='Sun'?d.sunday:d.weekdays;
 const range=String(hours||'').match(/\d{1,2}:\d{2}/g);
 if(!range||range.length<2)return {open:false,text:'Bugün kapalı'};
 const now=Number(parts.hour)*60+Number(parts.minute), start=minutes(range[0]),end=minutes(range[1]);
 if(now>=start&&now<end)return {open:true,text:'Şu an açık · '+range[1]+'’da kapanıyor'};
 return {open:false,text:now<start?'Bugün '+range[0]+'’da açılıyor':'Şu an kapalı'};
}
function displayHours(s){return escapeHtml(s||'Bilgi yok').replace(/\s*[-–]\s*/g,' – ')}
export function branchCard(record,base,detailUrl,phoneUrl,waUrl){
 const d=record.details, status=statusFor(d);
 const rows=[['Hafta içi',d.weekdays],['Cumartesi',d.saturday],['Pazar',d.sunday]].map(([label,hours])=>'<div class="ot-hours-row"><span>'+label+'</span><strong>'+displayHours(hours)+'</strong></div>').join('');
 return '<article class="ot-branch-card" data-branch-hours="'+escapeHtml(JSON.stringify({weekdays:d.weekdays,saturday:d.saturday,sunday:d.sunday}))+'">'+
  '<div class="ot-branch-identity"><span class="ot-open-status '+(status.open?'is-open':'')+'"><i></i><span>'+escapeHtml(status.text)+'</span></span>'+
  '<div class="ot-branch-title"><span class="ot-branch-rule"></span><h3>'+escapeHtml(d.city)+'<br>'+escapeHtml(d.district)+'</h3><p>'+escapeHtml(d.address)+'</p></div>'+
  '<a class="ot-branch-detail" href="'+escapeHtml(detailUrl)+'">'+icon('store')+'Şube detayları <span aria-hidden="true">↗</span></a></div>'+
  '<div class="ot-branch-service"><div class="ot-hours" aria-label="Çalışma saatleri">'+rows+'</div>'+
  '<a class="ot-book" href="'+escapeHtml(base+'randevu/?sube='+encodeURIComponent(record.slug))+'">'+icon('calendar')+'Randevu al</a>'+
  '<div class="ot-branch-actions"><a href="'+escapeHtml(d.mapsUrl)+'" target="_blank" rel="noopener noreferrer">'+icon('map')+'<span>Yol tarifi</span></a>'+
  '<a href="'+escapeHtml(phoneUrl)+'">'+icon('phone')+'<span>Ara</span></a>'+
  '<a href="'+escapeHtml(waUrl)+'" target="_blank" rel="noopener noreferrer">'+icon('chat')+'<span>WhatsApp</span></a></div>'+
  '<a class="ot-branch-phone" href="'+escapeHtml(phoneUrl)+'">'+escapeHtml(d.phone)+'</a></div></article>';
}
export function refreshBranchStatus(){
 document.querySelectorAll('[data-branch-hours]').forEach(card=>{
  try{
   const status=statusFor(JSON.parse(card.dataset.branchHours)),el=card.querySelector('.ot-open-status');
   el.classList.toggle('is-open',status.open);el.querySelector('span').textContent=status.text;
  }catch{}
 });
}

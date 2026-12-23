import {packages} from './package-data.js?v=1';

const base=document.body.dataset.root;
if(base && !document.getElementById('price-rail')){
 const sheet=document.createElement('link');
 sheet.rel='stylesheet';sheet.href=new URL('./price-rail.css?v=1',import.meta.url);
 document.head.append(sheet);
 const trigger=document.createElement('button');
 trigger.type='button';trigger.id='price-rail';trigger.className='price-rail';
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls','price-drawer');
 trigger.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h9l8 8-9 9-8-8V4Z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg><span>Ekspertiz fiyatları</span>';
 const dialog=document.createElement('dialog');
 dialog.id='price-drawer';dialog.className='price-drawer';
 dialog.setAttribute('aria-labelledby','price-drawer-title');
 dialog.innerHTML='<div class="price-drawer-head"><div><span>OtoTR Ekspertiz</span><h2 id="price-drawer-title">Paket fiyatları</h2></div><button type="button" class="price-close" aria-label="Fiyat menüsünü kapat">×</button></div>'+
 '<p class="price-intro">Paketleri ve yaklaşık kontrol sürelerini inceleyin.</p>'+
 '<div class="price-items">'+packages.map((p,i)=>
  '<a class="price-item" href="'+base+'paketler/?paket='+i+'#paketler"><span class="price-item-name"><strong>'+p.name+'</strong><small>'+p.time+' dk</small></span><span class="price-item-amount">'+p.price+' TL <span aria-hidden="true">↗</span></span></a>'
 ).join('')+'</div>'+
 '<p class="price-tax">Fiyatlara KDV dahildir. Süreler yaklaşık olarak verilmiştir.</p>'+
 '<a class="price-all" href="'+base+'paketler/">Tüm paketleri incele →</a>';
 document.body.append(trigger,dialog);
 trigger.addEventListener('click',()=>dialog.showModal());
 dialog.querySelector('.price-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left)dialog.close()});
 dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}));
}

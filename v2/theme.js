// Synchronous in <head> so that a saved design applies before the first frame.
(()=>{
  const root=document.documentElement;
  const key='ototr-tone';
  const classic=['gumus','buz','ada','mercan','klasik'];
  const skies={kiyi:'#144e5d',bulut:'#273e64',cam:'#184e46',aksam:'#603d44'};
  const valid=t=>classic.includes(t)||Object.hasOwn(skies,t);
  const initial=root.dataset.tone||'gumus';
  const style=document.getElementById('coast-style');
  const meta=document.querySelector('meta[name="theme-color"]');
  const storage=['localStorage','sessionStorage'];
  function read(){
    for(const name of storage)try{
      const value=window[name].getItem(key);
      if(valid(value))return value;
    }catch{}
  }
  function remember(t){
    for(const name of storage)try{
      if(t){window[name].setItem(key,t);return true}
      window[name].removeItem(key);
    }catch{}
    return false;
  }
  function display(t){
    const coast=!classic.includes(t);
    root.dataset.design=coast?'kiyi':'klasik';
    root.dataset.palette=coast||t==='klasik'?'kiyi':'klasik';
    root.dataset.tone=t;
    const media=coast?'all':'not all';
    if(style&&style.media!==media)style.media=media;
    if(meta)meta.content=coast?skies[t]:'#ffffff';
    document.querySelectorAll('.tones button[data-tone]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.tone===t));
    });
    const select=document.getElementById('appearance');
    if(select)select.value=t==='klasik'?'gumus':t;
  }
  const urlTone=new URL(location.href).searchParams.get('renk');
  // Old preview links are defaults. They never overwrite a later choice.
  const saved=read();
  const start=saved||(valid(urlTone)?urlTone:initial);
  let volatile=false;
  if(!saved&&valid(urlTone))volatile=!remember(start);
  display(start);
  function sync(){
    const t=read()||(volatile?root.dataset.tone:initial);
    if(valid(t))display(t);
  }
  function updateURL(t){
    const url=new URL(location.href);
    if(t)url.searchParams.set('renk',t);
    else url.searchParams.delete('renk');
    try{history.replaceState(history.state,'',url)}catch{}
  }
  let transition,seq=0;
  function choose(t){
    if(!valid(t))return;
    volatile=!remember(t);
    updateURL(t);
    const ticket=++seq;
    const focused=document.activeElement;
    const apply=()=>{
      if(ticket!==seq)return;
      display(t);
      if(focused?.closest('.tones')&&!focused.getClientRects().length)
        document.querySelector('.tones button[aria-pressed=true]')?.focus({preventScroll:true});
    };
    const different=classic.includes(t)!==classic.includes(root.dataset.tone);
    if(different&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      transition?.skipTransition();
      transition=document.startViewTransition(apply);
    }else apply();
  }
  document.addEventListener('DOMContentLoaded',()=>{
    display(root.dataset.tone);
    document.querySelectorAll('.tones button').forEach(b=>b.onclick=()=>choose(b.dataset.tone||b.dataset.switch));
    document.getElementById('appearance')?.addEventListener('change',e=>choose(e.target.value));
    document.getElementById('forget')?.addEventListener('click',e=>{
      ++seq;remember(null);volatile=false;updateURL(null);display(initial);
      e.currentTarget.textContent='Tasarım ve renk tercihi sıfırlandı';
    });
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){++seq;sync()}});
  // If both web storage mechanisms are blocked, carry the choice on internal links only.
  document.addEventListener('click',e=>{
    if(!volatile)return;
    const a=e.target.closest('a[href]');
    if(!a||a.getAttribute('href').startsWith('#'))return;
    const url=new URL(a.href);
    if(url.origin!==location.origin)return;
    url.searchParams.set('renk',root.dataset.tone);
    a.href=url.href;
  },true);
})();

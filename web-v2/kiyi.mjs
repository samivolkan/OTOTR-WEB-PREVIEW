// One content build, two visual treatments. Both previews stay out of the production sitemap.
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>';
export function variants(page,base,route){
 const files=base+'../';
 let classic=page.replace('<div class="legal">','<div class="legal"><a class="switch-look" href="'+base+'kiyi/'+(route?route+'/':'')+'">Kıyı tasarımı ↗</a>');
 let coast=page.replace('data-tone="gumus"', 'data-tone="kiyi" data-design="kiyi"')
  .replace('<meta name="theme-color" content="#ffffff">','<meta name="theme-color" content="#144e5d">')
  .replace('data-root="','data-files="'+files+'" data-root="')
  .replace(/(href|src)="((?:\.\.?\/)+)(assets\/|design\.css|portal\.css|ui\.js|config\.js)/g,(_,key,path,item)=>key+'="'+files+item)
  .replace('</head>','<link rel="stylesheet" href="'+files+'kiyi.css"></head>')
  .replace('assets/ototr-logo.svg','assets/ototr-logo-beyaz.svg')
  .replace('<div class="legal">','<div class="legal"><a class="switch-look" href="'+files+(route?route+'/':'')+'">Klasik tasarım ↗</a>')
  .replaceAll('assets/hero.webp','assets/kiyi.webp')
  .replace('Stüdyoda gümüş renkli spor otomobil','Dağların önünde, göl kıyısında gümüş renkli otomobil');
 if(!route){
  // Keep the classic artwork and shortcuts available for an in-place switch.
  const copy=page.match(/<div class="hero-copy">\s*(<div class="kicker">.*?<\/div>)[\s\S]*?(<p>.*?<\/p>)/);
  const shortcuts=page.slice(page.indexOf('<div class="wrap shortcuts"'),page.indexOf('<section class="wrap block" id="paketler">')).replaceAll('src="./assets/','src="'+files+'assets/');
  const alternate=`<template id="classic-parts">${copy[1]}${copy[2]}${shortcuts}</template>`;
  classic=classic.replace(/(<div class="tones"[\s\S]*?)(<\/div>)/,'$1<a class="tone-switch" href="./kiyi/" title="Kıyı" aria-label="Kıyı">Kıyı</a>$2');
  const tint=`<div class="tones" role="group" aria-label="Renk ve tasarım seçimi">
    <button data-tone="kiyi" title="Kıyı" aria-label="Kıyı" aria-pressed="true"></button>
    <button data-tone="bulut" title="Mavi saat" aria-label="Mavi saat" aria-pressed="false"></button>
    <button data-tone="cam" title="Çam" aria-label="Çam" aria-pressed="false"></button>
    <button data-tone="aksam" title="Gün batımı" aria-label="Gün batımı" aria-pressed="false"></button>
    <button data-tone="klasik" class="tone-switch" title="Klasik" aria-label="Klasik" aria-pressed="false">Klasik</button>
   </div>`;
  coast=coast.replace(/<div class="tones"[\s\S]*?<\/div>/,tint)
    .replace('</body>',alternate+'</body>')
    .replace('<div class="studio">','<div class="horizon"></div><div class="studio">')
    .replace('<span class="stripes" aria-hidden="true"></span>Bağımsız Oto Ekspertiz','<i data-i="shield"></i>Bağımsız Oto Ekspertiz')
    .replace('Kaportadan motora, aracın durumunu<br class="wide"> ölçümler ve fotoğraflarla raporluyoruz.','Aracın kaportasını, motorunu ve mekanik aksamını inceliyor, bulguları fotoğraflarla raporluyoruz.')
    .replace(/<div class="wrap shortcuts"[\s\S]*?<section class="wrap block" id="paketler">/,
    `<div class="wrap gateways" aria-label="Hızlı erişim">
      <a class="gateway" href="#paketler">
       <img src="${files}assets/c1.webp" width="1600" height="900" alt="">
       <div><i data-i="compare"></i><h2>Ekspertiz paketleri</h2><span>Kapsamı ve fiyatları incele ${arrow}</span></div>
      </a>
      <a class="gateway" href="#subeler">
       <img src="${files}assets/nilufer.webp" width="1600" height="900" alt="">
       <div><i data-i="pin"></i><h2>En yakın şube</h2><span>Şubeleri keşfet ${arrow}</span></div>
      </a>
      <a class="gateway join" href="#franchise">
       <img src="${files}assets/franchise.webp" width="1586" height="992" alt="">
       <div><i data-i="store"></i><h2>Franchise</h2><span>İş ortağımız olun ${arrow}</span></div>
      </a>
     </div><section class="wrap block" id="paketler">`);
 }
 return {classic,coast};
}

(()=>{
 const select=document.querySelector('#rg-select');
 if(!select)return;
 // Public examples contain only editorial descriptions and original diagrams.
 const pages=[
  ['Rapor kapağı','Araç ve ekspertiz bilgilerini bir arada sunan giriş sayfası.',['Araç bilgileri ve paket kapsamı','Raporun genel tanıtımı'],'cover'],
  ['Yönetici özeti','Kontrol başlıklarının genel durumu ve dikkat gerektiren bulgular özetlenir.',['Bölüm durumları','Öncelikli bulgular'],'summary'],
  ['Araç ve taraf bilgileri','Araç, iş emri ve taraf bilgileri ayrı alanlarda düzenlenir.',['Araç ve paket bilgileri','Taraf bilgileri örnekte gizlenmiştir'],'fields'],
  ['Sorgu sonuçları','Mevcut sorguların sonuçları ve kilometre karşılaştırmaları gösterilir.',['Hasar ve kilometre sorguları','Kaynak ve doğrulama bilgileri'],'fields'],
  ['Kaporta ve boya · Üst görünüş','Boya ölçümleri araç şeması üzerinde konumlarıyla gösterilir.',['Üst, ön ve arka görünüş','Parça bazlı bulgular'],'car'],
  ['Kaporta ve boya · Yan görünüş','Sağ ve sol yan yüzeylerdeki bulgular karşılaştırılır.',['Yan panel kontrolleri','Boyalı ve değişen parçalar'],'car'],
  ['Şasi ve yapısal gövde','Araç iskeletindeki kontrol noktaları şema üzerinde belirtilir.',['Yapısal kontrol noktaları','Parça durumları'],'car'],
  ['Şasi · Ek görünüşler','Yapısal gövde farklı açılardan incelenir.',['Ön ve arka yapı','Sağ ve sol yan yapı'],'car'],
  ['Karakalem notu','Kontrol sırasında kullanılan işaretleme notlarının örnek düzeni gösterilir.',['Şema üzerindeki işaretler','Uzman notlarının açıklaması'],'car'],
  ['Motor ekspertiz kontrolü','Motor ve yardımcı sistemlerin inceleme sonuçları listelenir.',['Motor ve soğutma kontrolleri','Yağlama ve sızdırmazlık'],'checks'],
  ['Mekanik ekspertiz kontrolü','Aktarma, direksiyon ve yürüyen aksam kontrolleri özetlenir.',['Şanzıman ve aktarma','Fren ve süspansiyon'],'checks'],
  ['Yol testi ve sürüş','Sürüş sırasında gözlenen davranışlar başlıklar halinde kaydedilir.',['Motor ve aktarım davranışı','Direksiyon ve sürüş gözlemleri'],'checks'],
  ['Beyin, OBD ve elektronik','Elektronik modüllerin tarama sonuçları ve bulguları sunulur.',['Motor ve gövde modülleri','Arıza kayıtlarının değerlendirilmesi'],'system'],
  ['Airbag ve pasif güvenlik','Güvenlik sistemlerinin kontrol noktaları ve gözlemleri gösterilir.',['Airbag ve emniyet kemerleri','Elektronik güvenlik kontrolü'],'system'],
  ['Conta kaçak testi','Testin uygulanışı, gözlemleri ve sonucu birlikte sunulur.',['Test adımları','Ölçüm ve görsel kanıt alanları'],'checks'],
  ['Duman kaçak testi','Kaçak kontrolünün yöntemi ve gözlemleri kaydedilir.',['Test koşulları','Sonuç ve açıklamalar'],'checks'],
  ['Mor ışık testi','UV kontrolüyle incelenen bölgelerin bulguları özetlenir.',['Kontrol edilen bölgeler','Takip gerektiren bulgular'],'checks'],
  ['Üçlü kilometre kontrolü','Kilometre bilgisi farklı kontrol kaynaklarıyla karşılaştırılır.',['Gösterge ve elektronik kayıtlar','Karşılaştırma sonucu'],'fields'],
  ['Araç dosya sorgusu','Araç dosyasına ilişkin sorgu başlıkları ve sonuçları listelenir.',['Borç ve kayıt başlıkları','Sorgu durumları'],'fields'],
  ['Kilometre sorgusu','Kilometre geçmişi ve mevcut verilerin uyumu değerlendirilir.',['Geçmiş kayıtlar','Güncel kilometre doğrulaması'],'fields'],
  ['Araç fotoğrafları','Araç çevresi ve iç mekân farklı açılardan belgelenir.',['Dış ve iç görünüşler','Kontrol fotoğrafları'],'gallery'],
  ['Fotoğraf arşivi ve indeks','Fotoğraflar ilgili kontrol başlıklarıyla eşleştirilir.',['Numaralı fotoğraf dizini','Bulgu ve fotoğraf bağlantıları'],'gallery'],
  ['Bulgular','Kritik ve takip gerektiren bulgular önceliklerine göre sıralanır.',['Kritik bulgular','Takip ve açıklama alanları'],'summary'],
  ['Bulgular · Devamı','Ek bulgular ve ilgili kontrol açıklamaları devam eder.',['İlave kontrol sonuçları','Uzman açıklamaları'],'summary'],
  ['Yasal notlar ve doğrulama','Raporun kapsamı, kullanım notları ve doğrulama alanı açıklanır.',['Yasal bilgilendirme','Doğrulama alanı temsili gösterilir'],'fields']
 ];
 let current=0;
 pages.forEach(([title],i)=>{const opt=document.createElement('option');opt.value=i;opt.textContent=(i+1)+'. '+title;select.append(opt)});
 const el=id=>document.getElementById(id);
 function show(i){
  current=Math.max(0,Math.min(pages.length-1,i));
  const [title,description,points,kind]=pages[current];
  select.value=current;
  const imagePath='../../assets/report-preview/pages/sayfa-'+String(current+1).padStart(2,'0')+'.webp';
  el('rg-paper').innerHTML='<button type="button" class="rg-zoom" aria-label="Rapor sayfasını büyüt"><img src="'+imagePath+'" alt="'+title+' rapor sayfası, gizlenmiş bilgilerle"></button>';
  el('rg-paper').querySelector('button').addEventListener('click',()=>{
   const dialog=el('rg-zoom-dialog');
   el('rg-zoom-image').src=imagePath;
   el('rg-zoom-image').alt=title+' rapor sayfası';
   dialog.showModal();
  });
  el('rg-count').textContent='Sayfa '+(current+1)+' / '+pages.length;
  el('rg-title').textContent=title;el('rg-description').textContent=description;
  el('rg-points').replaceChildren(...points.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  el('rg-position').textContent=(current+1)+' / '+pages.length;
  el('rg-prev').disabled=current===0;el('rg-next').disabled=current===pages.length-1;
 }
 select.addEventListener('change',()=>show(Number(select.value)));
 el('rg-prev').addEventListener('click',()=>show(current-1));
 el('rg-next').addEventListener('click',()=>show(current+1));
 el('rg-zoom-close').addEventListener('click',()=>el('rg-zoom-dialog').close());
 show(0);
})();

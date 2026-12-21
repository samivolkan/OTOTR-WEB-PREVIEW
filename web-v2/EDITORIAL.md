# OtoTR — Sektörden Haberler Yayın Standardı

Bu bölümün amacı, otomotiv ve ekspertiz gündemini doğrulanmış bilgi, anlaşılır anlatım ve özgün OtoTR değerlendirmesiyle sunmaktır. Haber, resmî duyurunun kopyası olmamalı; okuyucuya kapsamı, etkisini ve uygulanabilir önerileri açıklamalıdır.

## Kaynak, durum ve tarihler

- Mevzuatta Resmî Gazete, ilgili bakanlık ve yetkili kurum; istatistikte veriyi üreten kurum esas alınır. Her önemli iddia doğrudan ilgili metne bağlanır. Başka bir haber veya eski OtoTR yazısı tek başına hukuki teyit sayılmaz.
- Taslak, yayımlanmış fakat yürürlüğü beklenen düzenleme, yürürlükteki hüküm ve mevzuat niteliği taşımayan gelişme ayrı gösterilir. Duyuru veya görüşe açılma, yürürlük olarak sunulmaz.
- Kaynağın yayım tarihi, hükmün yürürlük tarihi, varsa geçiş son tarihi, son kaynak kontrolü ve OtoTR yazısının yayın tarihi ayrıdır. Bilinmeyen tarih tahmin edilmez; boş bırakılır ve gerekli açıklama okura gösterilir.
- Kaynak erişilemediğinde bu durum kayda geçirilir. Eksik tarama, değişiklik bulunmadığının kesin kanıtı değildir. Yeni bilgi geldiğinde mevcut yazı ve durum etiketi güncellenir; eski tarih değiştirilerek yeni haber izlenimi verilmez.

## OtoTR yorumu ve görsel kullanımı

“OtoTR değerlendirmesi” başlığındaki görüşler, resmî metindeki olgulardan açıkça ayrılır. Hedef veya öneri; uygulanmış süreç, alınmış belge, aktif entegrasyon, sigorta kapsamı ya da ölçülmüş başarı gibi anlatılmaz. Raporun tarafsızlığı korunur. Geri alım güvencesi ile mesleki sorumluluk sigortasının kapsamı ayrı değerlendirilir.

Görsel için kaynak ve kullanım hakkı doğrulanır. Gerçek şube fotoğrafı yalnız doğrulanan bağlamıyla kullanılır. Yapay zekâ ile üretilmiş sahne, görünür açıklamada temsili olarak etiketlenir; gerçek tesis, müşteri, olay veya resmî onay izlenimi oluşturmaz. Orijinal OtoTR logosu kullanılır. Alt metin görüntüyü anlatır; anahtar kelime listesine dönüştürülmez. Sayısal grafikler doğrulanmış veriyle çizilir.

## İstatistik disiplini

Her sayının dönemi, birimi, coğrafyası, kapsamı, kaynağı ve kıyas dönemi belirtilir. Aylık kayıt, devir, dönem sonu stok ve satış ayrı göstergelerdir. Ulusal veriden ilçe sonucu veya ekspertiz adedi türetilmez. Hesaplanmış oranlar formülüyle ve OtoTR hesaplaması etiketiyle verilir; yüzde ile yüzde puan ayrılır. Örneklem, revizyon, mevsimsellik veya kapsam sınırı yorumu etkiliyorsa açıklanır. Grafik eksenleri, baz dönem ve yuvarlama yanıltıcı olmamalıdır.

## Veri kaydı ve tazeleme

Küratörlü haberlerin kalıcı kaynağı `web-v2/data/editorial-news.json` dosyasıdır. Genel site verisi tazelenirken bu dosya ve özgün editoryal içerikler korunur. Aynı kaydı yeniden üretmek yerine mevcut kimlik/slug üzerinden güncelleme yapılır. Bir içerik yalnız kaynak ve yayın kontrolleri tamamlandığında yayımlanır.

Haber kaydında `details.newsStatus` ve mevcut nesne düzenindeki aşağıdaki alanlar korunmalıdır:

| Alan | Kullanım |
|---|---|
| `newsStatus` / `statusLabel` | Makine tarafından kullanılan durum ile okura gösterilen açık durum etiketi birbiriyle tutarlı olmalı. |
| `sourcePublishedAt` | Birincil kaynak duyurusunun/yayınının tarihi. |
| `effectiveAt` | Doğrulanmış yürürlük tarihi; bilinmiyorsa veya uygulanmıyorsa `null`. |
| `checkedAt` | Kaynağın gerçekten yeniden kontrol edildiği tarih. |
| `readingMinutes` | Tam metin üzerinden makul okuma süresi tahmini. |
| `imageCaption` | Görsel açıklaması; gerekiyorsa kaynak, kullanım kredisi ve temsili yapay zekâ etiketi. |
| `sources` | `title`, `url`, `publishedAt` alanlarını taşıyan kaynak listesi. URL doğrudan ilgili belgeye gitmeli; bilinmeyen kaynak tarihi `null` olmalı. |
| `topic` | Konuyu açıklayan tutarlı sınıflandırma. |
| `contentType` | Sektörden Haberler kayıtlarında `'news'`. |

## SEO ve teknik yayın

Her yazı özgün başlık, özet, açıklama, kalıcı URL, görünür yazar ve tarih bilgisi taşır. `NewsArticle` yapılandırılmış verisi görünür içerikle aynı olmalıdır. `datePublished` OtoTR'deki gerçek yayın tarihini; `dateModified` gerçek içerik güncellemesini gösterir. Kaynak tarihi bunların yerine kullanılmaz. Görsel, canonical URL ve yayıncı bilgileri gerçek hedeflerle eşleşir. İlgili hizmet, şube ve rehber sayfalarına yalnız doğal bağlamda ve çalışan bağlantılar verilir. Şema veya içerik adedi için sıralama garantisi sunulmaz.

## Yayın öncesi kısa kontrol listesi

- [ ] Birincil kaynak açıldı; iddialar, kapsam ve tarihler karşılaştırıldı.
- [ ] Taslak/yürürlük etiketi ve ilgili tarih alanları doğru.
- [ ] OtoTR yorumu ayrı; doğrulanmamış uygulama veya ticari vaat yok.
- [ ] İstatistik tanımları ve varsa hesaplamalar kontrol edildi.
- [ ] Görsel hakkı/temsili etiketi, alt metin ve açıklama tamamlandı.
- [ ] Tekrarlanan içerik yok; başlık, özet, kaynaklar ve iç bağlantılar çalışıyor.
- [ ] Mobil/masaüstü görünüm, tarih ve yapılandırılmış veri kontrol edildi.
- [ ] Yayın sonrası gerçek URL yeniden açıldı; taslak, yayın ve indekslenme ayrı kaydedildi.

## Yeniden kullanılacak yedi başlıklı içerik taslağı

### 1. Başlık ve kısa özet

Okuyucunun sorusunu ve haberin somut önemini açıklayın.

### 2. Durum ve tarihler

Düzenlemenin durumunu veya verinin dönemini; kaynak, yürürlük ve kontrol tarihlerini verin.

### 3. Ne değişti / Veri ne söylüyor?

Doğrulanmış olguları, gerekiyorsa kısa tablo veya grafikle aktarın.

### 4. Kimleri, hangi kapsamda etkiliyor?

Araç, işletme, bölge veya işlem kapsamını ve önemli istisnaları açıklayın.

### 5. OtoTR değerlendirmesi

Özgün yorumu; kanıt, tarafsızlık, anlaşılabilir rapor ve izlenebilir süreç yaklaşımıyla ilişkilendirin.

### 6. Okuyucuya öneriler ve sık sorular

Uygulanabilir adımlar ve doğrudan cevaplar verin; belirsizliği veya gelecek koşulunu açık yazın.

### 7. Kaynaklar ve yöntem

Doğrudan resmî bağlantıları, veri tanımlarını, varsa hesaplama yöntemini ve güncelleme notunu ekleyin.

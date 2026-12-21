# OtoTR web performansı, SEO ve GEO — 21.12.2026
## Tarayıcı ölçümü
30 yükleme önce, 30 yükleme sonra: 5 rota, 390×844 ve 1280×820 iframe, üç tekrar medyanı. Yüklenme (Navigation Timing loadEventEnd) milisaniye, transfer (Navigation + Resource Timing) bayt. Yerel Sites önizlemesi, aynı Chromium oturumu, ağ ve CPU kısıtlaması yok, karışık önbellek. Gerçek cihaz/4G, Lighthouse/PageSpeed skoru veya CrUX saha verisi değildir. Ölçüm aracına web-v2/qa/speed-lab.html üzerinden erişilir; sadece yerel test için dist dizinine kopyalanır ve yayından önce silinir.

| Cihaz | Rota | Load önce → sonra (ms) | Transfer önce → sonra (bayt) |
|---|---|---:|---:|
| Mobil | Ana sayfa | 306.1 → 212.1 | 469435 → 464795 |
| Mobil | Paketler | 212.5 → 202.8 | 417972 → 412874 |
| Mobil | Randevu | 188.8 → 191.5 | 404959 → 399861 |
| Mobil | Nilüfer şubesi | 199.4 → 200.5 | 506450 → 408547 |
| Mobil | Blog | 196.5 → 192.4 | 857600 → 413057 |
| Masaüstü | Ana sayfa | 196.0 → 190.0 | 833909 → 829269 |
| Masaüstü | Paketler | 194.5 → 230.6 | 417972 → 412874 |
| Masaüstü | Randevu | 193.4 → 205.2 | 404959 → 399861 |
| Masaüstü | Nilüfer şubesi | 192.4 → 203.6 | 506450 → 408547 |
| Masaüstü | Blog | 210.0 → 190.9 | 1463825 → 414557 |

UYARI: Son kaynak doğrulamasında ilk ölçümün iç sayfalardaki srcset göreli yollarının hatalı olduğu bulundu. Yollar düzeltildi, 514 srcset adayının mevcut dosyalara ulaştığı doğrulandı. Yukarıdaki son sütun ve iç sayfa ölçümleri bu nedenle final performans sonucu değildir. Son tarayıcı tekrarına izin verilmedi. Ana sayfa mobil FCP 324 → 200 ms; LCP 392 → 220 ms; CLS 0 → 0 (yerel iframe, tek görünür rota; diğer rotalarda ölçüm yok). INP ölçülmedi. İstek sayısı her rotada bir azaldı. Blog/şube transfer farkları ilk ölçüme aittir ve kesin iyileşme olarak raporlanmaz. Masaüstünde paket/randevu/şube load artışı gözlendi; üç tekrar ve yerel koşullar nedeniyle bunu saha regresyonu olarak yorumlamıyoruz. PageSpeed Insights mobil/masaüstü API ölçümü erişim hatası nedeniyle alınamadı; puan uydurulmadı.

## Teknik değişiklikler
- 34 adet 640px WebP türevi; orijinaller korunur, gerçek genişlikli srcset/sizes, async decoding, detay ana görseli eager/high priority.
- ui.js ve support.js aynı render.js URL'sini kullanır (tek modül). Sekiz renk, iki düzen, randevu ve WhatsApp davranışı korunur.
- Marka Organization sabit kimliği, şube parentOrganization ilişkileri, şube ve makale kimlikleri, WebSite, ItemList; şube dizininde adres, çalışma saatleri, telefon ve doğrudan yerel sayfa bağlantıları.
- Mevcut doğrulanmış yayın verileri kullanıldı; yapay yorum, değerlendirme, yeni garanti iddiası ya da arama sıralaması eklenmedi.
- Preview noindex, üretim canonical hedefi korunur. GitHub Pages önizlemesinde görsel URL'leri kendi v2 tabanına yönelir. Üretim yayına alınmadı.
- QA: check.mjs, check-release.mjs, check-theme.mjs, check-mobile-seo.mjs. 89 HTML, 4.768 link, 182 JSON-LD, 43 canonical sitemap URL, 89 × 9 tema görünümü doğrulandı.
## Sonraki gerçek üretim doğrulamaları
- GSC URL Inspection, sitemap gönderimi, tarama/indeks ve arama görünürlüğü; GBP işletme adı/adres/telefon/saat eşleşmesi, GA4 randevu/telefon/WhatsApp olayları.
- Üretimde mobil ve masaüstü PSI/Lighthouse, 75. yüzdelik LCP, INP, CLS saha verileri. 
- GEO: Google/Bing ve AI aramalarında marka/şube anılmaları ve kaynak bağlantısı doğrulaması; sonuç garantisi yoktur.
- Google: https://developers.google.com/search/docs/appearance/ai-features ; https://developers.google.com/search/docs/appearance/structured-data/local-business ; https://web.dev/articles/vitals ; https://developers.google.com/speed/docs/insights/v5/about

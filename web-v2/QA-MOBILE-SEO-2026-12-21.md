# OtoTR web — mobil, dönüşüm ve teknik SEO / 21.12.2026

Kapsam: OtoTR Ekspertiz Sites özel önizlemesi (https://ototr-ekspertiz.samivolkan.chatgpt.site/); ototr.com canlı sistemi değiştirilmemiştir. Önceki kayıt: OTOTR_Organik_Buyume_Durum_2026-12-21.json, Library sürüm 3 (geogrid-nilufer-pilot-2026-12-21). Başlangıç Site commit: afe6cb041b68a2ecc83751809033371372e0c8ad. Özel erişim ve review noindex değişmemiştir.

## Uygulananlar / doğrudan kanıt
| Öncelik | Bulgu | Değişiklik | Doğrulama |
|---|---|---|---|
| P1 | Randevu saati şube seçimine bağlı değildi; Gebze pazar kapalı, İnegöl pazar 10:00–16:00. | Form saat listesi aynı yayınlanmış şube verisinden oluşturulur; seçili kapalı günde boş/zorunlu saat alanı ve açıklama. Alt iletişim barı şube seçiminde güncellenir; WhatsApp hazır düzenlenebilir mesaj. | 21 Aralık canlı ototr.com şube sayfalarıyla saat/telefon karşılaştırıldı; 6 tarayıcı fonksiyon testi geçti. Gerçek talep gönderilmedi. |
| P1 | Mobil iç sayfalarda tema yalnız footer'dan ulaşılabilir; form ve küçük hedefler. | Hamburger içinde 9 görünümün ortak seçicisi, mobil giriş yazısı 16 px, seçili temasının korunması, buton hedefleri. Google yorumları FAQ sonrası uzun rehberden önce. | 11 sayfa × 7 genişlik × 9 tema = 693, geometrik taşma, servis kartlarının tek sıraya sığması, alt bar ve mobil tema görünürlüğü kontrolü; 0 hata. |
| P1 | Statik sayfalarda tam içerik/medya arşivi JSON olarak tekrar taşınıyordu. | Sadece gerekli şube iletişim verisi; yayın editörü önizlemesinde özgün geniş veri korunur. | Ana sayfa 73.038 → 43.951 bayt (yaklaşık %40); randevu 44.736 → 15.871 bayt, sıkıştırma öncesi HTML. LCP/INP/CLS ölçülmedi. |
| P1 | Hazırlık rehberinde üç ilgili içerik bağlantısı eksik. (OTR-OG-002) | Hasar kaydı temiz ama boyalı, boya kalınlığı/mikron, OBD taraması — bağlam içinde doğrudan bağlantı. | Üç hedef statik HTML'de mevcut; 6 yeni referans (iki varyant); Google indekslenmesi veya sıralama artışı iddia edilmez. |

## Test sonuçları
- node web-v2/check.mjs: 89 HTML, 4.756 bağlantı, 174 JSON-LD blok, 3 şube, 18 blog, 43 canonical aday; başarılı.
- node web-v2/check-theme.mjs: 89 sayfa × 9 tema; geçmiş, tercih, sıfırlama ve kısıtlı depolama başarılı.
- node web-v2/check-release.mjs: 43 sitemap URL, canonical, robots, tek H1, schema ve bağlamsal alt bar başarılı.
- node web-v2/check-mobile-seo.mjs: 86 müşteri sayfası veri yükü 4 KB altında; üç bağlantı, yorum sırası, form durum mesajı başarılı.
- Ayrı çalışma kopyasında --production build ve check-release --production: 43 URL başarılı; bu build yayınlanmadı. Önizleme intentionally noindex.
- web-v2/qa/mobile-seo.html: geçici olarak dist içinde sunup tarayıcıda 693 kontrol, 6 işlev kontrolü; gerçek form verisi gönderilmedi; test dosyası dağıtım çıktısından çıkarıldı.

## Kalan riskler / sonraki iş
1. P0: Üretim ototr.com ERP randevu, ödeme/rapor, yetkilendirme ve güvenlik uçtan uca staging kabulü; oluşturma/dönüşüm olayı gerçek test hesabıyla doğrulandıktan sonra üretim yayın kararı. Otomatik indeks açılmasın. Canlı robots.txt ve sitemap.xml web aracında okunamadı; yokluk/arızası olarak yorumlanmadı. Üretim build'inin 43 URL'si doğrulandı.
2. P1: Google Search Console yetkili 28/90 gün sorgu–sayfa, indeks kapsama ve CWV; GA4 organik oturum/CTA ve ERP gerçekleşen ekspertiz metrikleri. Veri yok; sıralama, CTR ve dönüşüm oranı ölçülmedi. 
3. P1: GBP profil kimliği, NAP/saat/yorum kayıtlarının doğrulanması; önceki organik büyüme kaydındaki İnegöl/Gebze profil farklılıkları açık. Gerçek profil teyidi olmadan hiçbir telefon, puan veya yorum adedi değiştirilmedi. Üç şubenin ototr.com'da görünen saatleri ve telefonları bu çalışma sırasında yeniden karşılaştırıldı.
4. P2: Mevcut 18 blogda iç bağlantı denetimi, GSC'ye göre niyet boşlukları, dalga bazlı FAQ ve özgün teknik içerik; seri sayfa üretme yok.
5. P2: Fiziksel Android/iOS dokunma ve ekran okuyucu testi; PageSpeed mobil/masaüstü ölçümleri; bu çalışmada gerçek cihaz ve alan verisi yok.

Resmî kaynaklar (21.12.2026 gözlemi): https://developers.google.com/search/docs/crawling-indexing/block-indexing ; https://developers.google.com/search/docs/crawling-indexing/links-crawlable ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/appearance/core-web-vitals ; https://support.google.com/business/answer/7091 ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide .

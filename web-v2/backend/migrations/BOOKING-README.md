# OTOTR randevu bağlantısı

## Yerel önizleme

- Müşteri akışı: http://127.0.0.1:8765/randevu/
- Yetkili ekranı: http://127.0.0.1:8765/sube-randevu-yonetimi/
- Müşteri formu yalnızca sunucunun kayıt numarası döndürmesinden sonra başarı gösterir.
- Mevcut intake servisi 8765 yerel kökenine izin vermiyor. Bu nedenle yerel formdan gerçek kayıt alınması doğrulanamadı. Üretim kökenleri ayrı olarak tanımlı.

## Entegrasyon

1. `001_branch_decisions.sql` dosyasını hedef Supabase projesinde inceleyip migration olarak uygulayın. Dosya henüz uygulanmadı.
2. Yetkili hesapların etkin `app_users` kayıtlarını ve şube yetkilerini doğrulayın. Ekran Supabase Auth ile giriş yapar ve yalnızca yetkili olunan şubeleri listeler.
3. İnegöl için gerçek şube kaydını `website_content.branch_id` ile eşleştirin. Mevcut bağlantıda bu şube yayımlanmış bir şube kimliğine bağlı değil. Eşleştirme tamamlanınca `booking-flow.js` içindeki geçici İnegöl kısıtını kaldırın ve güncel şube verisini yeniden üretin.
4. Gebze için onaylı gerçek şube fotoğrafını sağlayın. Önizlemede temsili görsel etiketlenmiştir. Google puanları doğrulanmadığı için gösterilmez.
5. Ayrı test ortamında talep oluşturma, tekrar gönderim, yetkisiz erişim, şube onayı ve red senaryolarını doğrulayın. Ardından hedef ortama site dosyalarını dağıtın.

Onay ve red kararları talebin durumunu ve karar veren yetkiliyi kaydeder. Müşteriye otomatik SMS veya e-posta gönderimi bu çalışmaya dahil değildir. Parola ve oturum anahtarı tarayıcı depolamasına yazılmaz.

# Luna Beauty — kısa proje raporu

**Ders:** Web Programlama · **Öğrenci:** ____________________ · **Tarih:** ____________________

## Proje kapsamı

Luna Beauty, Sephora Türkiye’nin sayfa düzeni ve alışveriş akışlarını örnek alan bir eğitim amaçlı kozmetik mağazası ön yüzüdür. Nuxt 3, Vue 3 Composition API, TypeScript strict, Pinia ve Express kullanır. Katalog verileri Express’in yerel JSON dosyasından gelir. Arayüz ana sayfa, kategori, arama, ürün ve marka sayfaları ile sepet, hesap, kampanya ve bilgilendirme rotalarını içerir. Gerçek ödeme, kargo veya stok hizmeti sunulmaz.

Ürün, kategori ve marka katalogları demo verisidir. Ürün kayıtları tek görsel taşır; varyant ve çok görselli galeri verisi bulunmadığından ürün detayında bunlar taklit edilmez. Ürün puanları katalog özetidir. Yorum arayüzü Firebase yapılandırıldığında Firestore `reviews` koleksiyonunu kullanır; Firebase yoksa yorumlar oturum açmış demo hesabının yerel depolamasında kalır.

## Mimari ve kullanıcı akışı

Sayfalar Nuxt dosya tabanlı rotalarla kuruldu. Dört layout mağaza, auth, checkout ve hesap iskeletlerini sağlar. Arayüz bileşenleri atoms, molecules ve organisms klasörlerine ayrılır; atom ve molecule bileşenleri store/API erişimi yapmaz, etkileşimler organism katmanında bağlanır. Pinia sepet, kullanıcı oturumu, favoriler, katalog ve UI durumunu yönetir.

Ürün ve kategori sayfaları sunucu render’ı kullanır. Sabit bilgilendirme sayfaları ve kampanya seçkileri generate sırasında statik HTML olarak hazırlanır. Arama, ödeme, auth ve kullanıcı hesabı ekranları kullanıcıya özgü durum için istemci render’ı kullanır. Sepet ve ödeme akışında adres, kargo ve demo ödeme adımları bulunur. E-posta, şifre, adres ve checkout alanlarında doğrulama yapılır.

## Yapay zekâ katkısı ve doğrulama

Yapay zekâ araçları mevcut projeyi inceleme, bileşen ve sayfa geliştirme, veri izolasyonunu gözden geçirme ve dokümantasyon hazırlama işlerinde yardımcı oldu. Öğrenci, kullanılan mimari kararları ve doğrulama sonuçlarını gözden geçirip savunabilmelidir. AI kullanım adımları `AI-LOG.md` içinde tutulur.

Son denetimde frontend ve Express TypeScript kontrolleri, hesap izolasyonu ve posta kodu testleri, Nuxt build ve generate başarıyla tamamlandı. Otomatik test 4/4 geçti; 13 Express GET endpoint’i yerel HTTP istekleriyle yanıt verdi. Ürün kataloğu 100 ürün, 10 kategori ve 10 marka içerir. Güncel generate çıktısı ürün ve marka dinamik rotaları dahil 280 rota oluşturdu.

Firebase proje ayarları sağlanmadığından canlı Authentication, Firestore ve rules testi yapılmadı; uygulama bunu gerçek bağlantı gibi göstermez. Playwright kurulu olmadığından cihaz bazlı gerçek tıklama ve responsive testleri tamamlanmadı. On üç Git commit’i vardır; 50 commit koşulu karşılanmamıştır ve remote yoktur. Demo videosu henüz kaydedilmemiştir.

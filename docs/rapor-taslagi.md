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

Son denetimde frontend, Express ve Vue TypeScript kontrolleri; hesap izolasyonu/posta kodu testleri (4/4), form doğrulama testleri (4/4), satın alma temelli yorum testleri (3/3), 13 Express GET endpoint kontrolü, Nuxt build ve generate başarıyla tamamlandı. Generate 280 rota oluşturdu. Nitro build çıktısında cache-driver.js için çözümlenemeyen dış bağımlılık uyarısı kaldı.

Firebase yapılandırması bu yerel çalışma ortamındaki .env dosyasında mevcut; dosya depoya eklenmez. Salt okunur Auth isteği servise ulaştı, ancak bu bir kullanıcı girişi testi değildir. Firestore erişimi ve UID kurallarının canlı doğrulaması tamamlanmadı. Playwright kurulu olmadığından gerçek tarayıcı etkileşimi ve responsive test yapılmadı. 50 anlamlı Git commit koşulu karşılanmamıştır. Demo videosu öğrenci tarafından kaydedilmelidir. Eski sipariş belgeleri silinmedi; ancak satın alma alanı olmayan eski Firestore/demo siparişleri yeni review kuralında uygun sayılmaz. Firestore kuralları kaynak olarak gözden geçirildi, emulator kurulu olmadığı için kural simülasyonu çalıştırılmadı; checkout simüle edildiğinden gerçek tahsilat kanıtlanamaz.

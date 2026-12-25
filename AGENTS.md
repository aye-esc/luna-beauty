# AGENTS.md

Bu depo bir öğrenci projesidir. Yardım ederken öğretmen gibi ilerle: her aşamada yalnız o aşamanın dosyalarına dokun, çalışan kodu boşa değiştirme, sahte özellik ekleme.

## Yığın

- Nuxt 3 (Nuxt 4'e yükseltme)
- Vue 3, `<script setup lang="ts">`
- TypeScript `strict: true`. `any` yazma
- Pinia, `@pinia/nuxt` 0.11.x
- Express, `server-api/` içinde, yerel JSON
- Firebase Authentication ve Cloud Firestore yapılandırması isteğe bağlıdır; yapılandırma yoksa uygulama demo modunda açılır

## Atomic Design

- Atom: küçük ve bağımsız
- Molecule: atomları birleştirir. Store veya API çağırmaz
- Organism: composable ve store kullanabilir
- Layout: yalnız iskelet
- Sayfa: veriyi çeker, organism'leri dizer

## Güvenlik

- Gizli anahtar kaynak koduna yazılmaz
- `.env` commit edilmez
- Gerçek ödeme veya Sephora API'si eklenmez
- Firestore rules kullanıcıya ait belgeleri UID ile sınırlar

## Kayıt

Her çalışma adımını `AI-LOG.md` dosyasına tarih, yapılan iş ve test sonucuyla yaz.

## Altyapı ve veri kuralları

- Ürün verisi ve kampanya fiyatı API yanıtında tek yerde üretilir; arayüz sayfa bazında indirim hesaplamaz. İndirimli ürünlerde `originalPrice`, `price` ve `discountPercent` birlikte kullanılır.
- Son görüntülenen ürünler katalog store'unda tutulur; kimlik listesi istemci tarafındaki `luna-recent-products` anahtarında en fazla 8 ürünü saklar. SSR ilk çıktısı localStorage'a bağlı üretilmez.
- Ürün, kategori, marka, stok ve fiyat değişiklikleri `server-api/data/catalog.json` içinde yapılır. Express endpoint yapısını koru; yeni alanları UI'da merkezi tip/bileşen ile göster.
- Firebase olmadan demo oturumu ve sipariş özeti gerçek Auth/Firestore işlemi olarak anlatılmaz. Firebase etkinleştirildiğinde Firestore belge erişimini `firestore.rules` ile kullanıcı UID'sine sınırla.
- Ana sayfa için dış marka logoları veya hedef mağazadan ürün fotoğrafları ekleme. Yalnız `public/images` içindeki kaynakları veya kullanımı uygun doğrulanmış yeni görselleri kullan; ürün kategorisiyle eşleşmesini kontrol et.

## Güncel hesap ve katalog davranışı

- Demo hesap kimliği e-posta boşlukları kırpılıp küçük harfe çevrildikten sonra `demo:<email>` olur.
- Demo sepet, favori, adres ve siparişleri `useAccountStorage` üzerinden kullanıcıya özel saklanır. Ortak eski anahtarlar hiçbir hesaba aktarılmaz; önceki hesap kapsamlı anahtarlar okunabilir.
- Firebase etkinse sepet/favori belgeleri UID doküman kimliğiyle, adres/sipariş sorguları UID ile filtrelenir. Canlı Firebase ayarı bulunmadığında hiçbir Firebase işlemi yapılmış gibi anlatılmaz.
- Kategori/ürün türü filtreleri Express kataloğunda bulunan categoryId değerlerini kullanır. Veride bulunmayan cilt tipi veya sosyal medya verisi filtresi eklenmez.
- Kampanya detay rotaları gerçek API ürünlerinden seçilir; yeni gelenler ve çok satanlar kendi API listelerini kullanır.
- Purchase-review regression command: npm.cmd run test:purchase-reviews; form validation: npm.cmd run test:forms; account isolation: npm.cmd run test:account-isolation.
- Adres ve checkout posta kodu girişleri yalnız beş rakam kabul eder; form doğrulaması kaydetme işleminden hemen önce tekrarlanır.
- Sipariş ve review belgeleri yalnız belge sahibi UID tarafından okunup değiştirilebilir; demo review silme işlemi de aktif demo hesabı ile sınırlandırılır.
- Molecule bileşenleri yalnızca prop ve event ile çalışır; API/store erişimleri organism katmanında yapılır. `ProductCard`, `CartItem` ve `SearchBox` bu kurala göre tutulur.
- Ürün görseli ve varyantı katalogda yoksa arayüzde ürün medyası/varyantı uydurulmaz. Katalog puanları örnek veridir; yorumlar kullanıcı hesabına aittir.

- Review oluşturma için kullanıcıya ait, ürünü içeren ve iptal edilmemiş sipariş gerekir. Sipariş purchasedProductIds alanı checkout'ta yazılır; Firestore kuralı UID, sipariş ve ürün eşleşmesini denetler. Checkout ödemesi simüle edildiği için gerçek tahsilat doğrulaması değildir.

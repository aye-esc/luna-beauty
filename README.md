# Luna Beauty — Web Programlama dönem projesi

Luna Beauty, Sephora Türkiye'nin kategori ve ürün mağazası düzeninden esinlenen, özgün görsel kimliği olan eğitim amaçlı kozmetik e-ticaret demosudur. Gerçek Sephora API'si, gerçek mağaza stoğu ve ödeme sistemi kullanılmaz. Ürün, fiyat, stok, puan ve kampanya verileri örnektir.

## Gereksinimler ve çalışma ortamı

- Node.js 22.12+ ve npm
- Nuxt 3, Vue 3, TypeScript strict, Pinia, Express 5
- Firebase istemci paketi projede vardır; Firebase özellikleri yalnızca `.env` ayarları sağlanınca etkinleşir.
- `.env` ve `node_modules/` Git'e eklenmez. `package-lock.json` kurulum için tutulur.

```bash
npm install
```

`.env.example` dosyasını `.env` adıyla kopyala. Firebase değerleri yoksa mağaza katalog, sepet ve demo akışlarıyla açılır; Firebase hesap ve bulut özellikleri devre dışı kalır.

```bash
# Terminal 1: Express API
npm run api

# Terminal 2: Nuxt sitesi
npm run dev
```

Site: http://localhost:3000 · API sağlık ucu: http://localhost:3001/health

```bash
npm run build
npm run generate
npm run preview
```

`generate` sırasında Nuxt, ürün/marka içeriğini önceden oluşturmak için Express API'ye erişebilmelidir. Önce `npm run api` çalıştır. Firebase kullanmak için Firebase Console'da Authentication e-posta/şifre sağlayıcısını ve Cloud Firestore'u etkinleştir; `firestore.rules` dosyasını Firestore Rules'a yükle; kendi web uygulaması ayarlarını `.env` içine gir. `NUXT_PUBLIC_FIREBASE_*` değerleri tarayıcı SDK'sı için herkese açık yapılandırmadır, Admin SDK anahtarı değildir. Gerçek test kullanıcısı veya sipariş bu depoda bulunmaz. `docs/firebase-demo-seed.json` test verisi taslağıdır.

## Sayfalar ve layout'lar

| Rota | Layout | Render | İşlev |
|---|---|---|---|
| `/` | default | SSR | Hero, kategori, marka ve öne çıkan ürünler |
| `/makyaj` | default | SSR | Makyaj kataloğu, filtre/sıralama/sayfalama |
| `/parfum` | default | SSR | Parfüm kataloğu |
| `/cilt-bakimi` | default | SSR | Cilt bakım kataloğu |
| `/sac-bakimi` | default | SSR | Saç bakım kataloğu |
| `/arama?q=...` | default | CSR | Debounce önerileri, API arama, sıralama ve sayfalama |
| `/ozel-setler` | default | SSR | API aramasından özel set ürünleri |
| `/urun/[id]` | default | SSR | API ürün detayı, ilgili ürünler ve sepete ekleme |
| `/markalar` | default | SSG | API'den marka listesi |
| `/marka/[slug]` | default | SSR | Marka ürünleri |
| `/kampanyalar` | default | SSG | API kampanya seçkisi; demo %15 indirim, eski ve yeni fiyat gösterimi |
| `/sepet` | default | SSR | Sepet satırları, adet ve çıkarma |
| `/odeme` | checkout | CSR | Adres → kargo → demo ödeme adımları |
| `/siparis-onayi` | checkout | CSR | Bu tarayıcıda oluşturulmuş demo sipariş özeti |
| `/giris` | auth | CSR | Firebase etkinse e-posta/şifre girişi |
| `/kayit` | auth | CSR | Firebase etkinse hesap oluşturma |
| `/sifremi-unuttum` | auth | CSR | Firebase etkinse parola sıfırlama |
| `/hesabim/profil` | account | CSR | Oturum bilgisi ve çıkış |
| `/hesabim/siparislerim` | account | CSR | Oturum sahibinin Firestore siparişleri |
| `/hesabim/siparislerim/[id]` | account | CSR | Sahiplik kontrolü yapılan sipariş ayrıntısı |
| `/hesabim/adreslerim` | account | CSR | Oturuma ait Firestore adresleri ve ekleme penceresi |
| `/hesabim/favorilerim` | account | CSR | Favori listesi; Firebase yoksa tarayıcıda saklanır |
| `/hesabim/yorumlarim` | account | CSR | Yorum yazma akışı henüz yok; kapsam açıklaması |
| `/hakkimizda` | default | SSG | Proje kapsamı ve demo sınırları |
| `/sss` | default | SSG | Demo mağaza ve kullanım soruları |
| `/iletisim` | default | SSR | İletişim kapsamı; gönderilmeyen form yok |
| `/gizlilik` | default | SSR | Eğitim demosu veri bilgilendirmesi |
| `/iade-ve-degisim` | default | SSR | Gerçek satış olmadığına dair bilgilendirme |
| `/kullanim-kosullari` | default | SSR | Eğitim demosu kullanım kapsamı |
| `/[...slug]` | error | SSR | Bilinmeyen rotada 404 sayfası |

Render kuralları `nuxt.config.ts` içindeki `routeRules` ile tanımlıdır. SSR katalog/detay HTML'ini sunucuda oluşturur; SSG sabit bilgilendirme/listeleri oluşturur; CSR arama, checkout, auth ve hesap alanlarında tarayıcıya bırakılır. `error.vue` genel hata ve 404 görünümünü sağlar.

## Görsel düzen ve alışveriş akışı

Mağaza düzeni; üst bilgilendirme şeridi, logo/arama/hesap/sepet alanı, kategori navigasyonu, büyük görselli kampanya hero'su, kategori görselleri, ürün koleksiyonları, marka vitrini ve çok sütunlu yardım footer'ından oluşur. Renk paleti beyaz, siyah ve sıcak açık nötr tonlarla sınırlıdır. Kategori görselleri `public/images/` altındaki makyaj, dudak, göz, cilt bakımı, parfüm ve saç/vücut fotoğraflarına bağlanır.

Kart ve ürün detayından sepete ekleme, header sepet bağlantısı, adet kontrolü, kaldırma ve alt toplam aynı Pinia cart store'unu kullanır. Ürün kartındaki hızlı bakış penceresi açıklama/fiyatı gösterir ve sepete ekleme sunar. Tarayıcıdaki `luna-cart` anahtarı sepeti yenilemeler arasında saklar; localStorage işlemleri tek bir istemci eklentisinde yönetilir. Marka, maksimum fiyat ve sıralama seçimleri `/products` endpoint'ine iletilir ve birlikte uygulanır. Kategori sayfaları katalog kategori kimlikleriyle süzülür; API `featured`, popüler, fiyat ve puan sıralamasını destekler. Giriş/kayıt doğrulama yapar; Firebase yapılandırması yokken açıkça geçici yerel demo oturumu açar, buluta veya gerçek hesaba bağlanmaz. Özel set sayfası katalogdaki arama eşleşmelerini kullanır. Kampanya fiyatları ürünün katalog fiyatından sabit %15 demo kuralıyla hesaplanır; gerçek mağaza indirimi değildir.

Son görsel düzen değişikliklerinde Nuxt ana sayfası, kategori sayfası ve yerel ürün görseli yerel HTTP yanıtı ile kontrol edildi. Temel kullanıcı tıklamalarının her cihazda uçtan uca tarayıcı testi yapılmadı.

### Layout eşlemesi

| Layout | Sayfalar |
|---|---|
| `layouts/default.vue` | Ana mağaza, katalog, arama, ürün/marka, kampanya ve bilgilendirme rotaları |
| `layouts/auth.vue` | Giriş, kayıt, parola sıfırlama |
| `layouts/checkout.vue` | Ödeme ve sipariş onayı |
| `layouts/account.vue` | Profil, siparişler, sipariş detayı, adresler, favoriler, yorumlar |

## Store ve composable rehberi

| Pinia store | Görev | Kullanıldığı alan |
|---|---|---|
| `stores/auth.ts` | Firebase oturum durumunu tutar | Auth paneli, route middleware, hesap sayfaları |
| `stores/cart.ts` | Ürün/adet/ara toplam | Ürün kartı, mini sepet, sepet, checkout |
| `stores/favorites.ts` | Favori ürün kimlikleri | Ürün kartı, favoriler sayfası |
| `stores/catalog.ts` | Son API ürün/kategori/marka cevabı ve durum | Ürün listesi ve hızlı bakış |
| `stores/ui.ts` | Mobil menü, drawer, hızlı bakış ve toast | Header, filtre, ürün kartları |

| Composable | Görev |
|---|---|
| `useAuth` | Firebase giriş/kayıt/parola sıfırlama/çıkış |
| `useCart` | Sepet store erişimi, toast ve Firestore eşitlemesi |
| `useProducts` | Tipli ürün API isteği ve katalog store güncellemesi |
| `useDebounce` | Arama önerisi isteklerini geciktirme |
| `useFormValidation` | E-posta, şifre, zorunlu alan ve adres kontrolü |
| `useToast` | Bildirim oluşturma ve kapatma |
| `useFavorites` | Yerel favori durumu ve oturum varsa Firestore eşitlemesi |
| `useCatalog` | Kategori, marka, featured, detay ve arama API yardımcıları |
| `usePageSeo` | Tutarlı sayfa title ve description değerleri |

## Atomic Design bileşenleri

| Tür | Dosyalar | Örnek kullanım |
|---|---|---|
| Molecule | `SearchBox`, `Breadcrumbs`, `ProductCard`, `CategoryCard`, `BrandPill`, `BenefitItem`, `FormField`, `CartItem`, `SortSelect`, `PageIntro`, `AccountNav`, `OrderRow` | Header/arama, tüm kataloglar, sepet, auth ve hesap alanları |
| Organism | `SiteHeader`, `SiteFooter`, `HeroBanner`, `ProductGrid`, `CategoryRail`, `BenefitsRow`, `ProductDetailPanel`, `CartPanel`, `CheckoutPanel`, `AuthPanel`, `AccountPanel`, `CampaignGrid`, `NewsletterPanel`, `CatalogListing`, `MiniCartDrawer`, `ToastHost`, `QuickViewModal`, `FilterDrawer`, `AddressBook`, `OrderHistory` | Layout, ana sayfa, ürün akışı, sepet/checkout ve kullanıcı alanları |
| Atom | 16 dosya `components/atoms/` altında | Buton, input, fiyat, puan, badge, boş/yükleniyor/hata durumları, checkbox ve avatar |

Bileşen kodunu bulmak için önce sayfa dosyasına, oradan çağrılan organism'e, ardından molecule/atom dosyasına bak. Örneğin `pages/urun/[id].vue` → `ProductDetailPanel.vue` → `UiPrice.vue` ve `UiRating.vue`.

## Express API

| Method / rota | İşlev ve parametre |
|---|---|
| `GET /health` | Sağlık kontrolü |
| `GET /products` | `category`, `brand`, `minPrice`, `maxPrice`, `sort`, `page`, `limit` |
| `GET /products/:id` | ID veya slug ile ürün detayı |
| `GET /products/:id/related` | Aynı kategoriden ürünler |
| `GET /search` | `q`, `brand`, `category`, `minPrice`, `maxPrice`, `sort`, `page`, `limit` |
| `GET /categories` | 10 kategori |
| `GET /categories/:slug/products` | Kategori ürünleri; `sort`, `page`, `limit` |
| `GET /brands` | 10 marka |
| `GET /brands/:brandId/products` | Marka ürünleri; `sort`, `page`, `limit` |
| `GET /campaigns` | Demo kampanya seçkisi |
| `GET /featured` | Öne çıkan ürünler |
| `GET /new-arrivals` | Yeni gelenler |
| `GET /bestsellers` | Çok satan seçkisi |

Liste yanıtları `{ data, meta }` biçimindedir. `server-api/data/catalog.json` 100 ürünü, 10 kategoriyi ve 10 markayı içerir. Bu dosya UI geliştirmesinde korunur; site gerçek stok/fiyat kaynağı değildir.

## Firebase / Firestore

| Koleksiyon | Belge anahtarı ve erişim |
|---|---|
| `users` | Firebase UID; kullanıcı yalnızca kendi belgesini okuyup yazabilir |
| `carts` | Firebase UID; kullanıcı yalnızca kendi sepetini yönetir |
| `favorites` | Firebase UID; kullanıcı yalnızca kendi favorilerini yönetir |
| `orders` | Otomatik belge ID; okuma ve oluşturma `userId` sahibiyle sınırlandırılır |
| `addresses` | Otomatik belge ID; `userId` sahibiyle sınırlandırılır |
| `reviews` | Herkes okuyabilir; yazma oturum ve `userId` ile sınırlandırılır |

Kurallar `firestore.rules` içindedir. Firebase proje ayarları verilmediği için Auth ve Firestore canlı olarak test edilmedi; gizli veya uydurma anahtar yoktur. Demo checkout gerçek ödeme almaz.

## Görsel kaynakları

Görseller 7 yerel kategori dosyasından seçilir; 100 ürün aynı kategori görsel grubuna bağlanır. `placehold.co` bağlantısı kalmamıştır. Kaynak fotoğraflar ücretsiz kullanım etiketi görülen Unsplash sayfalarından ve maskara ürün fotoğrafı Radiant Professional ürün sayfasından alınmıştır:

- `skincare-set.jpg` — [Ela De Pure cilt bakım ürünleri, Unsplash](https://unsplash.com/photos/three-skincare-bottles-and-jar-on-counter-aTyW35_SeOI)
- `cream-jar.jpg` — [Krem kavanozu, Unsplash](https://unsplash.com/photos/a-jar-of-cream-sitting-on-top-of-a-white-pedestal-DIy29_zBgQk)
- `foundation.jpg` — [Fondöten ürün fotoğrafı, Unsplash](https://unsplash.com/s/photos/foundation-bottle)
- `lipstick.jpg` — [Ruj ürün fotoğrafı, Unsplash](https://unsplash.com/photos/a-red-lipstick-with-a-black-background-Dm8Wm8IgNDk)
- `perfume.jpg` — [Parfüm şişesi, Unsplash](https://unsplash.com/photos/clear-perfume-bottle-So4eFi-d1nc)
- `haircare.jpg` — [Şampuan ürün fotoğrafı, Unsplash](https://unsplash.com/photos/a-bottle-of-shampoo-on-a-black-background-BVpknzYMmJ0)
- `mascara.webp` — [Maskara ürün fotoğrafı, Radiant Professional](https://radiant-professional.com/en/catalogue/twist-extreme-curl-volume-mascara_524/)

Görseller `public/images/` altındadır ve uygulamanın fotoğraf gösterimi dış bağlantıya ihtiyaç duymaz.

## Kısa rapor taslağı

En fazla iki sayfalık teslim raporu için [docs/rapor-taslagi.md](docs/rapor-taslagi.md) dosyasına bak. Firebase demo kullanıcı/örnek belge şablonu [docs/firebase-demo-seed.json](docs/firebase-demo-seed.json) içindedir; bu gerçek hesap veya canlı Firestore verisi değildir.


### UTF-8 ve etkileşim doğrulama notu

Nuxt HTML yanıtları `text/html;charset=utf-8`, Express JSON yanıtları `application/json; charset=utf-8` döndürür. Sepet ve checkout arayüzündeki Türkçe metinler UTF-8 olarak kaydedilir. Store aksiyonları `clearCart` ve `clearUser` adlarını kullanır; bu ayrım Vite'ın yanlış bir `clear` otomatik içe aktarımı üretmesini önler. Bu çalışma oturumunda izole tarayıcı erişim servisi kullanılamadığından sepet, hızlı bakış ve form tıklamaları uçtan uca doğrulanamadı; HTTP/derleme kontrolleri AI-LOG.md'de ayrı belirtilmiştir.

## Son tasarım ve veri revizyonu

Ana sayfa şimdi kampanya fiyatları, kategoriler, çok satanlar, Luna Beauty demo seçkisi, yeni eklenenler, son görüntülenenler, marka dizini, demo hizmet bilgileri ve bülten alanlarını bu sırayla sunar. Sayfada ürün koleksiyonları API'den gelir; kampanya, marka ve ürün detay bağlantıları mevcut rotaları kullanır. Görsel dili beyaz/siyah ağırlıklı ürün mağazası düzeninde tutuldu, kategoriye özel yerel görseller korundu.

| Akış | Uygulama bağlantısı |
|---|---|
| Kampanya fiyatı | Express ürün yanıtları `originalPrice`, `price`, `discountPercent` döndürür. `ProductPrice` kart, ürün detayı ve hızlı bakışta aynı fiyatı gösterir. |
| Son görüntülenenler | Ürün detayı `catalog` store'a ürün ID'si yazar; `luna-recent-products` en fazla 8 ID saklar; ana sayfa ID listesini API'den ürün olarak getirir. |
| Hesap ve teslimat | Checkout, oturumdaki e-posta/adı ve Firebase varsa kayıtlı adresi kullanır. Hesap sahibi adresi seçebilir veya yeni adresi kaydetmeyi seçebilir. Adres defteri ekleme/düzenleme/silme sunar. |
| Katalog özgünlüğü | Önceki örneklerde hedef mağazanın özel marka adıyla yazılmış 10 sentetik ürün, özgün Luna Beauty demo markasına taşındı. Toplam 100 ürün, 10 kategori ve 10 marka korunur. |

Tarayıcıda sepet, hızlı bakış, demo giriş ve ödeme akışını doğrulamak için ayrı tarayıcı otomasyonuna ihtiyaç vardır. Bu revizyonun test sonuçları ve gerçek Firebase sınırı AI-LOG.md içinde kayıtlıdır.

Son HTTP doğrulamasında Express'ten gelen ürün fiyat verisi Nuxt SSR HTML'inde de kontrol edildi: `/` 12 kart, `/makyaj` 12 kart, `/urun/demo-001` 8 ilgili kart ve ₺411 eski / ₺349 yeni fiyatla `%15` rozeti, `/marka/luna-beauty` 10 kart. Bu test, tarayıcı tıklama testi değildir. Firebase proje yapılandırması yoktur; canlı Auth/Firestore ve hesap sayfalarındaki etkileşim testi yapılmamıştır. Bu revizyon öncesi Git geçmişinde 2 commit vardı; entegre revizyon commit'iyle toplam 3'e çıkacak ve 50 hedefi için 47 commit eksik kalacaktır. 100 ürünün hepsinin JSON `image` yolu için karşılık gelen yerel dosyası testte bulundu.

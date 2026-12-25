# Luna Beauty

Web Programlama dersi için hazırlanmış, Sephora Türkiye’nin alışveriş düzeninden esinlenen kozmetik e-ticaret ön yüzü demosu. Güzellik kategorileri, kampanya vitrini ve ürün/hesap akışları sayfa kapsamını çalışmaya elverişli kıldığı için bu hedef seçilmiştir. Luna Beauty adı, yerel ürün görselleri ve örnek katalog verisi kullanılır. Hedef sitenin API’sine istek gönderilmez. Gerçek ödeme, kargo veya stok bağlantısı yoktur.

## Teknolojiler

- Nuxt 3.21, Vue 3 Composition API (`<script setup lang="ts">`)
- TypeScript strict, Pinia 3 ve Nuxt Vue Router
- Express 5 yerel JSON API
- İsteğe bağlı Firebase Authentication ve Cloud Firestore
- Atomic Design: atoms, molecules, organisms, layouts ve pages

## Kurulum ve çalıştırma

Node.js 26 ile proje kökünde:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

Firebase ayarları boşsa uygulama demo modunda açılır. Geliştirme için iki terminal kullan:

```powershell
# Terminal 1
npm.cmd run api

# Terminal 2
npm.cmd run dev
```

Nuxt: `http://localhost:3000` · API sağlık kontrolü: `http://localhost:3001/health`

Firebase kullanımı için kendi Firebase projesinde e-posta/şifre Authentication ve Firestore’u etkinleştir, `firestore.rules` kurallarını yükle ve `.env.example` içindeki istemci ayarlarını `.env` dosyasına gir. Bu depoda Firebase proje bilgisi veya gerçek test hesabı yoktur. `docs/firebase-demo-seed.json` yalnızca örnek belge şablonudur.

## Sayfalar

`pages/` altında 34 Vue dosyası vardır:

| Grup | Rotalar |
|---|---|
| Ana sayfa ve katalog | `/`, `/makyaj`, `/cilt-bakimi`, `/parfum`, `/sac-bakimi`, `/vucut-banyo`, `/ozel-setler` |
| Ürün ve marka | `/urun/[id]`, `/markalar`, `/marka/[slug]` |
| Keşif ve arama | `/kampanyalar`, `/kampanyalar/[slug]`, `/arama` |
| Satın alma | `/sepet`, `/odeme`, `/siparis-onayi` |
| Kimlik | `/giris`, `/kayit`, `/sifremi-unuttum` |
| Hesap | `/hesabim/profil`, `/hesabim/siparislerim`, `/hesabim/siparislerim/[id]`, `/hesabim/adreslerim`, `/hesabim/favorilerim`, `/hesabim/yorumlarim` |
| Bilgi, mağaza ve servis | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade-ve-degisim`, `/kullanim-kosullari`, `/magazalar`, `/servisler` |
| Bilinmeyen rota | `/[...slug]` |

## Render seçimi

Render modları `nuxt.config.ts` içindeki `routeRules` ile seçilir. Aşağıdaki sayılar alt sınırı karşılar; kullanıcıya özel ekranlar için ek CSR rotaları da bulunur.

| Mod | Örnekler | Gerekçe |
|---|---|---|
| SSR: 6+ rota | `/`, `/makyaj`, `/parfum`, `/cilt-bakimi`, `/urun/**`, `/marka/**` (ayrıca saç/vücut/set sayfaları) | Katalog içeriği ilk HTML’de bulunur ve arama motorlarına sunulur. |
| SSG: 4 ana rota + 6 kampanya rotası | `/markalar`, `/kampanyalar`, `/hakkimizda`, `/sss` ve `nitro.prerender.routes` içinde tanımlı altı kampanya | Build sırasında statik HTML üretilir. Generate öncesinde API çalışmalıdır. |
| CSR: 2+ rota | `/arama`, `/sepet`, `/odeme`, `/siparis-onayi`, auth ve `/hesabim/**` | Kullanıcıya özel veya etkileşim ağırlıklı içerik tarayıcıda yüklenir. |

Tüm herkese açık sayfalarda sayfa başlığı/açıklaması için SEO yardımcıları kullanılır. Veri ekranlarında yükleniyor, hata ve boş durum bileşenleri bulunur.

## Mimari ve kapsam

- Bileşen sayıları: 16 atom, 13 molecule, 25 organism.
- Dört layout: `default`, `auth`, `checkout`, `account`.
- Beş Pinia store: auth, cart, favorites, catalog ve ui.
- On iki composable, üç route middleware ve 18 merkezi TypeScript interface/type.
- Express’te 13 GET endpoint’i vardır. Ürün/arama/kategori/marka uçları filtre, sıralama veya sayfalama parametreleri alır.
- `server-api/data/catalog.json`: 100 ürün, 10 kategori ve 10 marka.
- Ürün kartı, sepet satırı ve arama kutusu props/emits ile çalışır. Store ve API etkileşimleri organism katmanında bağlanır.

Pinia sepet/favorileri ve API katalog durumunu yönetir. Demo hesaplarında sepet, favori, adres, yorum ve sipariş depolaması kullanıcı kimliğine göre ayrılır. Firebase etkin olduğunda profil, sepet ve favoriler UID ile; adres, sipariş ve yorumlar kullanıcı sahipliğiyle Firestore’da sınırlandırılır. Kurallar `firestore.rules` içindedir. Canlı Firebase bağlantısı bu projede doğrulanmamıştır.

Checkout adres → kargo → demo ödeme şeklinde üç adımdır. Kredi kartı alınmaz ve ödeme sağlayıcısı çağrılmaz. Giriş, kayıt, adres ve checkout alanları istemci tarafında doğrulanır.

## Ürün detayı ve bilinen sınırlar

Ürün detayında katalog görseli, fiyat, stok, puan özeti, benzer ürünler ve yorum bölümü bulunur. Katalog `Product` kaydı yalnızca bir `image` alanı taşır; gerçek galeri ve varyant verisi olmadığı için ürün varyantı veya ek fotoğraf uydurulmaz. Puan ve değerlendirme sayısı örnek katalog özetidir. Yorumlar Firebase yapılandırıldığında `reviews` koleksiyonundan okunup yazılır; demo yorumları yalnızca ilgili demo hesabının tarayıcı depolamasında kalır.

Tarayıcıda tıklama ve mobil/tablet etkileşim testleri, otomasyon hostu olmadığı için tamamlanmadı. Nitro build çıktısında `cache-driver.js` çözümleme uyarısı görülebilir; build ve generate tamamlanır.

## Doğrulama komutları

```powershell
npx.cmd tsc --noEmit
npx.cmd tsc --noEmit -p server-api/tsconfig.json
npm.cmd exec -- vue-tsc --noEmit
npm.cmd run test:account-isolation
npm.cmd run test:forms
npm.cmd run test:purchase-reviews
npm.cmd run build
npm.cmd run generate
```

Hesap izolasyonu/posta kodu, form doğrulama ve satın alma temelli yorum testleri ilgili scriptlerde çalışır. API endpoint smoke kontrolü için Express'i npm.cmd run api ile başlatıp yerel HTTP uçlarını kontrol et; generate öncesinde de API çalışır durumda olmalıdır.

Yorum gönderimi için giriş yapılmış hesaba ait, ürünü içeren ve iptal edilmemiş bir sipariş gerekir. Yeni siparişlerde purchasedProductIds alanı checkout sırasında yazılır; Firestore kuralı sipariş sahibini, ürünü ve deterministik sipariş/ürün review kimliğini kontrol eder. Ödeme bu eğitim projesinde simüle edilir; Firestore kuralı gerçek bir ödeme sağlayıcısından tahsilat kanıtlayamaz.

## Teslim dosyaları

- `AGENTS.md`: teknoloji, mimari ve güvenlik çalışma kuralları.
- `AI-LOG.md`: AI destekli çalışma ve doğrulama kayıtları.
- `.env.example`: Firebase dahil boş yerel yapılandırma alanları.
- `docs/firebase-demo-seed.json`: gerçek kullanıcı/sipariş değildir; Firebase yapılandırması olmadan bir test kullanıcısı veya örnek Firestore siparişi oluşturulamaz.
- `docs/rapor-taslagi.md`: teslimden önce öğrenci adı ve tarihi tamamlanacak kısa rapor.
- `docs/demo-video-akisi.md`: 7 dakikalık sunum akışı ve gösterilecek kod dosyaları. PDF’nin resmi video süresi 3–5 dakika; gerekiyorsa kaydı bu sınıra göre kısalt. Video dosyasının kendisi değildir.

GitHub `origin` remote adresi tanımlıdır. Git geçmişinde 50 anlamlı commit hedefi bu teslim denetiminde karşılanmamıştır. Gereksinim PDF’si yerel kaynak dosyasıdır ve depoya eklenmemelidir. Kurulum, test sonuçları ve sınırlar için bu dosyayı ve `AI-LOG.md` kaydını esas al.

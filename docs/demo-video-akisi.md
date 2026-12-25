# Luna Beauty: 7 dakikalık sunum akışı

Bu plan ekran kaydı ve sözlü sunum içindir; video dosyası değildir. PDF’nin resmi video teslim ölçütü 3–5 dakikadır. Öğretim elemanı süreyi katı uyguluyorsa bu akışı kısaltıp ana alışveriş akışını koru.

## Hazırlık

- `npm.cmd run api` ve `npm.cmd run dev` ayrı terminallerde başlat.
- Kayıt için yeni/özel tarayıcı profili kullan; kişisel Chrome, e-posta, parola ve adres görünmesin.
- Firebase yapılandırması yoksa demo modunu açıkça söyle. Gerçek ödeme, kargo veya Firebase bağlantısı varmış gibi anlatma.

## Akış

| Zaman | Ekranda göster | Kod dosyası ve ana mesaj |
|---|---|---|
| 0:00–0:35 | Ana sayfa, hero, üst duyuru, ilk carousel | `pages/index.vue`, `components/organisms/HeroBanner.vue`: katalog temelli vitrin ve yerel görseller. |
| 0:35–1:10 | Header mega menüsü; mobil genişlikte menüyü aç | `components/organisms/SiteHeader.vue`: kategori, mağaza ve servis gezinmesi. |
| 1:10–1:55 | Arama önerisi, kategori filtresi/sıralaması ve URL | `pages/arama.vue`, `components/organisms/CatalogListing.vue`, `server-api/src/index.ts`: Express JSON API. |
| 1:55–2:40 | Ürün detayında fiyat, favori, yorumlar ve benzer ürünler | `pages/urun/[id].vue`, `components/organisms/ProductDetailPanel.vue`: tek katalog görseli; katalogda galeri/varyant kaynağı yok. |
| 2:40–3:25 | Mini sepet ve sepet sayfasında miktar değiştir/sil | `stores/cart.ts`, `components/organisms/MiniCartDrawer.vue`: Pinia ve demo sepet davranışı. |
| 3:25–4:25 | Adres → kargo → demo ödeme → sipariş onayı | `components/organisms/CheckoutPanel.vue`, `composables/useFormValidation.ts`: doğrulama ve simüle checkout. |
| 4:25–5:05 | Sipariş listesi ve bir siparişin detay sayfası | `pages/hesabim/siparislerim/[id].vue`, `composables/useAccountStorage.ts`: kullanıcıya özel demo kayıtları. |
| 5:05–5:40 | İkinci demo hesapta boş/ayrı favori ve sepet; yorum silme | `composables/useAccountStorage.ts`, `composables/useReviewActions.ts`: demo izolasyonu; gerçek Firebase değil. |
| 5:40–6:20 | Kampanya seçkisi ve mobil görünüm | `pages/kampanyalar/[slug].vue`, `assets/css/main.css`: katalogdan seçilen ürünler ve responsive düzen. |
| 6:20–7:00 | Firestore rules, routeRules, test sonucu ve teslim sınırları | `firestore.rules`, `nuxt.config.ts`, `tests/account-isolation.test.ts`: UID kısıtları ve doğrulama. Canlı Firebase ayarı yoksa bunu belirt. |

## Teslim kontrolü

- Öğrenci adı ve tarihini `docs/rapor-taslagi.md` dosyasına ekle.
- PDF resmi süre sınırı geçerliyse 3–5 dakikalık kısa kayıt hazırla; bu 7 dakikalık akış konuşma/sunum planıdır.
- Videoyu dersin teslim alanına kendin yükle. Gizli anahtarları, Firebase `.env` dosyasını veya kişisel hesap bilgilerini kayda/depoya ekleme.

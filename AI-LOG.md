# AI kullanım günlüğü

Bu günlük, Codex ile yapılan önemli çalışma adımlarını, çıktının değerlendirmesini ve elle yapılan kontrolleri kaydeder. AI tarafından üretilen kod teslimden önce TypeScript, API veya build komutlarıyla doğrulanmalıdır. Gizli anahtarlar ve gerçek kullanıcı bilgileri bu günlükte tutulmaz.

## 1. 2026-12-23 — Depo ve mevcut işlerin incelenmesi

**İstem özeti:** Projeyi sıfırdan kurmadan mevcut Git durumu, dosya yapısı, çalışan uygulama ve yarım kalan değişiklikleri incele.

**Çıktı ve değerlendirme:** Mevcut Nuxt/Express projesi korundu; eski değişiklikler silinmedi. Sonraki işler proje gereksinimlerine göre aşamalara ayrıldı.

**Elle kontrol:** Git geçmişi ve çalışma ağacı gözden geçirildi; API, layout, sayfa, store ve bileşenler listelendi.

## 2. 2026-12-23 — Yerel katalog ve Express API

**İstem özeti:** Gerçek site API’sini kullanmadan, ürün/kategori/marka verisini yerel JSON’dan sunan tipli Express uçları oluştur.

**Çıktı ve değerlendirme:** Express API ve katalog dosyası mevcut mimaride tutuldu. Ürün, kategori ve marka sayıları gereksinim alt sınırlarını karşılıyor.

**Elle kontrol:** Katalog 100 ürün, 10 kategori ve 10 marka içeriyor. API listeleri filtreleme, sıralama veya sayfalama sorgularını kabul ediyor.

## 3. 2026-12-23 — Dosya tabanlı Nuxt sayfaları ve layout’lar

**İstem özeti:** Mevcut Nuxt 3 projesinde mağaza, auth, checkout ve hesap akışlarını ayrı sayfa/layout’larda kur.

**Çıktı ve değerlendirme:** Dosya tabanlı statik ve dinamik rotalar, middleware’ler ve dört layout kullanıldı. Kapsam, yalnızca ana sayfayla sınırlandırılmadı.

**Elle kontrol:** `pages/` altında 15’ten fazla rota dosyası, dört layout ve üç middleware bulunduğu doğrulandı.

## 4. 2026-12-23 — Bileşen hiyerarşisi ve mağaza görünümü

**İstem özeti:** Atomic Design klasörlerini koruyarak ortak header, footer, ürün kartları, formlar ve katalog bölümleri geliştir.

**Çıktı ve değerlendirme:** Bileşenler atoms, molecules ve organisms altında toplandı; Nuxt sayfaları layout ve organism’leri bir araya getiriyor.

**Elle kontrol:** UI metinleri, görsellerin katalog kategorileriyle eşleşmesi ve bileşen sayı alt sınırları incelendi. Hedef sitenin logosu ve fotoğrafları alınmadı.

## 5. 2026-12-23 — Sepet, favori ve demo oturum akışları

**İstem özeti:** Firebase ayarı bulunmadığında açıkça demo olan giriş, sepet ve favori etkileşimleri sağla.

**Çıktı ve değerlendirme:** Pinia store’ları ve demo oturumu korundu. Demo akışı gerçek Auth/Firestore bağlantısı olarak tanımlanmadı.

**Elle kontrol:** Sepet adet/silme aksiyonları, favori store’u ve Firebase ayarı yokken gösterilen demo açıklamaları kod üzerinden incelendi.

## 6. 2026-12-23 — Ürün fiyatı, kampanya ve son görüntülenenler

**İstem özeti:** İndirim verisini API’de tek yerde üret ve ürün detayından ana sayfaya son görüntülenen ürünleri bağla.

**Çıktı ve değerlendirme:** API ürün yanıtları `price`, `originalPrice` ve `discountPercent` değerlerini birlikte döndürüyor; istemci indirim hesabı yapmıyor. Son görüntülenen kimlikler sekiz ürünle sınırlanıyor.

**Elle kontrol:** Aynı ürünün liste, detay, arama ve kampanya yanıtlarındaki fiyat bilgisi karşılaştırıldı; kullanılmayan dış görsel URL’leri kontrol edildi.

## 7. 2026-12-23 — Checkout ve adres defteri

**İstem özeti:** Adres, kargo ve ödeme adımlarını gerçek ödeme almadan simüle et; kullanıcının adres ve sipariş geçmişini koru.

**Çıktı ve değerlendirme:** Checkout üç adımdan oluşuyor. Demo siparişi ve adres kaydı açık biçimde demo olarak etiketleniyor; ödeme sağlayıcısı eklenmedi.

**Elle kontrol:** Zorunlu alan doğrulamaları, kullanıcıya ait adres sorgusu ve sipariş onay özetinin kaynağı incelendi. Canlı ödeme yapılmadı.

## 8. 2026-12-23 — İstemci hidrasyonu ve metin düzeltmeleri

**İstem özeti:** Build/istemci hatalarını izleyip çalışmayan store aksiyonlarını ve bozuk Türkçe metinleri düzelt.

**Çıktı ve değerlendirme:** Sepet temizleme ve auth temizleme eylemleri ayrı adlandırıldı; ilgili çağrılar güncellendi. Bir önceki denemelerde yanlış otomatik import oluşturan belirsiz `clear` adı kaldırıldı.

**Elle kontrol:** TypeScript ve build tekrar çalıştırıldı; sepet, checkout ve sipariş sayfası metinleri UTF-8 olarak gözden geçirildi.

## 9. 2026-12-24 — Demo kullanıcı verisi izolasyonu

**İstem özeti:** Demo e-postalarını normalize et; sepet, favori, adres ve sipariş verilerini kullanıcı kimliğine göre ayır.

**Çıktı ve değerlendirme:** E-posta kırpılıp küçük harfe çevriliyor ve demo ID’ye bağlanıyor. Kullanıcı değişiminde store’lar temizlenip yeni kapsam yükleniyor; ortak eski anahtarlar bir hesaba aktarılmıyor.

**Elle kontrol:** Hesap izolasyonu otomatik testi 3/3 geçti. Firebase sorgularının UID/userId kullandığı ve Firestore rules sahiplik şartları kod üzerinden gözden geçirildi. Canlı Firebase yapılandırması yok.

## 10. 2026-12-24 — Ana sayfa, gezinme ve arama

**İstem özeti:** Ana sayfayı daha zengin vitrine dönüştür; menü, carousel, autocomplete ve filtre akışlarını tamamla.

**Çıktı ve değerlendirme:** Hero, keşif kartları, carousel’ler, mega menü, arama önerileri ve URL ile eşleşen filtreler mevcut bileşenler üzerine eklendi.

**Elle kontrol:** TypeScript ve build/generate çalıştırıldı. Tarayıcı otomasyon hostu bulunmadığı için gerçek mobil/tıklama akışı doğrulanmadı.

## 11. 2026-12-24 — Kampanya rotaları ve statik çıktı

**İstem özeti:** Aynı indirim listesini çoğaltmadan kategori/marka ve katalog seçkilerine dayalı kampanya sayfaları oluştur.

**Çıktı ve değerlendirme:** Altı alt rota gerçek ürün API’lerinden besleniyor. Dinamik sayfaların parent kampanya sayfasına düşmesi tespit edilip iç içe NuxtPage düzeni ve prerender listesi eklendi.

**Elle kontrol:** Generate çıktısındaki altı HTML dosyasının başlığı ve ürün kartı işaretleri ayrı ayrı doğrulandı.

## 12. 2026-12-24 — PDF gereksinim denetimi ve Atomic Design düzeltmesi

**İstem özeti:** Hocanın PDF kontrol listesini mevcut dosyalarla eşleştir; yalnız eksik/hatalı maddeleri tamamla.

**Çıktı ve değerlendirme:** `ProductCard`, `CartItem` ve `SearchBox` moleküllerindeki store/API erişimi organism’lere taşındı. Ürün yorum formu ve hesap yorum geçmişi eklendi; Firestore yorum belgeleri kullanıcı UID’sine sınırlandı. `/sepet` CSR olarak tanımlandı.

**Elle kontrol:** Atoms/molecules klasörlerinde store/API çağrısı ve kaynak kodda açık `any` arandı; eşleşme bulunmadı. Ürün galeri/varyant verisi katalogda olmadığı için üretilmedi.

## 13. 2026-12-24 — Teslim belgeleri ve son doğrulama

**İstem özeti:** README, kısa rapor ve video hazırlık bilgisini gerçek proje sınırlarıyla eşleştir.

**Çıktı ve değerlendirme:** README sadeleştirilip güncel rota/render tablosuyla yenilendi. İki sayfayı aşmaması hedeflenen kısa rapor ve 3–5 dakikalık kayıt akışı eklendi; kayıt videosunun kendisi oluşturulmadı.

**Elle kontrol:** Frontend/Express TypeScript, hesap testleri, build ve generate tekrar çalıştırıldı. 13 API endpoint’i HTTP ile kontrol edildi. Nitro cache-driver uyarısı kaldı; gerçek Firebase ve tarayıcı etkileşim testi bu ortamda yapılamadı. Git geçmişinde 3 commit vardır.

## 14. 2026-12-24 — Sipariş ayrıntısı, posta kodu, review silme ve header

**İstem özeti:** Mevcut kullanıcı akışlarındaki dört hatayı düzelt, hizmet gezinmesini başlığa taşı ve header taşmasını azalt.

**Çıktı ve değerlendirme:** Sipariş listesi parent rotası nested NuxtPage ile çocuk sipariş ayrıntısını render ediyor. Detayda ürün satır tutarı/miktarı, adres, durum, tarih, kargo ve toplam gösteriliyor; checkout yeni siparişlere subtotal/kargo/total alanlarını kaydediyor. Posta kodu formda rakam dışı karakterleri anında siliyor ve AddressBook/Checkout kaydından önce beş rakam olarak doğrulanıyor. Review silme onaylı, aktif kullanıcıya ait ve Firebase/yerel depolama yolunda listeyi güncelliyor. Ürün detayına favori kalbi eklendi. Header’da Mağazalar ve Servisler tek üst bağlantı oldu; kampanya menüde sona alındı.

**Test sonucu:** TypeScript (frontend ve server-api) geçti; hesap izolasyonu 4/4, API GET endpointleri 13/13 geçti. npm.cmd run build ve npm.cmd run generate başarılı; generate 62 rota oluşturdu. Nitro cache-driver dış bağımlılık uyarısı kaldı. Browser host erişilemediği için gerçek tarayıcı tıklama/responsive testi yapılmadı. Firebase yapılandırması olmadığından canlı Firebase akışı doğrulanmadı. git diff --check boşluk hatası göstermedi; yalnızca CRLF dönüştürme uyarıları verdi.

## 15. 2026-12-25 — Son görsel hiyerarşi ve teslim durumu

**İstem özeti:** Görsel benzerliği önceliklendir, PDF teslim maddelerini tekrar doğrula ve varsa gerçek testlerle raporla.

**Çıktı ve değerlendirme:** Header, mağaza genişliği, tipografi, hero, ürün kartları, ürün detayı ve mobil kırılımlarına odaklanan son CSS düzeni eklendi. 7,5 dakikalık demo kayıt planı hazırlandı; PDF’nin resmi 3–5 dakika şartıyla farkı dokümana not edildi. Ürün kataloğunda tek görsel alanı olduğundan galeri/varyant uydurulmadı. Firebase seed dosyası yalnızca şablon; canlı test hesabı veya gerçek örnek sipariş değildir.

**Test sonucu:** Frontend ve Express TypeScript geçti; hesap izolasyonu/posta kodu testleri 4/4, API GET uçları 13/13 geçti. Build ve generate başarılı; generate 280 rota oluşturdu. Nitro cache-driver uyarısı kaldı. Ayrı browser hostu yok, bu yüzden gerçek tıklama/viewport karşılaştırması yapılmadı. Firebase .env yapılandırması boş, canlı Auth/Firestore testi yapılamadı. Üç commit ve yapılandırılmamış remote aynı kaldı.

## 16. 2026-12-25 — Teslim öncesi yerel doğrulama

**İstem özeti:** Browser hostuna tekrar bağlanmadan Playwright varlığını, proje kapsamını ve son testleri kontrol et.

**Çıktı ve değerlendirme:** Playwright, `@playwright/test` ve Puppeteer kurulu değil; ek paket kurulmadı. Dosya sayımı PDF alt sınırlarını karşılıyor: 34 sayfa, 4 layout, 16 atom, 13 molecule, 25 organism, 5 store, 12 composable, 3 middleware, 13 Express endpoint; katalog 100 ürün, 10 kategori ve 10 marka. Firebase seed hâlâ yalnızca şablon, `.env` yok. Çalışma ağacındaki önceki değişiklikler ve `.vscode/` içeriği korunuyor.

**Test sonucu:** Frontend ve Express TypeScript geçti; hesap izolasyonu/posta kodu 4/4 ve API GET uçları 13/13 geçti. En son kaynak değişikliğinden sonra build ve generate de başarılı; 280 rota oluşturuldu. Nitro cache-driver uyarısı sürüyor. Playwright ekran görüntüsü ve gerçek browser etkileşim testi yapılamadı.

## 17. 2026-12-25 — GitHub öncesi dosya güvenliği kontrolü

**İstem özeti:** GitHub yüklemesi öncesi hassas/yerel dosyaları denetle; remote, commit ve push yapmadan eksik güvenlik ignore kurallarını tamamla.

**Çıktı ve değerlendirme:** `.env` yok, `.env.example` içindeki Firebase alanları boş. İzlenen dosyalarda Firebase service account, private key, token veya build çıktısı bulunmadı. E-posta eşleşmesi yalnızca `example.invalid` test şablonu ve hesap izolasyonu test dosyasında görüldü. Untracked `.vscode/settings.json` gizli bilgi içermiyor ancak yerel editör ayarı olduğu için `.vscode/` `.gitignore` kapsamına alındı; coverage ve private-key/service-account desenleri de ignore listesine eklendi.

**Test sonucu:** Sadece `.gitignore` kural eşleşmesi kontrol edildi; dosya silinmedi, commit/push yapılmadı. Git remote yok ve HEAD geçmişinde 3 commit var. Playwright kurulu değil; Firebase canlı yapılandırması ve gerçek test hesabı yok.

## 18. 2026-12-25 — Son doğrulama ve commit hazırlığı

**İstem özeti:** Teslim öncesi tüm otomatik kontrolleri yinele, 7 dakikalık sunum planını hazırla ve gerçek değişiklikleri konu bazında ayır.

**Çıktı ve değerlendirme:** Demo akışı 7 dakikaya düzenlendi; PDF’nin resmi 3–5 dakika video maddesi ve gösterilecek kod dosyaları planda açıklandı. On gerçek konu commit’i, önceki üç commit korunarak oluşturuldu; toplam 13 commit var. PDF, `.env`, build çıktıları ve yerel VS Code ayarları commit dışı bırakıldı. Push yapılmadı.

**Test sonucu:** Frontend/Express TypeScript, hesap izolasyonu 4/4, API GET endpointleri 13/13, build ve generate geçti; generate 280 rota üretti. Nitro cache-driver uyarısı kaldı. Firebase yapılandırması ve browser/Playwright testi yok.


## 19. 2026-12-25 ? Strict typing and final Firebase probe

**Work:** Fixed the `OrderHistory` fallback generic so orders retain their `Order[]` type, and reset the autocomplete request data with the declared `null` empty state. Verified all six Firebase public config entries are present in the local `.env` without printing or staging their values. A read-only Firebase Auth request reached the service. The read-only Firestore SDK request returned `invalid-argument`; the unauthenticated REST probe reached the endpoint (HTTP 400), so Firestore access and UID security rules are not confirmed.

**Checks:** Frontend TypeScript, Express TypeScript, and `vue-tsc` passed. Account isolation/postal code tests passed 4/4. API route smoke passed 13/13. `npm run build` and `npm run generate` passed; generate prerendered 62 routes. Nitro still emits the unresolved `cache-driver.js` external dependency warning. No browser interaction test or authenticated Firestore test was run.


## 20. 2026-12-25 ? Form validation regression coverage

**Work:** Added automated coverage for email, password/confirmation, required/address, and Turkish postal-code validation. Added the `test:forms` package script.

**Checks:** `npm.cmd run test:forms` passed 4/4.


## 21. 2026-12-25 ? Mobile navigation accessibility

**Work:** The mobile navigation toggle now announces its current action, identifies the controlled navigation landmark, and closes the menu when a top-level route is chosen.

**Checks:** `npm.cmd exec -- vue-tsc --noEmit` passed. No browser-driven mobile interaction test was available.


## 22. 2026-12-25 — Refresh report and verification instructions

**Work:** Updated the project report with current test/build results and the actual local Firebase probe limitations. Updated README verification commands, Firebase wording, and Git remote/commit status so it no longer describes the old 13-commit, no-remote state.

**Checks:** `git diff --check` passed. Documentation claims match the checks recorded above; student name/date and the actual demo recording remain for the student to complete.


## 23. 2026-12-25 — Final generate correction

**Work:** The final generate run was performed with the Express API running and prerendered 280 routes. Updated the delivery report from the earlier API-unavailable 62-route result to this final result.

**Checks:** Final API route smoke passed 13/13; final `npm.cmd run generate` succeeded and prerendered 280 routes. Nitro cache-driver resolution warning remains.


## 24. 2026-12-25 — Purchase-gated reviews and profile/navigation fixes

**Work:** Closed the service dropdown hover gap. The profile now shows the Auth display name and email, with an owner-scoped Firestore profile fallback. Checkout orders store purchased product IDs; review forms require a signed-in account and an eligible owned order, and review IDs are deterministic per order/product. Firestore rules validate the owned non-cancelled order and product list, deny review updates, and keep owner-only deletion. Existing review documents are untouched.

**Checks:** Purchase eligibility and duplicate prevention tests passed 3/3. Frontend, server, and Vue TypeScript checks passed. Live Firebase rules/emulator and desktop/mobile browser interactions remain unverified. The checkout is simulated; rules cannot prove an actual payment.


## 25. 2026-12-25 — Service dropdown hover continuity

**Work:** Removed the 10px hover gap between the service trigger and dropdown so the pointer can move into the menu without closing it. The compact/mobile layout keeps using the separate service links in the mobile drawer.

**Checks:** Vue TypeScript passed in the final check. No desktop/mobile browser interaction test was available.


## 26. 2026-12-25 — Account profile identity display

**Work:** The profile page now shows full name and email as separate labeled values. It uses Firebase Auth displayName first, then reads the matching UID-owned users/{uid} document when needed; demo profiles stay account-local. Registration already stores displayName on the Auth user and the UID-linked profile document, so existing registration data was left intact.

**Checks:** TypeScript and Nuxt build passed. Firestore fallback could not be live-tested because the Firebase emulator/tooling is unavailable.


## 27. 2026-12-25 — Purchase-gated reviews

**Work:** New checkout orders now carry the product IDs used by review eligibility. Review creation checks the signed-in owner's non-cancelled order and product, uses a deterministic order/product document ID, and denies document updates while preserving owner deletion. Existing reviews and orders were not removed. The profile uses Auth displayName and a UID-scoped Firestore fallback.

**Checks:** Purchase eligibility/duplicate regression tests passed 3/3; frontend, Express, and Vue TypeScript passed; API routes passed 13/13; build and generate passed (280 routes). Firestore rule emulator and live authenticated access were unavailable; simulated checkout is not proof of an actual payment.


## 28. 2026-12-25 — Storefront visual refinement

**Work:** Increased desktop storefront hierarchy and content scale across the header, hero, section headings, category tiles, product cards, campaign cards, and listing controls, with tablet/mobile overrides. Replaced repeated editorial imagery in the hero and campaign/discovery areas with distinct local skincare, fragrance, and makeup images. Added category variety where an existing local asset matches the category. Added source and license notes for the three Unsplash editorial images in `public/images/IMAGE-CREDITS.md`. Catalog product imagery and data were left unchanged to avoid falsely matching a product image to an unrelated brand or variant.

**Checks:** Frontend Vue/TypeScript check and Express TypeScript check passed. Account isolation, form, and purchase-review tests passed (11 total). `npm.cmd run build` succeeded; Nitro still reports its cache-driver resolution warning. `npm.cmd run generate` succeeded with the API unavailable and prerendered 62 routes. A separate API-enabled run reached 280 prerendered routes, but the enclosing process returned exit code 1, so that run is not recorded as a clean successful command. No rendered desktop/mobile browser comparison was available.

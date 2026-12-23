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

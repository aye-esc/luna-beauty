<script setup lang="ts">
const favorites = useFavorites()
const cart = useCartStore()
const ui = useUiStore()
const auth = useAuthStore()
const links = [
  { to: '/makyaj', label: 'Makyaj', kind: 'makeup' },
  { to: '/cilt-bakimi', label: 'Cilt bakımı', kind: 'skincare' },
  { to: '/parfum', label: 'Parfüm', kind: 'fragrance' },
  { to: '/ozel-setler', label: 'Özel setler', kind: 'sets' },
  { to: '/sac-bakimi', label: 'Saç', kind: 'hair' },
  { to: '/vucut-banyo', label: 'Vücut ve banyo', kind: 'body' },
  { to: '/markalar', label: 'Markalar', kind: 'brands' },
  { to: '/kampanyalar', label: 'Kampanyalar', kind: 'sale' }
]
const menu = ref('')
const serviceMenuOpen = ref(false)
const menus: Record<string, Array<{ to: string; label: string }>> = {
  brands: [
    { to: '/marka/luna-beauty', label: 'Luna Beauty' }, { to: '/marka/rare-beauty', label: 'Rare Beauty' },
    { to: '/marka/fenty-beauty', label: 'Fenty Beauty' }, { to: '/marka/dior', label: 'Dior' }, { to: '/marka/nars', label: 'NARS' }
  ],
  makeup: [{ to: '/makyaj', label: 'Tüm makyaj' }, { to: '/makyaj?category=makeup', label: 'Makyaj ürünleri' }, { to: '/makyaj?category=lips', label: 'Dudak ürünleri' }, { to: '/makyaj?category=eyes', label: 'Göz ürünleri' }],
  skincare: [{ to: '/cilt-bakimi', label: 'Tüm cilt bakımı' }, { to: '/cilt-bakimi?category=cleanser', label: 'Temizleyiciler' }, { to: '/cilt-bakimi?category=serum', label: 'Serumlar' }, { to: '/cilt-bakimi?category=moisturizer', label: 'Nemlendiriciler' }, { to: '/cilt-bakimi?category=sunscreen', label: 'Güneş koruyucular' }],
  fragrance: [{ to: '/parfum', label: 'Tüm parfümler' }, { to: '/arama?q=parfüm', label: 'Parfüm keşfi' }, { to: '/ozel-setler', label: 'Koku setleri' }],
  sets: [{ to: '/ozel-setler', label: 'Tüm özel setler' }, { to: '/kampanyalar/set-hediye', label: 'Set ve hediye fikirleri' }],
  hair: [{ to: '/sac-bakimi', label: 'Saç ve vücut bakımı' }, { to: '/vucut-banyo', label: 'Vücut ve banyo' }],
  body: [{ to: '/vucut-banyo', label: 'Tüm vücut ve banyo' }, { to: '/arama?q=vücut', label: 'Vücut bakımı' }],
  sale: [{ to: '/kampanyalar', label: 'Tüm kampanyalar' }, { to: '/kampanyalar/marka-firsatlari', label: 'Marka fırsatları' }, { to: '/kampanyalar/cilt-bakimi', label: 'Cilt bakımı fırsatları' }, { to: '/kampanyalar/makyaj', label: 'Makyaj seçkisi' }]
}
function closeMenu(): void { menu.value = ''; serviceMenuOpen.value = false; ui.mobileMenuOpen = false }
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenu">
    <div class="promo-strip"><span>GÜZELLİK KEŞİFLERİNE HOŞ GELDİN</span><span>Öğrenci projesi · Sepet ve ödeme akışı demo amaçlıdır</span></div>
    <div class="site-header__top">
      <UiLogo /><SearchAutocomplete />
      <div class="header-actions">
        <div class="header-service-wrap" @mouseenter="serviceMenuOpen = true" @mouseleave="serviceMenuOpen = false">
          <button class="header-service-trigger" type="button" :aria-expanded="serviceMenuOpen" @focus="serviceMenuOpen = true" @click="serviceMenuOpen = !serviceMenuOpen">Mağazalar ve Servisler <span aria-hidden="true">⌄</span></button>
          <div v-if="serviceMenuOpen" class="header-service-menu" aria-label="Mağazalar ve servisler">
            <NuxtLink to="/magazalar" @click="closeMenu">Mağazalar →</NuxtLink>
            <NuxtLink to="/servisler" @click="closeMenu">Güzellik servisleri →</NuxtLink>
          </div>
        </div>
        <NuxtLink class="header-icon-link" to="/hesabim/favorilerim" aria-label="Favorilerim">♡<small v-if="favorites.count">{{ favorites.count }}</small></NuxtLink>
        <NuxtLink class="header-icon-link account-icon" :to="auth.user ? '/hesabim/profil' : '/giris'" aria-label="Kullanıcı hesabı">♙</NuxtLink>
        <button class="header-cart header-cart--drawer" type="button" :aria-label="`Sepeti aç, ${cart.itemCount} ürün`" @click="ui.cartDrawerOpen = true"><span aria-hidden="true">♧</span><span>Sepet ({{ cart.itemCount }})</span></button>
      </div>
      <button class="menu-toggle" type="button" :aria-expanded="ui.mobileMenuOpen" aria-controls="primary-navigation" :aria-label="ui.mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'" @click="ui.toggleMobileMenu()">{{ ui.mobileMenuOpen ? '×' : '☰' }}</button>
    </div>
    <nav id="primary-navigation" class="main-nav" :class="{ 'main-nav--open': ui.mobileMenuOpen }" aria-label="Ana menü" @mouseleave="menu = ''">
      <div v-for="link in links" :key="link.to" class="nav-item" @mouseenter="menu = menus[link.kind] ? link.kind : ''">
        <NuxtLink :class="{ 'nav-sale': link.kind === 'sale' }" :to="link.to" @focus="menu = menus[link.kind] ? link.kind : ''" @click="closeMenu">{{ link.label }}</NuxtLink>
        <button v-if="menus[link.kind]" class="nav-submenu-toggle" type="button" :aria-label="`${link.label} alt menüsünü aç`" :aria-expanded="menu === link.kind" @click.stop="menu = menu === link.kind ? '' : link.kind">⌄</button>
        <div v-if="menus[link.kind] && menu === link.kind" class="mega-menu">
          <div><span class="eyebrow">{{ link.label }} KOLEKSİYONU</span><h3>Güzellik seçkini keşfet</h3><p>Katalogdaki ürün grupları ve marka seçkileri.</p><NuxtLink :to="link.to" @click="closeMenu">Tümünü görüntüle →</NuxtLink></div>
          <div class="mega-menu__links"><NuxtLink v-for="item in menus[link.kind]" :key="item.to" :to="item.to" @click="closeMenu">{{ item.label }} <span>→</span></NuxtLink></div>
          <NuxtLink class="mega-menu__feature" :to="link.kind === 'fragrance' ? '/parfum' : '/kampanyalar'" @click="closeMenu"><img :src="link.kind === 'fragrance' ? '/images/perfume.jpg' : '/images/skincare-set.jpg'" alt="Katalog ürünlerinden güzellik seçkisi"><strong>Öne çıkan seçki</strong></NuxtLink>
        </div>
      </div>
      <NuxtLink class="mobile-favorite-link" to="/hesabim/favorilerim" @click="closeMenu">♡ Favorilerim ({{ favorites.count }})</NuxtLink>
      <NuxtLink class="mobile-cart-link" to="/sepet" @click="closeMenu">Sepetim ({{ cart.itemCount }})</NuxtLink>
      <div class="mobile-service-group"><strong>Mağazalar ve Servisler</strong><NuxtLink to="/magazalar" @click="closeMenu">Mağazalar →</NuxtLink><NuxtLink to="/servisler" @click="closeMenu">Güzellik servisleri →</NuxtLink></div>
    </nav>
  </header>
  <MiniCartDrawer /><QuickViewModal /><ToastHost />
</template>

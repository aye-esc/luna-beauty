<script setup lang="ts">
useCart()
useFavorites()
const cart = useCartStore()
const ui = useUiStore()
const links = [
  { to: '/makyaj', label: 'Makyaj' },
  { to: '/parfum', label: 'Parfüm' },
  { to: '/arama?q=set', label: 'Özel setler' },
  { to: '/marka/sephora-collection', label: 'Sephora Collection' },
  { to: '/cilt-bakimi', label: 'Cilt bakımı' },
  { to: '/sac-bakimi', label: 'Saç bakımı' },
  { to: '/markalar', label: 'Markalar' },
  { to: '/kampanyalar', label: 'Kampanyalar' }
]
</script>
<template>
  <header class="site-header">
    <div class="promo-strip"><span>GÜZELLİK KEŞİFLERİNE HOŞ GELDİN</span><span>Demo mağaza · Sepet ve ödeme akışı örnek amaçlıdır</span></div>
    <div class="site-header__top">
      <UiLogo />
      <SearchBox />
      <div class="header-actions">
        <UiIconLink to="/giris" icon="♙" label="Giriş yap" />
        <button class="header-cart" type="button" aria-label="Sepeti aç" @click="ui.cartDrawerOpen = true"><span aria-hidden="true">♧</span><span>Sepet ({{ cart.itemCount }})</span></button>
      </div>
      <button class="menu-toggle" type="button" :aria-expanded="ui.mobileMenuOpen" aria-label="Menüyü aç" @click="ui.toggleMobileMenu()">☰</button>
    </div>
    <nav class="main-nav" :class="{ 'main-nav--open': ui.mobileMenuOpen }" aria-label="Ana menü">
      <NuxtLink v-for="link in links" :key="link.to" :class="{ 'nav-sale': link.to === '/kampanyalar' }" :to="link.to" @click="ui.mobileMenuOpen = false">{{ link.label }}</NuxtLink>
      <NuxtLink class="mobile-cart-link" to="/sepet" @click="ui.mobileMenuOpen = false">Sepetim ({{ cart.itemCount }})</NuxtLink>
    </nav>
  </header>
  <MiniCartDrawer />
  <QuickViewModal />
  <ToastHost />
</template>
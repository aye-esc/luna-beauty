<script setup lang="ts">
useCart()
useFavorites()
const cart = useCartStore()
const ui = useUiStore()
const links = [{ to: '/makyaj', label: 'Makyaj' }, { to: '/parfum', label: 'Parfüm' }, { to: '/cilt-bakimi', label: 'Cilt bakımı' }, { to: '/sac-bakimi', label: 'Saç bakımı' }, { to: '/markalar', label: 'Markalar' }, { to: '/kampanyalar', label: 'Kampanyalar' }]
</script>
<template><header class="site-header"><div class="site-header__top"><UiLogo/><SearchBox/><div class="header-actions"><UiIconLink to="/giris" icon="♙" label="Hesabım"/><button class="header-cart" type="button" @click="ui.cartDrawerOpen = true">♡ <span>Sepet ({{ cart.itemCount }})</span></button></div><button class="menu-toggle" type="button" :aria-expanded="ui.mobileMenuOpen" aria-label="Menüyü aç" @click="ui.toggleMobileMenu()">☰</button></div><nav class="main-nav" :class="{ 'main-nav--open': ui.mobileMenuOpen }"><NuxtLink v-for="link in links" :key="link.to" :class="{ 'nav-sale': link.to === '/kampanyalar' }" :to="link.to" @click="ui.mobileMenuOpen = false">{{ link.label }}</NuxtLink></nav></header><MiniCartDrawer/><QuickViewModal/><ToastHost/></template>

<script setup lang="ts">definePageMeta({layout:'checkout',middleware:['cart-not-empty']});usePageSeo('Demo ödeme','Adres, kargo ve demo ödeme adımlarını tamamla.')</script>
<template><Breadcrumbs :items="[{label:'Sepet',to:'/sepet'},{label:'Demo Ã¶deme'}]"/><PageIntro title="Teslimat bilgileri" description="Ã–deme alÄ±nmayan eÄŸitim amaÃ§lÄ± sipariÅŸ akÄ±ÅŸÄ±."/><CheckoutPanel/></template>


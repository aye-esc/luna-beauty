<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const cart = useCartStore()
const overlay = ref<HTMLElement | null>(null)
const product = computed(() => catalog.products.find((item) => item.id === ui.quickViewProductId))

watch(() => ui.quickViewProductId, async (id) => {
  if (!id) return
  await nextTick()
  overlay.value?.focus()
}, { flush: 'post' })

function close(): void {
  ui.quickViewProductId = ''
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="ui.quickViewProductId"
      ref="overlay"
      class="modal-backdrop"
      role="presentation"
      tabindex="-1"
      @click.self="close"
      @keydown.esc.stop.prevent="close"
    >
      <section class="quick-view" role="dialog" aria-modal="true" aria-label="Hızlı ürün önizlemesi">
        <button class="modal-close" type="button" aria-label="Kapat" @click="close">×</button>
        <template v-if="product">
          <img :src="product.image" :alt="product.name">
          <div>
            <UiBadge>{{ product.category }}</UiBadge>
            <span class="product-card__brand">{{ product.brand }}</span>
            <h2>{{ product.name }}</h2>
            <UiRating :rating="product.rating" :count="product.reviewCount" />
            <ProductPrice :product="product" />
            <p>{{ product.description }}</p>
            <UiButton :disabled="product.stock < 1" @click="cart.add(product); ui.toast(`${product.name} sepete eklendi.`, 'success')">
              {{ product.stock > 0 ? 'Sepete ekle' : 'Tükendi' }}
            </UiButton>
            <NuxtLink :to="`/urun/${product.id}`" @click="close">Ürün detayına git →</NuxtLink>
          </div>
        </template>
        <UiLoading v-else />
      </section>
    </div>
  </Teleport>
</template>

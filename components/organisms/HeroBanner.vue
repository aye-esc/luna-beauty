<template>
  <section class="hero-banner" aria-labelledby="home-hero-title">
    <div class="hero-banner__content">
      <span class="eyebrow">LUNA BEAUTY · GÜZELLİK KEŞİFLERİ</span>
      <h1 id="home-hero-title">Güzellik ritüelini <em>keşfet.</em></h1>
      <p>Bakım, makyaj ve koku dünyasından sana uygun yeni favorileri bul.</p>
      <div class="hero-actions">
        <NuxtLink class="button button--solid" to="/kampanyalar">Özel fiyatları gör</NuxtLink>
        <NuxtLink class="hero-secondary-link" to="/markalar">Markaları keşfet <span aria-hidden="true">→</span></NuxtLink>
      </div>
    </div>
    <NuxtLink class="hero-banner__art" to="/cilt-bakimi" aria-label="Cilt bakım ürünlerini keşfet">
      <img src="/images/skincare-set.jpg" alt="Yerel olarak saklanan cilt bakım ürünleri" fetchpriority="high">
      <div class="hero-image-caption"><span>SKINCARE EDIT</span><strong>Bakım rutinine yeni bir adım</strong></div>
    </NuxtLink>
  </section>
</template>

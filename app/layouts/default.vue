<template>
  <!-- Étincelles jaunes à chaque clic (Vue Bits ClickSpark, allégé en prefers-reduced-motion) -->
  <VuebitsClickSpark
    :spark-color="['#f8b923', '#fccb4d', '#ffffff']"
    :spark-size="12"
    :spark-radius="26"
    :spark-count="9"
    :duration="450"
    :glow="0.6"
  >
    <div class="flex min-h-dvh flex-col">
      <a href="#contenu" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink-900">
        Aller au contenu
      </a>
      <SiteHeader />
      <main id="contenu" class="flex-1">
        <slot />
      </main>
      <SiteFooter />
      <MobileCallBar />
      <CookieConsent />
    </div>
  </VuebitsClickSpark>
</template>

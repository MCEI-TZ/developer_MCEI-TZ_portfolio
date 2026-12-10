<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="min-h-dvh bg-default text-default">
    <SiteSplash />

    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-elevated focus:px-4 focus:py-2 focus:text-highlighted focus:ring-2 focus:ring-primary focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
    >
      {{ t('site.skipToContent') }}
    </a>

    <LayoutSiteHeader />

    <main id="main-content">
      <slot />
    </main>

    <LayoutSiteFooter />

    <SiteBackToTopButton />
    <SiteScrollProgress />
  </div>
</template>

<template>
  <div class="min-h-dvh bg-default text-default">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-elevated focus:px-4 focus:py-2 focus:text-highlighted focus:ring-2 focus:ring-primary"
    >
      {{ $t('site.skipToContent') }}
    </a>

    <header class="border-b border-default">
      <UContainer class="flex h-16 items-center justify-between gap-4">
        <NuxtLink
          to="/"
          class="font-mono text-sm font-medium tracking-tight text-highlighted"
          :aria-label="$t('site.home')"
        >
          MCEI<span class="text-primary">·</span>TZ
        </NuxtLink>

        <div class="flex items-center gap-1">
          <UColorModeButton />
        </div>
      </UContainer>
    </header>

    <main id="main-content">
      <slot />
    </main>

    <footer class="border-t border-default">
      <UContainer class="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} MCEI-TZ</p>
        <p class="font-mono text-xs uppercase tracking-widest text-dimmed">
          Phase 0 · Foundation
        </p>
      </UContainer>
    </footer>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()
const drawerOpen = ref(false)

const desktopItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.home'), icon: 'i-lucide-house', to: localePath('index') },
  { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('about') },
  { label: t('nav.projects'), icon: 'i-lucide-folder-open', to: localePath('projects') },
  { label: t('nav.skills'), icon: 'i-lucide-layers', to: localePath('skills') },
  { label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath('contact') },
])

const drawerItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.home'), icon: 'i-lucide-house', to: localePath('index') },
  { label: t('nav.projects'), icon: 'i-lucide-folder-open', to: localePath('projects') },
  { label: t('nav.experience'), icon: 'i-lucide-briefcase', to: localePath('experience') },
  { label: t('nav.skills'), icon: 'i-lucide-layers', to: localePath('skills') },
  { label: t('nav.education'), icon: 'i-lucide-graduation-cap', to: localePath('education') },
  { label: t('nav.achievements'), icon: 'i-lucide-award', to: localePath('achievements') },
  { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('about') },
  { label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath('contact') },
])
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-default bg-default/80 backdrop-blur">
    <UContainer class="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4">
      <div class="flex items-center">
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          :aria-label="t('site.menu')"
          @click="drawerOpen = true"
        />
      </div>

      <div class="flex justify-center">
        <NuxtLink
          :to="localePath('index')"
          class="flex items-center gap-2 font-pixel text-base tracking-wide text-highlighted"
          :aria-label="t('site.home')"
        >
          <img
            src="/favicon_io/favicon-32x32.png"
            alt=""
            width="24"
            height="24"
            class="size-6 [image-rendering:pixelated]"
            aria-hidden="true"
          >
          <span>MCEI<span class="text-primary">·</span>TZ</span>
        </NuxtLink>
      </div>

      <div class="flex items-center gap-1">
        <SiteCvDownloadButton icon-only />
        <LayoutLocaleSwitcher />
        <UColorModeButton />
      </div>
    </UContainer>

    <nav
      class="hidden border-t border-default lg:block"
      aria-label="Primary"
    >
      <UContainer class="flex h-12 items-center justify-center gap-4 xl:gap-6">
        <NuxtLink
          v-for="item in desktopItems"
          :key="item.label"
          :to="item.to"
          class="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted transition-colors hover:text-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          <UIcon
            :name="item.icon!"
            class="size-4"
            aria-hidden="true"
          />
          {{ item.label }}
        </NuxtLink>
      </UContainer>
    </nav>

    <USlideover
      v-model:open="drawerOpen"
      side="left"
    >
      <template #title>
        <span class="font-pixel text-2xl text-primary">&gt; menu</span>
      </template>

      <template #body>
        <UNavigationMenu
          :items="drawerItems"
          orientation="vertical"
          class="-mx-2.5"
          @click="drawerOpen = false"
        />
      </template>
    </USlideover>
  </header>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()
const drawerOpen = ref(false)

const desktopItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.projects'), to: localePath('projects') },
  { label: t('nav.experience'), to: localePath('experience') },
  { label: t('nav.skills'), to: localePath('skills') },
  { label: t('nav.contact'), to: localePath('contact') },
])

const drawerItems = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.projects'), icon: 'i-lucide-folder-open', to: localePath('projects') },
  { label: t('nav.experience'), icon: 'i-lucide-briefcase', to: localePath('experience') },
  { label: t('nav.skills'), icon: 'i-lucide-layers', to: localePath('skills') },
  { label: t('nav.education'), icon: 'i-lucide-graduation-cap', to: localePath('education') },
  { label: t('nav.achievements'), icon: 'i-lucide-award', to: localePath('achievements') },
  { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('about') },
  { label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath('contact') },
  { label: t('nav.cv'), icon: 'i-lucide-file-text', to: localePath('cv') },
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
          class="font-display text-sm font-medium tracking-[0.08em] text-highlighted"
          :aria-label="t('site.home')"
        >
          MCEI<span class="text-primary">·</span>TZ
        </NuxtLink>
      </div>

      <div class="flex items-center gap-1">
        <LayoutLocaleSwitcher />
        <UColorModeButton />
      </div>
    </UContainer>

    <nav
      class="hidden border-t border-default lg:block"
      aria-label="Primary"
    >
      <UContainer class="flex h-12 items-center justify-center gap-6">
        <NuxtLink
          v-for="item in desktopItems"
          :key="item.label"
          :to="item.to"
          class="rounded-md px-2 py-1 text-sm text-muted transition-colors hover:bg-elevated/50 hover:text-highlighted focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          {{ item.label }}
        </NuxtLink>
      </UContainer>
    </nav>

    <USlideover
      v-model:open="drawerOpen"
      side="left"
      :title="t('site.menu')"
    >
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

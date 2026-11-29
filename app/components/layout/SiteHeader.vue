<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()

const items = computed<NavigationMenuItem[]>(() => [
  { label: t('nav.projects'), to: localePath('projects') },
  { label: t('nav.experience'), to: localePath('experience') },
  { label: t('nav.skills'), to: localePath('skills') },
  { label: t('nav.education'), to: localePath('education') },
  { label: t('nav.achievements'), to: localePath('achievements') },
  { label: t('nav.about'), to: localePath('about') },
  { label: t('nav.contact'), to: localePath('contact') },
  { label: t('nav.cv'), to: localePath('cv') },
])
</script>

<template>
  <UHeader :title="t('site.home')">
    <template #title>
      <NuxtLink
        :to="localePath('index')"
        class="font-mono text-sm font-medium tracking-tight text-highlighted"
        :aria-label="t('site.home')"
      >
        MCEI<span class="text-primary">·</span>TZ
      </NuxtLink>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <LocaleSwitcher />
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

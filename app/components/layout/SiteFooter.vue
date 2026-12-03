<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const navLinks = computed(() => [
  { label: t('nav.projects'), icon: 'i-lucide-folder-open', to: localePath('projects') },
  { label: t('nav.experience'), icon: 'i-lucide-briefcase', to: localePath('experience') },
  { label: t('nav.skills'), icon: 'i-lucide-layers', to: localePath('skills') },
  { label: t('nav.education'), icon: 'i-lucide-graduation-cap', to: localePath('education') },
  { label: t('nav.achievements'), icon: 'i-lucide-award', to: localePath('achievements') },
  { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('about') },
])
</script>

<template>
  <UFooter>
    <template #top>
      <UContainer class="grid gap-10 py-10 lg:grid-cols-12">
        <!-- Identidad -->
        <div class="lg:col-span-5">
          <div class="flex items-center gap-2">
            <img
              src="/favicon_io/favicon-32x32.png"
              alt=""
              width="24"
              height="24"
              class="size-6 [image-rendering:pixelated]"
              aria-hidden="true"
            >
            <p class="font-pixel text-lg text-highlighted">
              MCEI<span class="text-primary">·</span>TZ
            </p>
          </div>

          <p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {{ t('footer.tagline') }}
          </p>

          <div class="mt-6 flex items-center gap-2 text-sm text-dimmed">
            <span class="relative inline-flex size-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{{ t('footer.availability') }}</span>
          </div>

          <p class="mt-2 flex items-center gap-2 text-sm text-dimmed">
            <UIcon name="i-lucide-map-pin" class="size-4" aria-hidden="true" />
            {{ t('footer.location') }}
          </p>
        </div>

        <!-- Navegación -->
        <nav class="lg:col-span-3" :aria-label="t('footer.navTitle')">
          <h3 class="font-pixel text-lg text-default">
            {{ t('footer.navTitle') }}
          </h3>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="flex items-center gap-2 text-muted transition-colors hover:text-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <UIcon :name="link.icon" class="size-4" aria-hidden="true" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Conexiones -->
        <div class="lg:col-span-4">
          <h3 class="font-pixel text-lg text-default">
            {{ t('footer.socialTitle') }}
          </h3>
          <ul class="mt-4 space-y-2 text-sm">
            <li>
              <NuxtLink
                to="https://github.com/MCEI-TZ"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 text-muted transition-colors hover:text-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <UIcon name="i-simple-icons-github" class="size-4" aria-hidden="true" />
                GitHub
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('contact')"
                class="flex items-center gap-2 text-muted transition-colors hover:text-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <UIcon name="i-lucide-mail" class="size-4" aria-hidden="true" />
                {{ t('footer.contactTitle') }}
              </NuxtLink>
            </li>
            <li>
              <div class="flex items-center gap-0">
                <SiteCvDownloadButton />
              </div>
            </li>
          </ul>
        </div>
      </UContainer>
    </template>

    <template #left>
      <p class="text-sm text-muted">
        © {{ year }} MCEI-TZ · {{ t('site.footerNote') }}
      </p>
    </template>
  </UFooter>
</template>

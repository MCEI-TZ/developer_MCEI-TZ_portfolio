<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const navLinks = computed(() => [
  { label: t('nav.projects'), to: localePath('projects') },
  { label: t('nav.experience'), to: localePath('experience') },
  { label: t('nav.skills'), to: localePath('skills') },
  { label: t('nav.education'), to: localePath('education') },
  { label: t('nav.achievements'), to: localePath('achievements') },
  { label: t('nav.about'), to: localePath('about') },
])

const backToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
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
            <p class="font-pixel text-base text-highlighted">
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

          <p class="mt-2 text-sm text-dimmed">
            {{ t('footer.location') }}
          </p>
        </div>

        <!-- Navegación -->
        <nav class="lg:col-span-2" :aria-label="t('footer.navTitle')">
          <h3 class="font-pixel text-sm text-dimmed">
            {{ t('footer.navTitle') }}
          </h3>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-muted transition-colors hover:text-secondary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Conexiones -->
        <div class="lg:col-span-2">
          <h3 class="font-pixel text-sm text-dimmed">
            {{ t('footer.socialTitle') }}
          </h3>
          <ul class="mt-4 space-y-2 text-sm">
            <li>
              <NuxtLink
                to="https://github.com/MCEI-TZ"
                target="_blank"
                rel="noopener noreferrer"
                class="text-muted transition-colors hover:text-secondary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                GitHub
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('contact')"
                class="text-muted transition-colors hover:text-secondary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                {{ t('footer.contactTitle') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('cv')"
                class="text-muted transition-colors hover:text-secondary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                {{ t('nav.cv') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Volver arriba -->
        <div class="lg:col-span-3 lg:justify-self-end">
          <UButton
            icon="i-lucide-arrow-up"
            color="neutral"
            variant="outline"
            :label="t('footer.backTop')"
            :aria-label="t('footer.backTop')"
            @click="backToTop"
          />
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

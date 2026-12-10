<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: t('home.hero.eyebrow'),
  description: t('home.hero.description'),
})

/* Typewriter del título: escribe el texto al montar y respeta
   prefers-reduced-motion mostrando el título completo. */
const heroTitle = computed(() => t('home.hero.title'))
const typedTitle = ref('')
const typing = ref(true)

let typeTimer: ReturnType<typeof setInterval> | null = null

const finishTyping = () => {
  if (typeTimer) {
    clearInterval(typeTimer)
    typeTimer = null
  }
  typedTitle.value = heroTitle.value
  typing.value = false
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishTyping()
    return
  }

  let index = 0
  typeTimer = setInterval(() => {
    index += 1
    typedTitle.value = heroTitle.value.slice(0, index)
    if (index >= heroTitle.value.length) {
      finishTyping()
    }
  }, 45)
})

onBeforeUnmount(() => {
  if (typeTimer) {
    clearInterval(typeTimer)
  }
})

watch(heroTitle, (value) => {
  if (!typeTimer) {
    typedTitle.value = value
  }
})

/* 2.7 — Aparición suave de secciones al entrar en el viewport.
   Solo se activa si el usuario permite movimiento. */
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }
  if (typeof IntersectionObserver === 'undefined') {
    return
  }

  const sections = [...document.querySelectorAll<HTMLElement>('main section')]
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible')
        observer.unobserve(entry.target)
      }
    }
  }, { threshold: 0.08 })

  for (const section of sections) {
    if (section.getBoundingClientRect().top > window.innerHeight) {
      section.classList.add('section-hidden')
      observer.observe(section)
    }
  }
})
</script>

<template>
  <div>
    <!-- Hero: terminal window -->
    <section class="border-b border-default">
      <UContainer class="py-20 sm:py-28">
        <div
          class="relative overflow-hidden rounded-xl border border-accented bg-elevated shadow-[0_0_48px_rgba(80,216,144,0.18)]"
        >
          <!-- Scanlines sutiles, solo en el hero -->
          <div
            class="pointer-events-none absolute inset-0 z-10 opacity-[0.35] [background:repeating-linear-gradient(to_bottom,transparent_0px,transparent_2px,rgba(255,255,255,0.025)_2px,rgba(255,255,255,0.025)_4px)]"
            aria-hidden="true"
          />

          <!-- Barra de título estilo Warp -->
          <div class="flex items-center gap-2 border-b border-default px-4 py-3">
            <span class="size-3 rounded-full bg-error/70" aria-hidden="true" />
            <span class="size-3 rounded-full bg-warning/70" aria-hidden="true" />
            <span class="size-3 rounded-full bg-primary/70" aria-hidden="true" />
            <span class="ml-2 font-pixel text-sm text-dimmed">mcei-tz</span>
          </div>

          <div class="relative flex flex-col-reverse gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:px-12 lg:py-14">
            <!-- Contenido del terminal -->
            <div class="min-w-0 flex-1">
              <p class="font-pixel text-lg text-secondary">
                <span class="text-muted">$</span> whoami
              </p>

              <h1
                class="mt-4 text-balance font-display text-4xl leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl"
              >
                <span class="sr-only">{{ t('home.hero.title') }}</span>
                <span aria-hidden="true">{{ typedTitle }}<span
                  v-if="typing"
                  class="ml-1 inline-block cursor-blink font-pixel text-secondary"
                >_</span></span>
              </h1>

              <p class="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                {{ t('home.hero.description') }}
              </p>

              <div class="mt-8 space-y-1.5 font-pixel text-sm text-dimmed">
                <p># now: {{ t('home.hero.statusNowValue') }}</p>
                <p># focus: {{ t('home.hero.statusFocusValue') }}</p>
                <p>
                  # availability: {{ t('home.hero.statusAvailabilityValue') }}<span
                    v-if="!typing"
                    class="ml-2 inline-block cursor-blink text-secondary"
                  >_</span>
                </p>
              </div>

              <div class="mt-10 flex flex-wrap gap-3">
                <UButton
                  :to="localePath('projects')"
                  :label="t('home.hero.ctaProjects')"
                  icon="i-lucide-folder-open"
                  size="lg"
                />
                <UButton
                  :to="localePath('contact')"
                  :label="t('home.hero.ctaContact')"
                  icon="i-lucide-mail"
                  color="neutral"
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>

            <!-- Avatar enmarcado dentro de la ventana, adaptado al tema.
                 Más pequeño en móvil para dar protagonismo al texto. -->
            <div class="flex shrink-0 justify-center lg:justify-end">
              <div class="rounded-lg border border-accented bg-muted/40 p-3">
                <img
                  src="/images/Dark_Theme_Pixel_Avatar.webp"
                  :alt="t('home.hero.avatarAlt')"
                  class="hidden w-28 sm:w-48 lg:w-56 dark:block drop-shadow-[0_0_24px_rgba(80,216,144,0.4)] [image-rendering:pixelated] [mask-image:linear-gradient(to_bottom,black_78%,transparent_98%)]"
                  width="512"
                  height="512"
                  loading="eager"
                >
                <img
                  src="/images/Light_Theme_Pixel_Avatar.webp"
                  :alt="t('home.hero.avatarAlt')"
                  class="w-28 sm:w-48 lg:w-56 dark:hidden [image-rendering:pixelated] [mask-image:linear-gradient(to_bottom,black_78%,transparent_98%)]"
                  width="512"
                  height="512"
                  loading="eager"
                >
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Projects -->
    <section id="projects" class="scroll-mt-28 border-b border-default">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.projects.title')"
          :description="t('home.sections.projects.description')"
        />

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          <article
            class="group rounded-lg border border-default bg-elevated/50 p-6 transition-all duration-base ease-standard hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 active:-translate-y-0.5 active:border-primary/60 sm:p-8"
          >
            <div class="flex items-baseline justify-between gap-4">
              <h3 class="font-display text-lg text-highlighted transition-colors group-hover:text-primary">
                API gateway
              </h3>
              <span class="font-pixel text-sm text-dimmed">
                Backend
              </span>
            </div>

            <p class="mt-3 text-sm leading-relaxed text-muted">
              Designed a gateway that routes, authenticates, and meters internal traffic.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              <UBadge
                icon="i-simple-icons-nodedotjs"
                label="Node.js"
                color="neutral"
                variant="subtle"
              />
              <UBadge
                icon="i-simple-icons-postgresql"
                label="PostgreSQL"
                color="neutral"
                variant="subtle"
              />
              <UBadge
                icon="i-simple-icons-redis"
                label="Redis"
                color="neutral"
                variant="subtle"
              />
            </div>

            <UButton
              :to="localePath('projects')"
              label="Read case study"
              variant="link"
              class="mt-6"
            />
          </article>

          <article
            class="group rounded-lg border border-default bg-elevated/50 p-6 transition-all duration-base ease-standard hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 active:-translate-y-0.5 active:border-primary/60 sm:p-8"
          >
            <div class="flex items-baseline justify-between gap-4">
              <h3 class="font-display text-lg text-highlighted transition-colors group-hover:text-primary">
                Data pipeline
              </h3>
              <span class="font-pixel text-sm text-dimmed">
                Data
              </span>
            </div>

            <p class="mt-3 text-sm leading-relaxed text-muted">
              Built a pipeline that ingests, validates, and publishes operational metrics.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              <UBadge
                icon="i-simple-icons-python"
                label="Python"
                color="neutral"
                variant="subtle"
              />
              <UBadge
                icon="i-simple-icons-apachekafka"
                label="Kafka"
                color="neutral"
                variant="subtle"
              />
              <UBadge
                icon="i-simple-icons-timescale"
                label="TimescaleDB"
                color="neutral"
                variant="subtle"
              />
            </div>

            <UButton
              :to="localePath('projects')"
              label="Read case study"
              variant="link"
              class="mt-6"
            />
          </article>
        </div>
      </UContainer>
    </section>

    <!-- Experience -->
    <section id="experience" class="scroll-mt-28 border-b border-default">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.experience.title')"
          :description="t('home.sections.experience.description')"
        />

        <ol class="mt-12 space-y-10">
          <li class="grid gap-3 border-l-2 border-accented pl-6 transition-colors hover:border-primary md:grid-cols-[11rem_1fr] md:gap-10">
            <p class="font-pixel text-base text-secondary md:pt-1">
              2025 — Present
            </p>

            <div>
              <h3 class="font-display text-lg text-highlighted transition-colors hover:text-primary">
                Backend Engineer
              </h3>
              <p class="mt-1 text-sm text-muted">Example Company</p>

              <ul class="mt-4 space-y-2 text-sm text-muted">
                <li>Designed service contracts and data models.</li>
                <li>Reduced p95 latency by 30%.</li>
                <li>Introduced structured logging and tracing.</li>
              </ul>
            </div>
          </li>

          <li class="grid gap-3 border-l-2 border-accented pl-6 transition-colors hover:border-primary md:grid-cols-[11rem_1fr] md:gap-10">
            <p class="font-pixel text-base text-secondary md:pt-1">
              2024 — 2025
            </p>

            <div>
              <h3 class="font-display text-lg text-highlighted transition-colors hover:text-primary">
                Backend Intern
              </h3>
              <p class="mt-1 text-sm text-muted">Example Startup</p>

              <ul class="mt-4 space-y-2 text-sm text-muted">
                <li>Built internal endpoints for reporting.</li>
                <li>Wrote integration tests for billing flows.</li>
              </ul>
            </div>
          </li>
        </ol>
      </UContainer>
    </section>

    <!-- Skills -->
    <section id="skills" class="scroll-mt-28 border-b border-default">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.skills.title')"
          :description="t('home.sections.skills.description')"
        />

        <div class="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 class="flex items-center gap-2 font-pixel text-base text-primary">
              <UIcon name="i-lucide-code-xml" class="size-4" aria-hidden="true" />
              Languages
            </h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-typescript" label="TypeScript" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-python" label="Python" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-go" label="Go" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="flex items-center gap-2 font-pixel text-base text-primary">
              <UIcon name="i-lucide-database" class="size-4" aria-hidden="true" />
              Data
            </h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-postgresql" label="PostgreSQL" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-redis" label="Redis" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-apachekafka" label="Kafka" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="flex items-center gap-2 font-pixel text-base text-primary">
              <UIcon name="i-lucide-server" class="size-4" aria-hidden="true" />
              Infrastructure
            </h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-docker" label="Docker" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-githubactions" label="GitHub Actions" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-vercel" label="Vercel" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="flex items-center gap-2 font-pixel text-base text-primary">
              <UIcon name="i-lucide-flask-conical" class="size-4" aria-hidden="true" />
              Practices
            </h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-lucide-activity" label="Observability" color="neutral" variant="subtle" />
              <UBadge icon="i-lucide-flask-conical" label="Testing" color="neutral" variant="subtle" />
              <UBadge icon="i-lucide-git-branch" label="CI/CD" color="neutral" variant="subtle" />
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Education -->
    <section id="education" class="scroll-mt-28 border-b border-default">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.education.title')"
          :description="t('home.sections.education.description')"
        />

        <ul class="mt-10 divide-y divide-default">
          <li class="py-6 first:pt-0 last:pb-0">
            <p class="font-pixel text-sm text-dimmed">2020 — 2024</p>
            <h3 class="mt-2 font-display text-lg text-highlighted">
              Bachelor of Science in Computer Science
            </h3>
            <p class="mt-1 text-sm text-muted">Example University</p>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- Achievements -->
    <section id="achievements" class="scroll-mt-28 border-b border-default">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.achievements.title')"
          :description="t('home.sections.achievements.description')"
        />

        <!-- MUESTRA (S6): formato log/terminal -->
        <ol class="mt-12 space-y-6">
          <li class="flex gap-6 border-l-2 border-accented pl-6 transition-colors hover:border-primary">
            <span class="font-pixel text-base text-secondary">2025</span>
            <div class="min-w-0">
              <h3 class="font-display text-lg text-highlighted">
                Internal reliability award
              </h3>
              <p class="mt-1 text-sm text-muted">Example Company</p>
            </div>
          </li>

          <li class="flex gap-6 border-l-2 border-accented pl-6 transition-colors hover:border-primary">
            <span class="font-pixel text-base text-secondary">2024</span>
            <div class="min-w-0">
              <h3 class="font-display text-lg text-highlighted">
                Talk: Practical backend observability
              </h3>
              <p class="mt-1 text-sm text-muted">Example Meetup</p>
            </div>
          </li>
        </ol>
      </UContainer>
    </section>
  </div>
</template>

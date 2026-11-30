<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: t('home.hero.eyebrow'),
  description: t('home.hero.description'),
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="border-b border-default">
      <UContainer class="grid gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-8">
          <p class="font-pixel text-sm text-primary">
            {{ t('home.hero.eyebrow') }}
          </p>

          <h1
            class="mt-6 text-balance font-display text-4xl leading-[1.1] tracking-tight text-highlighted sm:text-5xl lg:text-6xl"
          >
            {{ t('home.hero.title') }}
          </h1>

          <p class="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted">
            {{ t('home.hero.description') }}
          </p>

          <div class="mt-10 flex flex-wrap gap-3">
            <UButton
              :to="localePath('projects')"
              :label="t('home.hero.ctaProjects')"
              size="lg"
            />
            <UButton
              :to="localePath('contact')"
              :label="t('home.hero.ctaContact')"
              color="neutral"
              variant="outline"
              size="lg"
            />
          </div>
        </div>

        <div class="lg:col-span-4 lg:border-l lg:border-default lg:pl-10">
          <img
            :src="`/images/Neon_Matrix_Pixel_Portrait-removebg-preview.png`"
            :alt="t('home.hero.avatarAlt')"
            class="w-40 sm:w-48 lg:w-56 drop-shadow-[0_0_24px_rgba(80,216,144,0.35)] [image-rendering:pixelated]"
            width="512"
            height="512"
            loading="eager"
          >

          <dl class="mt-8 space-y-6 text-sm">
            <div>
              <dt class="font-pixel text-xs text-dimmed">
                {{ t('home.hero.statusNow') }}
              </dt>
              <dd class="mt-2 text-default">
                {{ t('home.hero.statusNowValue') }}
              </dd>
            </div>

            <div>
              <dt class="font-pixel text-xs text-dimmed">
                {{ t('home.hero.statusFocus') }}
              </dt>
              <dd class="mt-2 text-default">
                {{ t('home.hero.statusFocusValue') }}
              </dd>
            </div>

            <div>
              <dt class="font-pixel text-xs text-dimmed">
                {{ t('home.hero.statusAvailability') }}
              </dt>
              <dd class="mt-2 text-default">
                {{ t('home.hero.statusAvailabilityValue') }}
              </dd>
            </div>
          </dl>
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
            class="group rounded-lg border border-default bg-elevated/50 p-6 transition-colors hover:border-primary/60 sm:p-8"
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
            class="group rounded-lg border border-default bg-elevated/50 p-6 transition-colors hover:border-primary/60 sm:p-8"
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

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          <article class="group rounded-lg border border-default bg-elevated/50 p-6 transition-colors hover:border-primary/60 sm:p-8">
            <p class="font-pixel text-sm text-dimmed">2025 — Present</p>
            <h3 class="mt-3 font-display text-lg text-highlighted transition-colors group-hover:text-primary">
              Backend Engineer
            </h3>
            <p class="mt-1 text-sm text-muted">Example Company</p>

            <ul class="mt-4 space-y-2 text-sm text-muted">
              <li>Designed service contracts and data models.</li>
              <li>Reduced p95 latency by 30%.</li>
              <li>Introduced structured logging and tracing.</li>
            </ul>
          </article>

          <article class="group rounded-lg border border-default bg-elevated/50 p-6 transition-colors hover:border-primary/60 sm:p-8">
            <p class="font-pixel text-sm text-dimmed">2024 — 2025</p>
            <h3 class="mt-3 font-display text-lg text-highlighted transition-colors group-hover:text-primary">
              Backend Intern
            </h3>
            <p class="mt-1 text-sm text-muted">Example Startup</p>

            <ul class="mt-4 space-y-2 text-sm text-muted">
              <li>Built internal endpoints for reporting.</li>
              <li>Wrote integration tests for billing flows.</li>
            </ul>
          </article>
        </div>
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
            <h3 class="font-pixel text-xs text-dimmed">Languages</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-typescript" label="TypeScript" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-python" label="Python" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-go" label="Go" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="font-pixel text-xs text-dimmed">Data</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-postgresql" label="PostgreSQL" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-redis" label="Redis" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-apachekafka" label="Kafka" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="font-pixel text-xs text-dimmed">Infrastructure</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <UBadge icon="i-simple-icons-docker" label="Docker" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-githubactions" label="GitHub Actions" color="neutral" variant="subtle" />
              <UBadge icon="i-simple-icons-vercel" label="Vercel" color="neutral" variant="subtle" />
            </div>
          </div>

          <div>
            <h3 class="font-pixel text-xs text-dimmed">Practices</h3>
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

        <ul class="mt-10 divide-y divide-default">
          <li class="py-6 first:pt-0 last:pb-0">
            <p class="font-pixel text-sm text-dimmed">2025</p>
            <h3 class="mt-2 font-display text-lg text-highlighted">
              Internal reliability award
            </h3>
            <p class="mt-1 text-sm text-muted">Example Company</p>
          </li>

          <li class="py-6 first:pt-0 last:pb-0">
            <p class="font-pixel text-sm text-dimmed">2024</p>
            <h3 class="mt-2 font-display text-lg text-highlighted">
              Talk: Practical backend observability
            </h3>
            <p class="mt-1 text-sm text-muted">Example Meetup</p>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- Contact -->
    <section id="contact" class="scroll-mt-28">
      <UContainer class="py-20">
        <SiteSectionHeading
          :title="t('home.sections.contact.title')"
          :description="t('home.sections.contact.description')"
        />

        <div class="mt-10 flex flex-wrap gap-3">
          <UButton
            :to="localePath('contact')"
            :label="t('home.hero.ctaContact')"
            size="lg"
          />
          <UButton
            to="https://github.com/MCEI-TZ"
            target="_blank"
            rel="noopener noreferrer"
            label="GitHub"
            color="neutral"
            variant="outline"
            size="lg"
          />
        </div>
      </UContainer>
    </section>
  </div>
</template>

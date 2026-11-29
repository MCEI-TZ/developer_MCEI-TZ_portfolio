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
          <p class="font-mono text-sm text-primary">
            {{ t('home.hero.eyebrow') }}
          </p>

          <h1
            class="mt-6 text-balance font-display text-5xl leading-[0.95] tracking-tight text-highlighted sm:text-6xl lg:text-7xl"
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
            />
            <UButton
              :to="localePath('contact')"
              :label="t('home.hero.ctaContact')"
              color="neutral"
              variant="outline"
            />
          </div>
        </div>

        <div class="lg:col-span-4 lg:border-l lg:border-default lg:pl-10">
          <dl class="space-y-6 text-sm">
            <div>
              <dt class="font-mono text-sm text-dimmed">
                {{ t('home.hero.statusNow') }}
              </dt>
              <dd class="mt-1 text-default">
                {{ t('home.hero.statusNowValue') }}
              </dd>
            </div>

            <div>
              <dt class="font-mono text-sm text-dimmed">
                {{ t('home.hero.statusFocus') }}
              </dt>
              <dd class="mt-1 text-default">
                {{ t('home.hero.statusFocusValue') }}
              </dd>
            </div>

            <div>
              <dt class="font-mono text-sm text-dimmed">
                {{ t('home.hero.statusAvailability') }}
              </dt>
              <dd class="mt-1 text-default">
                {{ t('home.hero.statusAvailabilityValue') }}
              </dd>
            </div>
          </dl>
        </div>
      </UContainer>
    </section>

    <!-- Projects -->
    <section id="projects" class="border-b border-default">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.projects.title')"
          :description="t('home.sections.projects.description')"
        />

        <ul class="mt-10 divide-y divide-default">
          <li class="grid gap-6 py-8 md:grid-cols-12">
            <div class="md:col-span-5">
              <h3 class="text-lg font-semibold text-highlighted">
                API gateway
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">
                Designed a gateway that routes, authenticates, and meters internal traffic.
              </p>
            </div>

            <div class="md:col-span-4">
              <div class="flex flex-wrap gap-2">
                <UBadge label="Node.js" color="neutral" variant="subtle" />
                <UBadge label="PostgreSQL" color="neutral" variant="subtle" />
                <UBadge label="Redis" color="neutral" variant="subtle" />
              </div>
            </div>

            <div class="md:col-span-3 md:text-right">
              <UButton
                :to="localePath('projects')"
                label="Read case study"
                variant="link"
              />
            </div>
          </li>

          <li class="grid gap-6 py-8 md:grid-cols-12">
            <div class="md:col-span-5">
              <h3 class="text-lg font-semibold text-highlighted">
                Data pipeline
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">
                Built a pipeline that ingests, validates, and publishes operational metrics.
              </p>
            </div>

            <div class="md:col-span-4">
              <div class="flex flex-wrap gap-2">
                <UBadge label="Python" color="neutral" variant="subtle" />
                <UBadge label="Kafka" color="neutral" variant="subtle" />
                <UBadge label="TimescaleDB" color="neutral" variant="subtle" />
              </div>
            </div>

            <div class="md:col-span-3 md:text-right">
              <UButton
                :to="localePath('projects')"
                label="Read case study"
                variant="link"
              />
            </div>
          </li>

          <li class="grid gap-6 py-8 md:grid-cols-12">
            <div class="md:col-span-5">
              <h3 class="text-lg font-semibold text-highlighted">
                Job scheduler
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">
                Implemented a scheduler with retries, backoff, and dead-letter handling.
              </p>
            </div>

            <div class="md:col-span-4">
              <div class="flex flex-wrap gap-2">
                <UBadge label="Go" color="neutral" variant="subtle" />
                <UBadge label="PostgreSQL" color="neutral" variant="subtle" />
                <UBadge label="Docker" color="neutral" variant="subtle" />
              </div>
            </div>

            <div class="md:col-span-3 md:text-right">
              <UButton
                :to="localePath('projects')"
                label="Read case study"
                variant="link"
              />
            </div>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- Experience -->
    <section id="experience" class="border-b border-default">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.experience.title')"
          :description="t('home.sections.experience.description')"
        />

        <ol class="mt-10 space-y-10 border-l border-default pl-6">
          <li class="relative">
            <span
              class="absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-primary"
            />

            <p class="font-mono text-sm text-dimmed">2025 — Present</p>
            <h3 class="mt-2 text-lg font-semibold text-highlighted">
              Backend Engineer · Example Company
            </h3>

            <ul class="mt-3 space-y-2 text-sm text-muted">
              <li>Designed service contracts and data models for a logistics platform.</li>
              <li>Reduced p95 latency by 30% through query and cache redesign.</li>
              <li>Introduced structured logging and tracing across three services.</li>
            </ul>
          </li>

          <li class="relative">
            <span
              class="absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-primary"
            />

            <p class="font-mono text-sm text-dimmed">2024 — 2025</p>
            <h3 class="mt-2 text-lg font-semibold text-highlighted">
              Backend Intern · Example Startup
            </h3>

            <ul class="mt-3 space-y-2 text-sm text-muted">
              <li>Built internal endpoints for reporting and reconciliation.</li>
              <li>Wrote integration tests for billing and inventory flows.</li>
            </ul>
          </li>
        </ol>
      </UContainer>
    </section>

    <!-- Skills -->
    <section id="skills" class="border-b border-default">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.skills.title')"
          :description="t('home.sections.skills.description')"
        />

        <div class="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 class="font-mono text-sm text-dimmed">Languages</h3>
            <ul class="mt-3 space-y-2 text-sm text-default">
              <li>TypeScript</li>
              <li>Python</li>
              <li>Go</li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-sm text-dimmed">Data</h3>
            <ul class="mt-3 space-y-2 text-sm text-default">
              <li>PostgreSQL</li>
              <li>Redis</li>
              <li>Kafka</li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-sm text-dimmed">Infrastructure</h3>
            <ul class="mt-3 space-y-2 text-sm text-default">
              <li>Docker</li>
              <li>GitHub Actions</li>
              <li>Vercel</li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-sm text-dimmed">Practices</h3>
            <ul class="mt-3 space-y-2 text-sm text-default">
              <li>Observability</li>
              <li>Testing</li>
              <li>CI/CD</li>
            </ul>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Education -->
    <section id="education" class="border-b border-default">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.education.title')"
          :description="t('home.sections.education.description')"
        />

        <ul class="mt-10 space-y-6">
          <li>
            <p class="font-mono text-sm text-dimmed">2020 — 2024</p>
            <h3 class="mt-2 text-lg font-semibold text-highlighted">
              Bachelor of Science in Computer Science · Example University
            </h3>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- Achievements -->
    <section id="achievements" class="border-b border-default">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.achievements.title')"
          :description="t('home.sections.achievements.description')"
        />

        <ul class="mt-10 space-y-6">
          <li>
            <p class="font-mono text-sm text-dimmed">2025</p>
            <h3 class="mt-2 text-lg font-semibold text-highlighted">
              Internal reliability award · Example Company
            </h3>
          </li>

          <li>
            <p class="font-mono text-sm text-dimmed">2024</p>
            <h3 class="mt-2 text-lg font-semibold text-highlighted">
              Talk: Practical backend observability · Example Meetup
            </h3>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- Contact -->
    <section id="contact">
      <UContainer class="py-20">
        <SectionHeading
          :title="t('home.sections.contact.title')"
          :description="t('home.sections.contact.description')"
        />

        <div class="mt-10 flex flex-wrap gap-3">
          <UButton
            :to="localePath('contact')"
            :label="t('home.hero.ctaContact')"
          />
          <UButton
            to="https://github.com/MCEI-TZ"
            target="_blank"
            rel="noopener noreferrer"
            label="GitHub"
            color="neutral"
            variant="outline"
          />
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Backend engineer',
  description: 'Backend engineer portfolio: experience, projects and technical depth.',
})
</script>

<template>
  <UContainer class="py-20 sm:py-28">
    <div class="max-w-3xl">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        Foundation · Phase 0
      </p>

      <h1 class="mt-6 text-balance font-display text-5xl leading-[0.95] tracking-tight text-highlighted sm:text-7xl">
        Backend systems, built with care.
      </h1>

      <p class="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
        This is the project foundation. Content, case studies and the full interface
        arrive in the next phases.
      </p>

      <div class="mt-10 flex flex-wrap gap-3">
        <UButton to="/" label="Home" />
        <UButton
          to="https://github.com/MCEI-TZ"
          target="_blank"
          rel="noopener noreferrer"
          label="GitHub"
          color="neutral"
          variant="outline"
        />
      </div>
    </div>
  </UContainer>
</template>

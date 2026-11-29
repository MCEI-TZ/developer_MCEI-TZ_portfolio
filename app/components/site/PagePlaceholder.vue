<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <UContainer class="py-20 sm:py-28">
    <div class="max-w-2xl">
      <h1 class="text-balance font-display text-4xl tracking-tight text-highlighted sm:text-5xl">
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="mt-6 text-pretty text-lg leading-relaxed text-muted"
      >
        {{ description }}
      </p>
    </div>
  </UContainer>
</template>

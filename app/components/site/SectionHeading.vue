<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div class="max-w-2xl">
    <h2 class="text-balance font-display text-3xl tracking-tight text-highlighted sm:text-4xl">
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="mt-4 text-pretty text-base leading-relaxed text-muted"
    >
      {{ description }}
    </p>
  </div>
</template>

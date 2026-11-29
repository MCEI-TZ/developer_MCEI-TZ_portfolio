<script setup lang="ts">
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const availableLocales = computed(() =>
  locales.value.filter((item) => item.code !== locale.value),
)
</script>

<template>
  <div class="flex items-center gap-1">
    <UButton
      v-for="item in availableLocales"
      :key="item.code"
      :to="switchLocalePath(item.code)"
      :label="item.code.toUpperCase()"
      color="neutral"
      variant="ghost"
      size="xs"
    />
  </div>
</template>

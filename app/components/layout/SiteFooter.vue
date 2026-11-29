<script setup lang="ts">
const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <UFooter>
    <template #left>
      <p class="text-sm text-muted">
        © {{ year }} MCEI-TZ · {{ t('site.footerNote') }}
      </p>
    </template>

    <template #right>
      <UButton
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/MCEI-TZ"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      />
    </template>
  </UFooter>
</template>

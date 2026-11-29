<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.achievements.title'),
  description: t('pages.achievements.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.achievements.title')"
    :description="t('pages.achievements.description')"
  />
</template>

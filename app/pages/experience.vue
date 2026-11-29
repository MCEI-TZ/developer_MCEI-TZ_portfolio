<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.experience.title'),
  description: t('pages.experience.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.experience.title')"
    :description="t('pages.experience.description')"
  />
</template>

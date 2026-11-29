<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.projects.title'),
  description: t('pages.projects.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.projects.title')"
    :description="t('pages.projects.description')"
  />
</template>

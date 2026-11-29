<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.education.title'),
  description: t('pages.education.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.education.title')"
    :description="t('pages.education.description')"
  />
</template>

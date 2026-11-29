<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.about.title'),
  description: t('pages.about.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.about.title')"
    :description="t('pages.about.description')"
  />
</template>

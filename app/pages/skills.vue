<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.skills.title'),
  description: t('pages.skills.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.skills.title')"
    :description="t('pages.skills.description')"
  />
</template>

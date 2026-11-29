<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.projects.title'),
  description: t('pages.projects.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.projects.title')"
    :description="t('pages.projects.description')"
  />
</template>

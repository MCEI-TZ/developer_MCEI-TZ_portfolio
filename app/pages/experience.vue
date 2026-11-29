<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.experience.title'),
  description: t('pages.experience.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.experience.title')"
    :description="t('pages.experience.description')"
  />
</template>

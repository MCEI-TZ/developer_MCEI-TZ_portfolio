<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.achievements.title'),
  description: t('pages.achievements.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.achievements.title')"
    :description="t('pages.achievements.description')"
  />
</template>

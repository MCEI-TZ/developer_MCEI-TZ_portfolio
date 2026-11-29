<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.cv.title'),
  description: t('pages.cv.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.cv.title')"
    :description="t('pages.cv.description')"
  />
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.about.title'),
  description: t('pages.about.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.about.title')"
    :description="t('pages.about.description')"
  />
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.skills.title'),
  description: t('pages.skills.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.skills.title')"
    :description="t('pages.skills.description')"
  />
</template>

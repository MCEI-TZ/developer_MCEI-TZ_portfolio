<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.contact.title'),
  description: t('pages.contact.description'),
})
</script>

<template>
  <PagePlaceholder
    :title="t('pages.contact.title')"
    :description="t('pages.contact.description')"
  />
</template>

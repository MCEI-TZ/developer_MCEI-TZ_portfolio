<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: t('pages.contact.title'),
  description: t('pages.contact.description'),
})
</script>

<template>
  <SitePagePlaceholder
    :title="t('pages.contact.title')"
    :description="t('pages.contact.description')"
  />
</template>

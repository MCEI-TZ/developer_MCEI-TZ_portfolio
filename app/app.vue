<script setup lang="ts">
const i18nHead = useLocaleHead()
useHead(i18nHead)
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

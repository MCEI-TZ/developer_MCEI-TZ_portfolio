<script setup lang="ts">
/**
 * Botón de descarga del CV.
 *
 * La generación real del PDF (client side, sin servidor) entra en una
 * fase posterior tras revisión de seguridad. Por ahora informa de que
 * estará disponible próximamente.
 */
const { t } = useI18n()
const toast = useToast()

const notifyComingSoon = () => {
  toast.add({
    title: t('nav.cvComingSoon'),
    icon: 'i-lucide-file-down',
    color: 'primary',
  })
}
</script>

<template>
  <UButton
    icon="i-lucide-file-down"
    :label="t('nav.cvDownload')"
    :aria-label="t('nav.cvDownload')"
    color="neutral"
    variant="outline"
    size="sm"
    @click="notifyComingSoon"
  />
</template>

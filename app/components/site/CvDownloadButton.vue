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
    ui: {
      title: 'font-pixel text-base',
    },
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
    class="hidden sm:inline-flex"
    @click="notifyComingSoon"
  />

  <UButton
    icon="i-lucide-file-down"
    :aria-label="t('nav.cvDownload')"
    color="neutral"
    variant="outline"
    size="sm"
    class="sm:hidden"
    @click="notifyComingSoon"
  />
</template>

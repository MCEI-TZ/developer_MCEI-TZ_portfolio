<script setup lang="ts">
/**
 * Botón que genera y descarga el CV en el navegador, sin servidor.
 *
 * El contenido es mínimo y neutral hasta que llegue el contenido real
 * (Fase 3) y el JSON Resume (Fase 4). No se inventan datos profesionales:
 * solo se usan la marca, el rol y los textos ya definidos en i18n.
 */
const { t, locale } = useI18n()

withDefaults(defineProps<{
  iconOnly?: boolean
}>(), {
  iconOnly: false,
})

const downloading = ref(false)

const generateCv = async () => {
  if (downloading.value) {
    return
  }

  downloading.value = true
  try {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })

    const margin = 48
    let y = margin

    // Identidad
    doc.setFont('courier', 'bold')
    doc.setFontSize(26)
    doc.text('MCEI-TZ', margin, y)
    y += 18

    doc.setFont('courier', 'normal')
    doc.setFontSize(12)
    doc.text(t('home.hero.eyebrow'), margin, y)
    y += 24

    // Estado actual
    doc.setFontSize(10)
    doc.text(`# now: ${t('home.hero.statusNowValue')}`, margin, y)
    y += 14
    doc.text(`# focus: ${t('home.hero.statusFocusValue')}`, margin, y)
    y += 14
    doc.text(`# availability: ${t('home.hero.statusAvailabilityValue')}`, margin, y)
    y += 24

    // Enlaces
    doc.text('GitHub: https://github.com/MCEI-TZ', margin, y)

    doc.save(`MCEI-TZ-CV-${locale.value}.pdf`)
  }
  finally {
    downloading.value = false
  }
}
</script>

<template>
  <UButton
    :icon="downloading ? 'i-lucide-loader-circle' : 'i-lucide-file-down'"
    :label="iconOnly ? undefined : t('nav.cvDownload')"
    :aria-label="t('nav.cvDownload')"
    :loading="downloading"
    color="neutral"
    variant="outline"
    @click="generateCv"
  />
</template>

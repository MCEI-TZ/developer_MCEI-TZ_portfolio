<script setup lang="ts">
/**
 * Botón flotante para volver arriba.
 *
 * - Aparece tras desplazarse por la página.
 * - El anillo muestra el progreso de scroll (porcentaje leído).
 * - Solo icono; el texto aparece al pasar el hover.
 * - Respeta prefers-reduced-motion (salto sin animación).
 */
const { t } = useI18n()

const visible = ref(false)
const progress = ref(0)

const RADIUS = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const onScroll = () => {
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  const current = window.scrollY

  progress.value = max > 0 ? Math.min(current / max, 1) : 0
  visible.value = current > 400
}

const backToTop = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-base ease-standard"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-fast ease-standard"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="visible"
      type="button"
      class="group fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full border border-accented bg-elevated shadow-lg transition-colors hover:border-primary focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
      :aria-label="t('footer.backTop')"
      @click="backToTop"
    >
      <!-- Anillo de progreso -->
      <svg
        class="absolute inset-0 size-12 -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          :r="RADIUS"
          fill="none"
          stroke="var(--ui-border-accented)"
          stroke-width="2"
        />
        <circle
          cx="24"
          cy="24"
          :r="RADIUS"
          fill="none"
          stroke="var(--ui-primary)"
          stroke-width="2"
          stroke-linecap="round"
          :stroke-dasharray="CIRCUMFERENCE"
          :stroke-dashoffset="CIRCUMFERENCE * (1 - progress)"
        />
      </svg>

      <UIcon
        name="i-lucide-arrow-up"
        class="relative size-5 text-default transition-colors group-hover:text-primary"
        aria-hidden="true"
      />

      <!-- Texto solo en hover -->
      <span
        class="pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 rounded-md border border-default bg-elevated px-2 py-1 text-xs whitespace-nowrap text-muted opacity-0 transition-opacity duration-fast group-hover:opacity-100"
        aria-hidden="true"
      >
        {{ t('footer.backTop') }}
      </span>
    </button>
  </Transition>
</template>

<script setup lang="ts">
/**
 * Barra de progreso de lectura fija en la parte superior.
 * Mide lo mismo que el anillo del botón "volver arriba".
 */
const progress = ref(0)

const onScroll = () => {
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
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
  <div
    class="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
    :style="{ transform: `scaleX(${progress})` }"
    aria-hidden="true"
  />
</template>

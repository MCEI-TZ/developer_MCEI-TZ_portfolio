<script setup lang="ts">
/**
 * Splash screen tipo terminal mientras cargan los recursos.
 *
 * - Se renderiza desde el SSR para cubrir la primera carga.
 * - Se oculta al montar la app y estar listas las fuentes,
 *   con una duración mínima para que el arranque se aprecie.
 * - Failsafe: nunca bloquea más de 4 s.
 * - prefers-reduced-motion: desaparece de inmediato.
 */
const { t } = useI18n()

const visible = ref(true)
const done = ref(false)

let hideTimer: ReturnType<typeof setTimeout> | null = null
let removeTimer: ReturnType<typeof setTimeout> | null = null

const finish = () => {
  if (!visible.value) {
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const delay = reduced ? 0 : 700

  hideTimer = setTimeout(() => {
    visible.value = false
    removeTimer = setTimeout(() => {
      done.value = true
    }, 400)
  }, delay)
}

onMounted(() => {
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
  if (fonts?.ready) {
    fonts.ready.then(finish)
  }
  else {
    finish()
  }

  setTimeout(finish, 4000)
})

onBeforeUnmount(() => {
  if (hideTimer) {
    clearTimeout(hideTimer)
  }
  if (removeTimer) {
    clearTimeout(removeTimer)
  }
})
</script>

<template>
  <div
    v-if="!done"
    id="splash"
    role="status"
    :aria-label="t('site.loading')"
    class="fixed inset-0 z-[100] flex items-center justify-center bg-default transition-opacity duration-base ease-standard"
    :class="visible ? 'opacity-100' : 'pointer-events-none opacity-0'"
  >
    <div class="w-[min(24rem,90vw)] rounded-xl border border-accented bg-elevated px-6 py-8 font-pixel shadow-[0_0_48px_rgba(80,216,144,0.18)]">
      <p class="text-base text-secondary">
        <span class="text-muted">$</span> boot mcei-tz<span class="cursor-blink text-primary">_</span>
      </p>

      <div class="splash-bar mt-4 h-1.5 rounded-full bg-accented/50" aria-hidden="true" />

      <p class="mt-4 text-sm text-dimmed">
        [ ok ] systems quiet under load
      </p>
    </div>
  </div>
</template>

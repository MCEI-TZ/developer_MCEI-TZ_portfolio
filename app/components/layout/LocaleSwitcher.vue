<script setup lang="ts">
/**
 * Selector de idiomas basado en USelectMenu (patrón "country picker"
 * de la documentación de Nuxt UI). Los idiomas son locales, sin fetch.
 * Al cambiar navega a la ruta traducida del idioma elegido.
 */
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

/** Banderas por idioma. En Windows el emoji se ve como código de
 *  país, por eso el texto siempre acompaña al icono. */
const flags: Record<string, string> = {
  en: '🇺🇸',
  es: '🇲🇽',
}

const items = computed(() =>
  locales.value.map((item) => ({
    label: item.name ?? item.code.toUpperCase(),
    value: item.code,
    emoji: flags[item.code] ?? '🌐',
  })),
)

const selected = ref(locale.value)

watch(locale, (value) => {
  selected.value = value
})

watch(selected, (value) => {
  if (value && value !== locale.value) {
    navigateTo(switchLocalePath(value as typeof locale.value))
  }
})
</script>

<template>
  <USelectMenu
    v-model="selected"
    :items="items"
    value-key="value"
    label-key="label"
    :aria-label="t('site.language')"
    class="locale-select w-44"
    :ui="{ content: 'w-48' }"
  >
    <template #leading="{ modelValue, ui }">
      <span v-if="modelValue" class="size-5 text-center text-lg leading-none">
        {{ flags[modelValue as keyof typeof flags] ?? '🌐' }}
      </span>
      <UIcon v-else name="i-lucide-languages" :class="ui.leadingIcon()" />
    </template>

    <template #item-leading="{ item }">
      <span class="size-5 text-center text-lg leading-none">
        {{ item.emoji }}
      </span>
    </template>
  </USelectMenu>
</template>

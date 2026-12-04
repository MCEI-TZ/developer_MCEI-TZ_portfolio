<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { t, locale, locales } = useI18n()

/** Banderas por idioma. En Windows los emoji de bandera se ven como
 *  código de país, por lo que el texto siempre acompaña al icono. */
const flags: Record<string, string> = {
  en: '🇺🇸',
  es: '🇲🇽',
}

const currentLocale = computed(() =>
  locales.value.find((item) => item.code === locale.value),
)

const items = computed<DropdownMenuItem[]>(() =>
  locales.value.map((item) => ({
    label: item.name ?? item.code.toUpperCase(),
    code: item.code,
    as: 'div',
    class: 'relative',
    ui: {
      item: 'cursor-default',
    },
  })),
)
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'end' }"
    :ui="{ content: 'min-w-48' }"
  >
    <UButton
      icon="i-lucide-languages"
      :label="currentLocale?.name ?? locale.toUpperCase()"
      :aria-label="t('site.language')"
      color="neutral"
      variant="ghost"
      size="sm"
      class="hidden sm:inline-flex"
    />

    <UButton
      icon="i-lucide-languages"
      :aria-label="t('site.language')"
      color="neutral"
      variant="ghost"
      size="sm"
      class="sm:hidden"
    />

    <template #item="{ item }">
      <SwitchLocalePathLink
        :locale="item.code"
        class="absolute inset-0 flex items-center gap-3 px-4 py-2.5 text-base transition-colors hover:text-highlighted"
        :class="item.code === locale ? 'text-primary' : 'text-default'"
      >
        <span class="text-xl leading-none" aria-hidden="true">{{ flags[item.code] ?? '🌐' }}</span>
        <span class="flex-1">{{ item.label }}</span>
        <UIcon
          v-if="item.code === locale"
          name="i-lucide-check"
          class="size-5"
        />
      </SwitchLocalePathLink>
    </template>
  </UDropdownMenu>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { t, locale, locales } = useI18n()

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
    :ui="{ content: 'min-w-40' }"
  >
    <UButton
      icon="i-lucide-languages"
      :label="currentLocale?.name ?? locale.toUpperCase()"
      :aria-label="t('site.language')"
      color="neutral"
      variant="ghost"
      size="xs"
    />

    <template #item="{ item }">
      <SwitchLocalePathLink
        :locale="item.code"
        class="absolute inset-0 flex items-center gap-2 px-3 text-sm transition-colors hover:text-highlighted"
        :class="item.code === locale ? 'text-primary' : 'text-default'"
      >
        <UIcon
          v-if="item.code === locale"
          name="i-lucide-check"
          class="size-4"
        />
        <span>{{ item.label }}</span>
      </SwitchLocalePathLink>
    </template>
  </UDropdownMenu>
</template>

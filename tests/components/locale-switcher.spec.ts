import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LocaleSwitcher from '~/components/layout/LocaleSwitcher.vue'

describe('LocaleSwitcher', () => {
  it('renders the select menu with the current locale', async () => {
    const wrapper = await mountSuspended(LocaleSwitcher)

    // El disparador muestra el idioma activo (inglés por defecto)
    expect(wrapper.text()).toContain('English')
    // Y respeta el ancho definido para el country picker
    expect(wrapper.find('.w-44').exists()).toBe(true)
  })

  it('exposes both locales with their flags when opened', async () => {
    const wrapper = await mountSuspended(LocaleSwitcher)

    // El listbox se renderiza en un portal al abrir el menú
    await wrapper.find('button').trigger('click')
    await new Promise(resolve => setTimeout(resolve, 100))

    const body = document.body.innerHTML
    expect(body).toContain('English')
    expect(body).toContain('Español')
    expect(body).toContain('🇺🇸')
    expect(body).toContain('🇲🇽')
  })
})

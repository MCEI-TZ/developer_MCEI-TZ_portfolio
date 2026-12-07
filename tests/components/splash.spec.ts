import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Splash from '~/components/site/Splash.vue'

describe('Splash', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders on load with the terminal boot copy', async () => {
    const wrapper = await mountSuspended(Splash)
    expect(wrapper.find('#splash').exists()).toBe(true)
    expect(wrapper.text()).toContain('boot mcei-tz')
    expect(wrapper.text()).toContain('systems quiet under load')
  })

  it('hides after fonts are ready and the minimum delay', async () => {
    const wrapper = await mountSuspended(Splash)

    // Espera mínima (700ms) + fundido (400ms)
    await new Promise(resolve => setTimeout(resolve, 1400))

    // Se desmonta del DOM tras el fundido
    expect(wrapper.find('#splash').exists()).toBe(false)
  })

  it('disappears immediately with reduced motion', async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    } as unknown as MediaQueryList)

    const wrapper = await mountSuspended(Splash)
    await new Promise(resolve => setTimeout(resolve, 500))

    expect(wrapper.find('#splash').exists()).toBe(false)
  })
})

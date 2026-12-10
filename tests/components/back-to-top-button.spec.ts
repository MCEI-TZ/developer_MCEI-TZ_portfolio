import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import BackToTopButton from '~/components/site/BackToTopButton.vue'

describe('BackToTopButton', () => {
  it('is hidden while the page is at the top', async () => {
    const wrapper = await mountSuspended(BackToTopButton, { attachTo: document.body })
    await new Promise(resolve => setTimeout(resolve, 50))

    // En el tope no debe existir el botón (v-if por scrollY < 400)
    expect(wrapper.find('button[aria-label="Back to top"]').exists()).toBe(false)
  })

  it('appears after scrolling and fills the progress ring', async () => {
    const wrapper = await mountSuspended(BackToTopButton, { attachTo: document.body })

    // Simular scroll dentro de la página
    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 900 })
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, writable: true, value: 2000 })
    Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, writable: true, value: 800 })
    window.dispatchEvent(new Event('scroll'))
    await new Promise(resolve => setTimeout(resolve, 50))

    const button = wrapper.find('button[aria-label="Back to top"]')
    expect(button.exists()).toBe(true)

    // El anillo debe reflejar el progreso: max = 2000 - 800 = 1200, y = 900 → 75%
    const circles = button.findAll('circle')
    const progressCircle = circles.at(-1)
    const circumference = Number.parseFloat(progressCircle?.attributes('stroke-dasharray') ?? '0')
    const offset = Number.parseFloat(progressCircle?.attributes('stroke-dashoffset') ?? '0')
    expect(circumference).toBeGreaterThan(0)
    expect(offset).toBeCloseTo(circumference * 0.25, 1)

    // El tooltip solo aparece en hover: texto presente pero oculto
    expect(button.text()).toContain('Back to top')
  })
})

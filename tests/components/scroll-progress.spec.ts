import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ScrollProgress from '~/components/site/ScrollProgress.vue'

describe('ScrollProgress', () => {
  it('starts empty at the top of the page', async () => {
    const wrapper = await mountSuspended(ScrollProgress, { attachTo: document.body })
    await new Promise(resolve => setTimeout(resolve, 50))

    const bar = wrapper.find('.scroll-progress')
    expect(bar.exists()).toBe(true)
    expect(bar.attributes('style')).toContain('scaleX(0)')
  })

  it('fills with the scroll position', async () => {
    const wrapper = await mountSuspended(ScrollProgress, { attachTo: document.body })

    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 900 })
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, writable: true, value: 2000 })
    Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, writable: true, value: 800 })
    window.dispatchEvent(new Event('scroll'))
    await new Promise(resolve => setTimeout(resolve, 50))

    // max = 1200, y = 900 → 75%
    expect(wrapper.find('.scroll-progress').attributes('style')).toContain('scaleX(0.75)')
  })
})

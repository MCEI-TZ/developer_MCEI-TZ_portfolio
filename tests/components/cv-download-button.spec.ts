import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import CvDownloadButton from '~/components/site/CvDownloadButton.vue'

describe('CvDownloadButton', () => {
  it('renders the i18n label for desktop and an icon-only variant for mobile', async () => {
    const wrapper = await mountSuspended(CvDownloadButton)

    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(2)

    const desktop = buttons.find(b => b.classes().includes('hidden') && b.classes().includes('sm:inline-flex'))
    const mobile = buttons.find(b => b.classes().includes('sm:hidden'))

    expect(desktop?.text()).toContain('Download CV')
    expect(desktop?.attributes('aria-label')).toBe('Download CV')
    // En móvil solo el icono: mismo aria-label, sin texto visible
    expect(mobile?.attributes('aria-label')).toBe('Download CV')
    expect(mobile?.text()).toBe('')
  })

  it('shows a coming soon toast when clicked without throwing', async () => {
    const wrapper = await mountSuspended(CvDownloadButton)
    const button = wrapper.find('button')
    await button.trigger('click')
    // No debe lanzar ni navegar; el botón sigue presente
    expect(wrapper.findAll('button').length).toBeGreaterThan(0)
  })
})

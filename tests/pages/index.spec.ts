import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Index from '~/pages/index.vue'

describe('Home page (integración)', () => {
  it('renders the terminal hero with the full title for seo and a11y', async () => {
    const wrapper = await mountSuspended(Index, { route: '/' })

    const h1 = wrapper.find('h1')
    expect(h1.exists()).toBe(true)
    // El título completo está disponible para lectores y SEO (sr-only)
    expect(h1.text()).toContain('Systems that stay quiet under load.')
    // El prompt del terminal está presente
    expect(wrapper.text()).toContain('whoami')
  })

  it('renders the approved 2.6 section formats', async () => {
    const wrapper = await mountSuspended(Index, { route: '/' })
    const html = wrapper.html()

    // Tarjetas de proyecto limpias con badges con icono (S2/S3 rechazados)
    expect(html).toContain('Data pipeline')
    expect(html).toContain('TimescaleDB')
    expect(html).not.toContain('data-pipeline.md')
    expect(html).not.toContain('[python]')

    // Skills: títulos en verde con icono (S5 ajustado)
    const skillsTitles = wrapper.findAll('#skills h3')
    expect(skillsTitles.length).toBe(4)
    for (const title of skillsTitles) {
      expect(title.classes()).toContain('text-primary')
      expect(title.find('[class*="i-lucide"]').exists()).toBe(true)
    }

    // Experiencia en formato log con borde (S4 + estilo S6)
    const experienceEntries = wrapper.findAll('#experience ol > li')
    expect(experienceEntries.length).toBe(2)
    for (const entry of experienceEntries) {
      expect(entry.classes()).toContain('border-l-2')
    }

    // Logros en formato log (S6 aprobado)
    const achievementsEntries = wrapper.findAll('#achievements ol > li')
    expect(achievementsEntries.length).toBe(2)
    for (const entry of achievementsEntries) {
      expect(entry.classes()).toContain('border-l-2')
    }
  })

  it('no longer includes the home contact section', async () => {
    const wrapper = await mountSuspended(Index, { route: '/' })

    expect(wrapper.find('#contact').exists()).toBe(false)
    // El resto de secciones sigue presente
    expect(wrapper.find('#projects').exists()).toBe(true)
    expect(wrapper.find('#experience').exists()).toBe(true)
    expect(wrapper.find('#skills').exists()).toBe(true)
    expect(wrapper.find('#achievements').exists()).toBe(true)
  })
})

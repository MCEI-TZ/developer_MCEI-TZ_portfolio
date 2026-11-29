export default defineNuxtConfig({
  compatibilityDate: '2026-11-28',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxtjs/i18n'],

  i18n: {
    baseUrl: 'http://localhost:3000',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'es', language: 'es', name: 'Español', file: 'es.json' },
    ],
    customRoutes: 'config',
    pages: {
      projects: { en: '/projects', es: '/proyectos' },
      experience: { en: '/experience', es: '/experiencia' },
      skills: { en: '/skills', es: '/habilidades' },
      education: { en: '/education', es: '/formacion' },
      achievements: { en: '/achievements', es: '/logros' },
      about: { en: '/about', es: '/sobre-mi' },
      contact: { en: '/contact', es: '/contacto' },
      cv: { en: '/cv', es: '/cv' },
    },
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'system',
    fallback: 'dark',
    classSuffix: '',
  },

  fonts: {
    families: [
      { name: 'Geist', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Instrument Serif', provider: 'google', weights: [400], styles: ['normal', 'italic'] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] },
    ],
  },

  typescript: {
    typeCheck: false,
  },

  app: {
    head: {
      titleTemplate: '%s · MCEI-TZ',
      meta: [
        {
          name: 'description',
          content: 'Backend engineer portfolio: experience, projects and technical depth.',
        },
      ],
    },
  },
})

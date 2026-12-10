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
      { name: 'Geist', weights: ['100 900'] },
      { name: 'Audiowide', weights: [400] },
      { name: 'VT323', weights: [400] },
    ],
  },

  typescript: {
    typeCheck: false,
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      titleTemplate: '%s · MCEI-TZ',
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon_io/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon_io/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon_io/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon_io/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicon_io/site.webmanifest' },
      ],
      noscript: [
        // Sin JS no hay hidratación: ocultar el splash para no bloquear.
        { innerHTML: '<style>#splash { display: none; }</style>' },
      ],
      meta: [
        {
          name: 'description',
          content: 'Backend engineer portfolio: experience, projects and technical depth.',
        },
        { name: 'theme-color', content: '#0b0f0c' },
        /* Vista previa al compartir enlaces (WhatsApp, Discord, LinkedIn).
           og:image debe ser absoluta: se resuelve al dominio en Fase 6. */
        { property: 'og:title', content: 'MCEI-TZ · Backend Engineer' },
        {
          property: 'og:description',
          content: 'Backend engineer portfolio: experience, projects and technical depth.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/images/og-image.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },
})

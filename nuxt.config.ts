import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon/module'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  fonts: {
    families: [
      { name: 'Imperial Script', provider: 'google', global: true },
      { name: 'Quicksand', provider: 'google', global: true },
    ],
  },
  app: {
    baseURL: '/advent/',
    buildAssetsDir: 'assets/'
  },
  nitro: {
    output: {
      publicDir: 'docs'
    }
  }
})

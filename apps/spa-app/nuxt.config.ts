// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  modules: ['ui'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    server: {
        watch: {
            usePolling: true
        }
    },
  },
})

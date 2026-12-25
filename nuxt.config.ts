// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false }
  ],
  typescript: {
    strict: true
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalizedId = id.replaceAll('\\', '/')
            const firebaseModule = normalizedId.split('/node_modules/@firebase/')[1]?.split('/')[0]
            if (firebaseModule) return `firebase-${firebaseModule}`
          }
        }
      }
    }
  },
  css: ['~/assets/css/main.css'],
  nitro: {
    prerender: {
      routes: [
        '/kampanyalar/marka-firsatlari',
        '/kampanyalar/cilt-bakimi',
        '/kampanyalar/makyaj',
        '/kampanyalar/set-hediye',
        '/kampanyalar/yeni-gelenler',
        '/kampanyalar/cok-satanlar'
      ]
    }
  },
  routeRules: {
    '/': { ssr: true },
    '/makyaj': { ssr: true },
    '/parfum': { ssr: true },
    '/cilt-bakimi': { ssr: true },
    '/sac-bakimi': { ssr: true },
    '/vucut-banyo': { ssr: true },
    '/ozel-setler': { ssr: true },
    '/marka/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/markalar': { prerender: true },
    '/kampanyalar': { prerender: true },
    '/kampanyalar/**': { prerender: true },
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/arama': { ssr: false },
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onayi': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
    '/hesabim/**': { ssr: false }
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001',
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
      }
    }
  }
})

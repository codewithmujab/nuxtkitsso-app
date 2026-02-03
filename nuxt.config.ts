// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@sidebase/nuxt-auth', '@nuxtjs/tailwindcss'],

  auth: {
    baseURL: '/api/auth', // Base URL untuk internal API Nuxt
    provider: {
      type: 'local', 
      
      endpoints: {
        // PERBAIKAN DI SINI:
        // Arahkan ke file server Nuxt yang akan kita buat di langkah 2
        signIn: { path: '/login', method: 'post' },
        
        // Sisanya tetap sama
        signOut: { path: '/logout', method: 'post' },
        signUp: { path: '/register', method: 'post' },
        session: { path: '/session', method: 'get' }
      },

      token: {
        signInResponseTokenPointer: '/access_token',
        maxAgeInSeconds: 7200, // 2 Jam (Sama dengan backend Go)
      },
      
      pages: {
        login: '/login'
      }
    },
    session: {
      enableRefreshPeriodically: false,
      enableRefreshOnWindowFocus: true,
    },
    globalAppMiddleware: { isEnabled: true }
  },

  runtimeConfig: {
    // Private Keys (Hanya terbaca di Server side)
    ssoClientSecret: process.env.NUXT_PUBLIC_SSO_CLIENT_SECRET,

    // Public Keys (Terbaca di Client & Server)
    public: {
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Kit SSO',
      sso: {
        baseUrl: process.env.NUXT_PUBLIC_SSO_BASE_URL,
        clientId: process.env.NUXT_PUBLIC_SSO_CLIENT_ID,
        redirectUri: process.env.NUXT_PUBLIC_SSO_REDIRECT_URI,
      }
    }
  },
})
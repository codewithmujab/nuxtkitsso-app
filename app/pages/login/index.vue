<script setup lang="ts">
definePageMeta({
  layout: false,
  auth: { unauthenticatedOnly: true, navigateAuthenticatedTo: '/dashboard' }
})

// title
useHead({ title: 'Login | SSO Starter Kit' })

const config = useRuntimeConfig()
const route = useRoute()
const { signIn } = useAuth()

// State & Branding
const loading = ref(false)
const errorMsg = ref('')
const appName = computed(() => config.public.appName || 'SSO Portal')
const appInitial = computed(() => appName.value.charAt(0).toUpperCase())

// 1. Redirect ke Go Backend
const loginWithSSO = () => {
  loading.value = true
  errorMsg.value = ''
  
  const params = new URLSearchParams({
    client_id: config.public.sso.clientId,
    response_type: 'code',
    redirect_uri: config.public.sso.redirectUri
  })
  
  window.location.href = `${config.public.sso.baseUrl}/oauth/authorize?${params.toString()}`
}

// 2. Handle Callback (Saat balik dari SSO)
onMounted(async () => {
  if (route.query.code) {
    loading.value = true
    try {
      await signIn({ code: route.query.code }, { redirect: false })
      await navigateTo('/dashboard', { replace: true })
    } catch (e) {
      errorMsg.value = "Sesi kadaluarsa atau tidak valid."
      window.history.replaceState({}, document.title, window.location.pathname)
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <div class="relative min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans text-gray-900">
    
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-100/40 blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-indigo-100/40 blur-3xl animate-pulse delay-1000"></div>
    </div>

    <div class="relative w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-100 transition-all">
      
      <div class="mb-8 text-center">
        <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-2xl font-bold text-white shadow-lg">
          {{ appInitial }}
        </div>
        <h1 class="text-xl font-bold tracking-tight">{{ appName }}</h1>
        <p class="text-xs font-medium text-gray-500">Masuk untuk melanjutkan akses</p>
      </div>

      <div v-if="errorMsg" class="mb-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-xs text-red-600 ring-1 ring-red-100">
        <svg class="mt-0.5 h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <div><strong class="block font-bold">Gagal Masuk</strong>{{ errorMsg }}</div>
      </div>

      <div v-if="loading" class="flex flex-col items-center py-4">
        <div class="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600"></div>
        <p class="mt-3 animate-pulse text-xs font-bold text-blue-600">Menghubungkan ke SSO...</p>
      </div>

      <div v-else>
        <button 
          @click="loginWithSSO"
          class="flex w-full items-center justify-center gap-3 rounded-xl bg-gray-900 py-3.5 px-4 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-black hover:shadow-xl"
        >
          <svg class="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          Login via SSO Account
        </button>
        
        <p class="mt-8 text-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Secured by Bimbel Nurul Fikri SSO
        </p>
      </div>

    </div>
  </div>
</template>
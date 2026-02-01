<script setup lang="ts">
definePageMeta({
  auth: {
    unauthenticatedOnly: true,
    navigateAuthenticatedTo: '/', 
  }
})

const config = useRuntimeConfig()
const route = useRoute()
const { signIn } = useAuth()

// State untuk UI
const loading = ref(false)
const errorMsg = ref('') 

// Fungsi Redirect ke SSO
const loginWithSSO = () => {
  loading.value = true
  errorMsg.value = '' // Reset error jika ada
  
  const ssoUrl = `${config.public.sso.baseUrl}/oauth/authorize`
  const params = new URLSearchParams({
    client_id: config.public.sso.clientId,
    response_type: 'code',
    redirect_uri: config.public.sso.redirectUri, 
  })
  
  // Redirect user
  window.location.href = `${ssoUrl}?${params.toString()}`
}

// Handler saat User kembali dari SSO (Callback)
onMounted(async () => {
  // Cek apakah ada 'code' di URL
  if (route.query.code) {
    loading.value = true
    
    try {
      await signIn(
        { code: route.query.code }, 
        { redirect: false }
      )
      
      // Sukses? Langsung ke Dashboard
      await navigateTo('/dashboard', { replace: true })

    } catch (e: any) {
      // Gagal? Tampilkan pesan error di layar (bukan alert)
      console.error("Auth Error:", e) // Tetap log error sistem di console untuk developer
      errorMsg.value = "Gagal memverifikasi login. Kode otentikasi kadaluarsa atau tidak valid."
      
      // Bersihkan URL agar user bisa coba lagi tanpa refresh
      const newUrl = window.location.pathname
      window.history.replaceState({}, document.title, newUrl)
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 px-4">
    <div class="p-8 bg-white rounded-lg shadow-lg text-center max-w-sm w-full transition-all">
      
      <h1 class="text-2xl font-bold mb-2 text-gray-800">KabarNF</h1>
      <p class="text-gray-500 mb-6 text-sm">Masuk untuk mengelola konten</p>
      
      <div v-if="errorMsg" class="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md text-left">
        <strong>Login Gagal:</strong><br>
        {{ errorMsg }}
      </div>

      <div v-if="loading" class="flex flex-col items-center justify-center py-4 text-blue-600">
        <svg class="animate-spin h-8 w-8 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="font-semibold animate-pulse">Memproses Login...</p>
        <p class="text-xs text-gray-400 mt-1">Mohon tunggu sebentar</p>
      </div>

      <div v-else>
        <button 
          @click="loginWithSSO"
          :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-2.5 px-4 rounded-md transition duration-200 ease-in-out transform hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.9-1.35a1 1 0 00-1.66-1.12l-2 3a1 1 0 00.83 1.55H15a4 4 0 004-4V5a4 4 0 00-4-4H5a4 4 0 00-4 4v8a4 4 0 004 4h1.11l-1.66 2.49a1 1 0 001.66 1.12l2-3a1 1 0 00-.83-1.55H5a2 2 0 01-2-2V5z" clip-rule="evenodd" />
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
          Login dengan SSO Account
        </button>
        
        <p class="mt-6 text-xs text-gray-400">
          &copy; {{ new Date().getFullYear() }} Tim IT KabarNF
        </p>
      </div>

    </div>
  </div>
</template>
<script setup lang="ts">

// title
useHead({
  title: 'Login | PARTNERSHIP MBX',
})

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
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4 font-sans text-gray-600">
    
    <div class="w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300">
      
      <div class="p-8 text-center">
        <div class="mx-auto w-12 h-12 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md mb-5">
          K
        </div>

        <h1 class="text-2xl font-extrabold text-gray-900 tracking-tight mb-2">
          KabarNF
        </h1>
        <p class="text-sm text-gray-500 mb-8 leading-relaxed">
          Masuk dengan akun terdaftar untuk <br> mengelola konten partnership.
        </p>
        
        <transition name="fade">
          <div v-if="errorMsg" class="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-left flex gap-3">
            <svg class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div class="text-xs text-red-600">
              <strong class="font-bold block mb-1">Akses Ditolak</strong>
              {{ errorMsg }}
            </div>
          </div>
        </transition>

        <div v-if="loading" class="py-6 flex flex-col items-center justify-center space-y-3">
          <div class="relative w-10 h-10">
            <div class="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
            <div class="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p class="text-xs font-semibold text-blue-600 animate-pulse">
            Menghubungkan ke SSO...
          </p>
        </div>

        <div v-else>
          <button 
            @click="loginWithSSO"
            :disabled="loading"
            class="group w-full relative flex justify-center items-center gap-3 py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-100 group-hover:text-white transition" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.9-1.35a1 1 0 00-1.66-1.12l-2 3a1 1 0 00.83 1.55H15a4 4 0 004-4V5a4 4 0 00-4-4H5a4 4 0 00-4 4v8a4 4 0 004 4h1.11l-1.66 2.49a1 1 0 001.66 1.12l2-3a1 1 0 00-.83-1.55H5a2 2 0 01-2-2V5z" clip-rule="evenodd" />
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            Masuk dengan SSO NF
          </button>
          
          <div class="mt-8 pt-6 border-t border-gray-100">
            <p class="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
              &copy; {{ new Date().getFullYear() }} Partnership Nurul Fikri
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
/* Transisi halus untuk alert error */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
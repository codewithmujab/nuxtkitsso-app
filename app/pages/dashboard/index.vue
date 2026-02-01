<script setup lang="ts">
// 1. Definisikan Struktur Data User (Supaya TS tidak rewel)
interface UserSession {
  id: number
  name: string
  email: string
  role: string
  // Tambahkan field lain jika ada dari API Go
}

// 2. Proteksi Halaman (Wajib Login)

const config = useRuntimeConfig()

const { data, signOut } = useAuth()

// 3. Casting Data dengan Aman
// Kita beritahu TS bahwa data.value itu bentuknya 'UserSession'
const user = computed(() => data.value as unknown as UserSession)

// Helper: Membuat inisial nama untuk Avatar (Misal: "Budi Santoso" -> "BS")
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
})

// Helper: Warna Badge Role
const roleColorClass = computed(() => {
  const role = user.value?.role?.toLowerCase()
  if (role === 'admin') return 'bg-purple-100 text-purple-800 border-purple-200'
  if (role === 'editor') return 'bg-blue-100 text-blue-800 border-blue-200'
  return 'bg-green-100 text-green-800 border-green-200'
})

// FUNGSI LOGOUT ESTAFET
// pages/index.vue

const handleLogout = async () => {
  // 1. Matikan sesi lokal Nuxt dulu.
  // PENTING: set 'redirect: false' supaya Nuxt diam dulu, jangan gerak kemana-mana.
  await signOut({ redirect: false })

  // 2. Sekarang KITA SENDIRI yang lempar browser ke Server Go.
  // Ini namanya Hard Redirect (mirip ngetik URL lalu enter).
  // Tidak mungkin macet lagi.
  const goLogoutUrl = `${config.public.sso.baseUrl}/logout?redirect_uri=${config.public.sso.redirectUri}`
  
  // Lempar!
  window.location.href = goLogoutUrl
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 font-sans">
    
    <nav class="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center shadow-sm sticky top-0 z-10">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          K
        </div>
        <span class="text-lg font-bold text-gray-700 tracking-tight">KabarNF <span class="text-blue-600 font-normal">Dashboard</span></span>
      </div>
      
      <div class="flex items-center gap-4">
        <div class="text-right hidden sm:block">
          <p class="text-sm font-semibold text-gray-800">{{ user?.name }}</p>
          <p class="text-xs text-gray-500">{{ user?.email }}</p>
        </div>
        <div class="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center font-bold shadow-md">
          {{ userInitials }}
        </div>
      </div>
    </nav>

    <main class="max-w-4xl mx-auto p-6 mt-8">
      
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-800">Selamat Datang kembali, Pak! 👋</h1>
        <p class="text-gray-500">Berikut adalah status akun SSO Anda saat ini.</p>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 class="font-semibold text-gray-700">Informasi Pengguna</h2>
          <span :class="['px-3 py-1 rounded-full text-xs font-bold border', roleColorClass]">
            {{ user?.role?.toUpperCase() || 'MEMBER' }}
          </span>
        </div>

        <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">Nama Lengkap</label>
              <p class="text-lg font-medium text-gray-800">{{ user?.name || '-' }}</p>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">Email Address</label>
              <p class="text-lg font-medium text-gray-800">{{ user?.email || '-' }}</p>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">User ID (Database)</label>
              <p class="font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded inline-block text-sm">
                #{{ user?.id }}
              </p>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">Status Akun</label>
              <div class="flex items-center gap-2 mt-1">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span class="text-sm text-green-600 font-semibold">Aktif & Terverifikasi</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
         <button 
      @click="handleLogout" 
      class="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded transition shadow-md flex items-center gap-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
      </svg>
      Logout Global (Aman)
    </button>
        </div>

      </div>

      <p class="text-center text-xs text-gray-400 mt-10">
        &copy; 2026 KabarNF System. Connected via Secure SSO.
      </p>

    </main>
  </div>
</template>
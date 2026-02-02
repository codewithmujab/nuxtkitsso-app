<script setup lang="ts">
// 1. UPDATE STRUKTUR DATA
interface UserSession {
  id: number
  name: string
  email: string
  roles: string[] 
  app_id?: string
}

const config = useRuntimeConfig()
const { data, signOut } = useAuth()

// 2. Casting Data Aman
const user = computed(() => data.value as unknown as UserSession)

// Helper: Inisial Nama
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
})

// 3. LOGIKA WARNA BADGE (Tetap dipertahankan)
const getRoleColor = (roleName: string) => {
  const r = roleName.toLowerCase()
  if (r === 'admin') return 'bg-purple-100 text-purple-800 border-purple-200'
  if (r === 'editor') return 'bg-blue-100 text-blue-800 border-blue-200'
  if (r === 'validator') return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  return 'bg-green-100 text-green-800 border-green-200'
}

// ==========================================
// 4. LOGIKA MENU NAVIGASI (BARU ✨)
// ==========================================

// Helper: Cek apakah user punya role tertentu
const hasRole = (roleNeeded: string) => {
  return user.value?.roles?.includes(roleNeeded) || false
}

// Helper: Cek apakah user SUPER ADMIN (Bisa akses semua) - Opsional
const isSuperAdmin = computed(() => hasRole('admin'))

// Definisi Menu
const appMenus = [
  {
    title: 'Admin Panel',
    desc: 'Kelola User, Role, dan Konfigurasi Sistem.',
    to: '/adminsuperx', // Link ke halaman admin
    icon: 'shield', // Icon identifier
    color: 'purple',
    show: computed(() => hasRole('admin')) // Hanya muncul jika role = admin
  },
  {
    title: 'Editor Newsroom',
    desc: 'Tulis, Edit, dan Publikasi Berita Terbaru.',
    to: '/news-editor',
    icon: 'edit',
    color: 'blue',
    show: computed(() => hasRole('editor') || hasRole('admin')) // Admin biasanya boleh lihat editor juga
  },
  {
    title: 'Validasi Fakta',
    desc: 'Antrian artikel yang menunggu pengecekan.',
    to: '/validation-queue',
    icon: 'check',
    color: 'yellow',
    show: computed(() => hasRole('validator') || hasRole('admin'))
  }
]

// 5. LOGOUT GLOBAL
const handleLogout = async () => {
  await signOut({ redirect: false })
  const goLogoutUrl = `${config.public.sso.baseUrl}/logout?redirect_uri=${config.public.sso.redirectUri}`
  window.location.href = goLogoutUrl
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 font-sans">
    
    <nav class="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center shadow-sm sticky top-0 z-10">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          NF
        </div>
        <span class="text-lg font-bold text-gray-700 tracking-tight">SSO <span class="text-blue-600 font-normal">Dashboard</span></span>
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

    <main class="max-w-5xl mx-auto p-6 mt-8 pb-20">
      
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-800">Selamat Datang kembali, Pak! 👋</h1>
        <p class="text-gray-500">Berikut adalah status akun dan akses aplikasi Anda.</p>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-10">
        <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 class="font-semibold text-gray-700">Informasi Pengguna</h2>
          <div class="flex gap-2 flex-wrap justify-end">
            <template v-if="user?.roles && user.roles.length > 0">
              <span 
                v-for="(role, index) in user.roles" 
                :key="index"
                :class="['px-3 py-1 rounded-full text-xs font-bold border uppercase', getRoleColor(role)]"
              >
                {{ role }}
              </span>
            </template>
            <span v-else class="px-3 py-1 rounded-full text-xs font-bold border bg-gray-100 text-gray-600 border-gray-200">
              MEMBER
            </span>
          </div>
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
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">User ID</label>
              <p class="font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded inline-block text-sm">#{{ user?.id }}</p>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-400 uppercase tracking-wider">Status</label>
              <div class="flex items-center gap-2 mt-1">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span class="text-sm text-green-600 font-semibold">Aktif</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-6">
        <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Akses Aplikasi
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <template v-for="(menu, idx) in appMenus" :key="idx">
            <NuxtLink 
              v-if="menu.show" 
              :to="menu.to"
              class="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
            >
              <div :class="`absolute top-0 right-0 w-24 h-24 bg-${menu.color}-100 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110 opacity-50`"></div>

              <div class="relative z-10">
                <div :class="`w-12 h-12 bg-${menu.color}-100 text-${menu.color}-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-${menu.color}-600 group-hover:text-white transition-colors duration-300`">
                  
                  <svg v-if="menu.icon === 'shield'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  
                  <svg v-else-if="menu.icon === 'edit'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>

                <h3 class="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition">{{ menu.title }}</h3>
                <p class="text-sm text-gray-500 mb-4">{{ menu.desc }}</p>
                
                <div class="flex items-center text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-blue-600 transition">
                  Buka Aplikasi 
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
            </NuxtLink>
          </template>

          <NuxtLink to="/profile" class="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-300">
             <div class="w-12 h-12 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gray-600 group-hover:text-white transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
             </div>
             <h3 class="text-lg font-bold text-gray-800 mb-1">Profil Saya</h3>
             <p class="text-sm text-gray-500 mb-4">Update password & data diri.</p>
             <span class="text-xs font-bold text-gray-400 group-hover:text-gray-800">KELOLA AKUN &rarr;</span>
          </NuxtLink>

        </div>
      </div>
      <div class="bg-gray-50 border-t border-gray-200 pt-6 flex justify-center">
         <button @click="handleLogout" class="text-red-600 hover:text-red-800 text-sm font-semibold flex items-center gap-2 px-4 py-2 hover:bg-red-50 rounded-lg transition">
           <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
            </svg>
           Keluar dari Aplikasi
         </button>
      </div>

      <p class="text-center text-xs text-gray-400 mt-8">
        &copy; 2026 KabarNF System. Connected via Secure SSO.
      </p>

    </main>
  </div>
</template>
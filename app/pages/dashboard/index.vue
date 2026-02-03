<script setup lang="ts">
// title
useHead({ title: 'Dashboard | SSO Starter Kit' })

// 1. Setup & Imports
definePageMeta({ layout: 'default', middleware: 'role-guard' })

const { data, signOut } = useAuth()
const config = useRuntimeConfig()
// Import composable roles (opsional jika butuh logic isAdmin, tapi kita pakai manual di bawah buat display)

// 2. Interface Data User (Format Baru Backend Go)
interface UserSession {
  id: number
  name: string
  email: string
  // Backend mengirim Map: { "id_aplikasi": ["role"] }
  app_roles?: Record<string, string[]>
}

// 3. Dynamic Data
const user = computed(() => data.value as unknown as UserSession)
const appName = computed(() => config.public.appName || 'Application')

// 4. [LOGIC PENTING] Ambil Role Khusus Aplikasi Ini
const currentAppRoles = computed(() => {
  if (!user.value?.app_roles) return []
  
  // Ambil ID dari Config (misal: kabarnf-sso)
  const ssoConfig = config.public.sso as any
  const myClientId = ssoConfig?.clientId || ''
  
  // Ambil role dari map
  return user.value.app_roles[myClientId] || []
})

// 5. Helper Initials
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
})

// 6. Logout Logic
const handleLogout = async () => {
  await signOut({ redirect: false })
  const ssoConfig = config.public.sso as any
  window.location.href = `${ssoConfig.baseUrl}/logout?redirect_uri=${ssoConfig.redirectUri}`
}

// 7. Helper Warna Role
const getRoleColor = (role: string) => {
  const r = role.toLowerCase()
  if (['admin', 'superadmin'].includes(r)) return 'bg-purple-100 text-purple-700 border-purple-200'
  if (['editor', 'manager', 'operator'].includes(r)) return 'bg-blue-100 text-blue-700 border-blue-200'
  if (['pegawai', 'staff'].includes(r)) return 'bg-green-100 text-green-700 border-green-200'
  return 'bg-gray-100 text-gray-600 border-gray-200'
}
</script>

<template>
  <div class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto font-sans">
    
    <div class="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
          Dashboard {{ appName }}
        </h1>
        <p class="text-gray-500 text-sm mt-1">
          Selamat datang kembali, <span class="font-semibold text-gray-800">{{ user?.name }}</span>!
        </p>
      </div>
      
      <div class="flex gap-3">
        <NuxtLink to="/profile" class="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-50 transition shadow-sm">
          Edit Profil
        </NuxtLink>
        <button @click="handleLogout" class="px-4 py-2 bg-red-50 text-red-600 border border-red-100 text-sm font-bold rounded-xl hover:bg-red-100 transition shadow-sm">
          Keluar
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div class="lg:col-span-1">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 rounded-full blur-2xl"></div>
          
          <div class="relative z-10 text-center">
             <div class="mx-auto w-20 h-20 bg-gradient-to-br from-gray-800 to-black text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg mb-4">
                {{ userInitials }}
             </div>
             <h2 class="text-lg font-bold text-gray-800">{{ user?.name }}</h2>
             <p class="text-sm text-gray-500 mb-4">{{ user?.email }}</p>
             
             <div class="flex flex-wrap gap-2 justify-center">
                <template v-if="currentAppRoles.length > 0">
                  <span 
                    v-for="role in currentAppRoles" 
                    :key="role" 
                    :class="getRoleColor(role)" 
                    class="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase border tracking-wide"
                  >
                    {{ role }}
                  </span>
                </template>
                <span v-else class="px-2.5 py-0.5 bg-gray-50 text-gray-400 border border-gray-100 rounded text-[10px] font-bold uppercase">
                   NO ROLES
                </span>
             </div>
          </div>

          <div class="mt-6 pt-4 border-t border-gray-50 text-center">
             <p class="text-[10px] text-gray-400 uppercase font-bold">User ID: #{{ user?.id }}</p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-2">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-center items-center p-10 text-center border-dashed border-2 border-gray-200">
          
          <div class="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          
          <h3 class="text-xl font-bold text-gray-900 mb-2">Area Kerja Aplikasi</h3>
          <p class="text-gray-500 max-w-md mx-auto mb-6">
            Ini adalah template kosong. Silakan mulai kembangkan fitur <strong class="text-blue-600">{{ appName }}</strong> Anda di sini.
          </p>

          <div class="flex gap-3">
             <button class="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow hover:bg-blue-700 transition">
               + Buat Fitur Baru
             </button>
             <button class="px-5 py-2.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition">
               Lihat Dokumentasi
             </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>
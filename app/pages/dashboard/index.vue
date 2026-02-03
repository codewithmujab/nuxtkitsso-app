<script setup lang="ts">
useHead({
  title: 'Dashboard | PARTNERSHIP MBX',
})

// 1. Integrasi Layout & Middleware
definePageMeta({
  layout: 'default',
  middleware: 'role-guard'
})

// 2. Definisi Type Data User
interface UserSession {
  id: number
  name: string
  email: string
  roles: string[] 
  app_id?: string
}

const config = useRuntimeConfig()
const { data, signOut } = useAuth()

// 3. Casting Data User
const user = computed(() => data.value as unknown as UserSession)

// Helper: Inisial Nama (ex: "Intan Chandra" -> "IC")
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
})

// Helper: Warna Badge Role
const getRoleColor = (roleName: string) => {
  const r = roleName.toLowerCase()
  if (r === 'admin' || r === 'superadmin') return 'bg-purple-100 text-purple-700 border-purple-200'
  if (r === 'editor') return 'bg-blue-100 text-blue-700 border-blue-200'
  if (r === 'validator') return 'bg-orange-100 text-orange-700 border-orange-200'
  return 'bg-green-100 text-green-700 border-green-200'
}

// Helper: Cek Role
const hasRole = (roleNeeded: string) => {
  return user.value?.roles?.includes(roleNeeded) || false
}

// 4. Definisi Menu Navigasi
// Gunakan computed agar reaktif terhadap perubahan role user
const appMenus = computed(() => [
  {
    title: 'Client Manager',
    desc: 'Kelola aplikasi OAuth & Credential.',
    to: '/admin/clients', // Link ke halaman yang kita buat sebelumnya
    icon: 'server',
    color: 'purple',
    show: hasRole('admin') || hasRole('superadmin')
  },
  {
    title: 'App Roles',
    desc: 'Kelola pengguna dan hak akses role.',
    to: '/admin/roles', // Link ke halaman user
    icon: 'check',
    color: 'indigo',
    show: hasRole('admin') || hasRole('superadmin')
  },
  {
    title: 'User Management',
    desc: 'Kelola pengguna dan hak akses role.',
    to: '/admin/users', // Link ke halaman user
    icon: 'users',
    color: 'indigo',
    show: hasRole('admin') || hasRole('superadmin')
  },
])

// 5. Logout Global
const handleLogout = async () => {
  await signOut({ redirect: false })
  const goLogoutUrl = `${config.public.sso.baseUrl}/logout?redirect_uri=${config.public.sso.redirectUri}`
  window.location.href = goLogoutUrl
}
</script>

<template>
  <div class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
    
    <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
          Dashboard Mitra
        </h1>
        <p class="text-gray-500 mt-2 text-lg">
          Halo, <span class="font-bold text-gray-800">{{ user?.name }}</span>! 👋
        </p>
      </div>
      
      <button 
        @click="handleLogout"
        class="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-red-600 transition shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Keluar Sesi
      </button>
    </div>

<div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
      
      <div class="px-6 py-5 border-b border-gray-50 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 class="font-bold text-gray-700 flex items-center gap-2">
          <svg class="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>
          Informasi Akun
        </h2>
        
        <div class="flex gap-2 flex-wrap justify-center sm:justify-end">
          <template v-if="user?.roles && user.roles.length > 0">
            <span 
              v-for="(role, index) in user.roles" 
              :key="index"
              :class="['px-3 py-1 rounded-lg text-xs font-bold border uppercase tracking-wider', getRoleColor(role)]"
            >
              {{ role }}
            </span>
          </template>
          <span v-else class="px-3 py-1 rounded-lg text-xs font-bold border bg-gray-100 text-gray-500 border-gray-200">
            MEMBER
          </span>
        </div>
      </div>

      <div class="p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        <div class="md:col-span-2 flex justify-center md:justify-start">
          <NuxtLink to="/profile" class="group relative cursor-pointer" title="Edit Profil">
            <div class="w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg transform rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-all duration-300">
              {{ userInitials }}
            </div>
            <div class="absolute -bottom-2 -right-2 bg-white text-blue-600 p-1.5 rounded-full shadow-md border border-blue-50 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
            </div>
          </NuxtLink>
        </div>

        <div class="md:col-span-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Nama Lengkap</label>
            
            <NuxtLink to="/profile" class="text-lg font-bold text-gray-800 hover:text-blue-600 underline decoration-blue-200 underline-offset-4 transition-colors">
              {{ user?.name || '-' }}
            </NuxtLink>
          </div>
          
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email Address</label>
            <p class="text-lg font-medium text-gray-600">{{ user?.email || '-' }}</p>
          </div>
          
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">User ID</label>
            <p class="font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded inline-block text-xs">#{{ user?.id }}</p>
          </div>
          
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Status Kemitraan</label>
            <div class="flex items-center gap-2">
              <span class="flex h-2 w-2 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span class="text-sm text-green-600 font-bold">Terverifikasi</span>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
        Aplikasi & Layanan
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <template v-for="(menu, idx) in appMenus" :key="idx">
          <NuxtLink 
            v-if="menu.show" 
            :to="menu.to"
            class="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300 relative overflow-hidden transform hover:-translate-y-1"
          >
            <div :class="`absolute -top-10 -right-10 w-32 h-32 bg-${menu.color}-50 rounded-full transition-transform group-hover:scale-150 opacity-50`"></div>

            <div class="relative z-10">
              <div :class="`w-12 h-12 bg-${menu.color}-100 text-${menu.color}-600 rounded-xl flex items-center justify-center mb-5 group-hover:bg-${menu.color}-600 group-hover:text-white transition-colors duration-300 shadow-sm`">
                <svg v-if="menu.icon === 'server'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>

                <svg v-else-if="menu.icon === 'users'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                
                <svg v-else-if="menu.icon === 'edit'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <h3 class="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition">{{ menu.title }}</h3>
              <p class="text-sm text-gray-500 mb-6 leading-relaxed">{{ menu.desc }}</p>
              
              <div class="flex items-center text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-blue-600 transition">
                Buka Panel 
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
          </NuxtLink>
        </template>

      </div>
    </div>

  </div>
</template>
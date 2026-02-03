<script setup lang="ts">
useHead({
  title: 'User Manager | PARTNERSHIP MBX',
})

// 1. Integrasi Layout & Security
definePageMeta({
  layout: 'default', // Menggunakan layout Partnership
  middleware: 'role-guard',
  allowedRoles: ['admin', 'superadmin']
})

// 2. Definisi Tipe Data
interface User {
  id: number
  nama: string
  email: string
  global_role: string[]
}

const config = useRuntimeConfig()
const apiBase = config.public.sso.baseUrl

// State
const userData = ref({ email: '', password: '', nama: '', global_role: [] as string[] })
const users = ref<User[]>([])
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })
const newRole = ref('')
const showPassword = ref(false)

// --- LOGIKA ---

const fetchUsers = async () => {
  try {
    const data = await $fetch<User[]>(`${apiBase}/api/admin/users`)
    users.value = data
  } catch (e) {
    console.error("Gagal load users", e)
  }
}

const generatePass = () => {
  userData.value.password = Math.random().toString(36).slice(-10).toUpperCase()
}

const addRole = () => {
  if (newRole.value && !userData.value.global_role.includes(newRole.value)) {
    userData.value.global_role.push(newRole.value.toLowerCase())
    newRole.value = ''
  }
}

const removeRole = (index: number) => {
  userData.value.global_role.splice(index, 1)
}

const saveUser = async () => {
  isLoading.value = true
  statusMsg.value = { type: '', text: '' }
  
  try {
    await $fetch(`${apiBase}/api/admin/users`, {
      method: 'POST',
      body: userData.value
    })
    
    statusMsg.value = { type: 'success', text: 'User berhasil didaftarkan!' }
    
    // Reset Form
    userData.value = { email: '', password: '', nama: '', global_role: [] }
    generatePass()
    fetchUsers()
    
  } catch (e) {
    statusMsg.value = { type: 'error', text: 'Gagal. Email mungkin sudah terdaftar.' }
  } finally {
    isLoading.value = false
  }
}

const deleteUser = async (id: number) => {
  if (!confirm('Hapus user ini? Akses SSO mereka akan dicabut permanen.')) return
  try {
    await $fetch(`${apiBase}/api/admin/users/${id}`, { method: 'DELETE' })
    fetchUsers()
  } catch (e) {
    alert('Gagal menghapus user.')
  }
}

// Inisialisasi
onMounted(() => {
  fetchUsers()
  generatePass()
})
</script>

<template>
  <div class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans text-gray-800">
    
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <NuxtLink to="/dashboard" class="hover:text-blue-600 transition">Dashboard</NuxtLink>
          <span>/</span>
          <span class="text-gray-800 font-semibold">User Management</span>
        </div>
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
          <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          Kelola Pengguna SSO
        </h1>
        <p class="text-gray-500 mt-2">
          Buat akun, atur password, dan tentukan Global Role pengguna.
        </p>
      </div>

      <div class="flex gap-3">
        <NuxtLink to="/admin/clients" class="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:border-purple-300 hover:text-purple-600 shadow-sm transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 group-hover:text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
          Client Apps
        </NuxtLink>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      <div class="lg:col-span-1">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-800">Registrasi User Baru</h3>
            <span class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          </div>
          
          <form @submit.prevent="saveUser" class="space-y-5">
            
            <transition name="fade">
              <div v-if="statusMsg.text" :class="`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`">
                <span class="text-lg">{{ statusMsg.type === 'success' ? '✅' : '⛔' }}</span>
                {{ statusMsg.text }}
              </div>
            </transition>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Nama Lengkap</label>
              <input v-model="userData.nama" placeholder="cth: Budi Santoso" type="text" class="w-full mt-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-gray-800" required />
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Email SSO</label>
              <input v-model="userData.email" placeholder="cth: budi@nf.id" type="email" class="w-full mt-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-gray-800" required />
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Password Awal</label>
                <button @click.prevent="generatePass" class="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-2 py-0.5 rounded hover:bg-indigo-100 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  ACAK ULANG
                </button>
              </div>
              <div class="relative">
                <input 
                  v-model="userData.password" 
                  :type="showPassword ? 'text' : 'password'" 
                  class="w-full px-4 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm text-gray-600 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                  readonly 
                />
                <button 
                  @click.prevent="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                  type="button"
                >
                  <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.882 9.882L5.146 5.147m13.708 13.708L14.122 14.121" /></svg>
                </button>
              </div>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Global Role Access</label>
              <div class="flex gap-2 mt-1 mb-3">
                <input 
                  v-model="newRole" 
                  @keyup.enter="addRole" 
                  type="text" 
                  placeholder="admin, member..." 
                  class="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 text-sm" 
                />
                <button 
                  @click.prevent="addRole" 
                  class="bg-gray-800 text-white w-10 h-10 rounded-xl font-bold hover:bg-black transition flex items-center justify-center text-xl pb-1"
                >
                  +
                </button>
              </div>
              
              <div class="flex flex-wrap gap-2">
                <span v-for="(r, i) in userData.global_role" :key="i" class="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-2 border border-indigo-100 uppercase tracking-wide">
                  {{ r }} 
                  <button @click="removeRole(i)" class="text-indigo-300 hover:text-red-500 text-lg leading-none">&times;</button>
                </span>
                <span v-if="userData.global_role.length === 0" class="text-xs text-gray-400 italic py-1">Belum ada role ditambahkan.</span>
              </div>
            </div>

            <button type="submit" :disabled="isLoading" class="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all disabled:opacity-70 flex justify-center items-center gap-2">
               <svg v-if="isLoading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
               {{ isLoading ? 'Memproses...' : 'Buat Akun User' }}
            </button>
          </form>
        </div>
      </div>

      <div class="lg:col-span-2">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
            <h3 class="text-lg font-bold text-gray-800">Daftar Pengguna Aktif</h3>
            <span class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold">{{ users.length }} Users</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th class="px-6 py-4">Profil User</th>
                  <th class="px-6 py-4">Global Access</th>
                  <th class="px-6 py-4 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 text-sm">
                <tr v-for="u in users" :key="u.id" class="hover:bg-indigo-50/30 transition group">
                  
                  <td class="px-6 py-5">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 font-bold text-xs shadow-inner">
                        {{ u.nama.substring(0,2).toUpperCase() }}
                      </div>
                      <div>
                        <p class="font-bold text-gray-800">{{ u.nama }}</p>
                        <p class="text-xs text-gray-500 font-mono">{{ u.email }}</p>
                      </div>
                    </div>
                  </td>

                  <td class="px-6 py-5">
                    <div class="flex flex-wrap gap-1.5">
                      <template v-if="u.global_role && u.global_role.length > 0">
                        <span v-for="role in u.global_role" :key="role" class="bg-white text-gray-600 px-2 py-1 rounded-md text-[10px] font-bold border border-gray-200 uppercase tracking-wide shadow-sm">
                          {{ role }}
                        </span>
                      </template>
                      <span v-else class="text-xs text-gray-400 italic">No global role</span>
                    </div>
                  </td>

                  <td class="px-6 py-5 text-center">
                    <button @click="deleteUser(u.id)" class="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition" title="Hapus User">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>

                <tr v-if="users.length === 0">
                  <td colspan="3" class="px-6 py-12 text-center text-gray-500 italic">
                    Belum ada user terdaftar.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
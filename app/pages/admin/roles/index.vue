<script setup lang="ts">
useHead({
  title: 'App Permissions | PARTNERSHIP MBX',
})

// 1. Integrasi Layout & Security
definePageMeta({
  layout: 'default',
  middleware: 'role-guard',
  allowedRoles: ['admin', 'superadmin']
})

// 2. Definisi Tipe Data (Sesuai Response Go Backend)
interface User { id: number; nama: string; email: string; }
interface Client { id: string; name: string; email: string; }
interface AppRole {
  ID: number;
  UserID: number;
  ClientID: string;
  Roles: string[];
  User?: User;   // Relasi dari Backend (Preload)
  Client?: Client; // Relasi dari Backend (Preload)
}

const config = useRuntimeConfig()
const apiBase = config.public.sso.baseUrl

// State
const appRoleData = ref({ 
  user_id: null as number | null, 
  client_id: '', 
  roles: [] as string[] 
})

const users = ref<User[]>([])
const clients = ref<Client[]>([])
const appRoles = ref<AppRole[]>([])
const newRole = ref('')
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })

// --- LOGIKA UTAMA ---

const fetchData = async () => {
  try {
    // Load semua data secara paralel agar cepat
    const [resUsers, resClients, resRoles] = await Promise.all([
      $fetch<User[]>(`${apiBase}/api/admin/users`),
      $fetch<Client[]>(`${apiBase}/api/admin/clients`),
      $fetch<AppRole[]>(`${apiBase}/api/admin/app-roles`)
    ])
    
    users.value = resUsers
    clients.value = resClients
    appRoles.value = resRoles
  } catch (e) {
    console.error("Gagal sinkronisasi data", e)
  }
}

const addRoleTag = () => {
  const role = newRole.value.trim().toLowerCase()
  if (role && !appRoleData.value.roles.includes(role)) {
    appRoleData.value.roles.push(role)
    newRole.value = ''
  }
}

const removeRoleTag = (index: number) => {
  appRoleData.value.roles.splice(index, 1)
}

const saveAppRole = async () => {
  // Validasi Input
  if (!appRoleData.value.user_id || !appRoleData.value.client_id) {
    statusMsg.value = { type: 'error', text: 'Mohon pilih User dan Aplikasi.' }
    return
  }
  
  if (appRoleData.value.roles.length === 0) {
    statusMsg.value = { type: 'error', text: 'Minimal tambahkan 1 role.' }
    return
  }

  isLoading.value = true
  statusMsg.value = { type: '', text: '' }

  try {
    await $fetch(`${apiBase}/api/admin/app-roles`, { 
      method: 'POST', 
      body: {
        ...appRoleData.value,
        user_id: Number(appRoleData.value.user_id) // Pastikan number
      } 
    })
    
    // Sukses
    statusMsg.value = { type: 'success', text: 'Akses berhasil diberikan!' }
    
    // Reset Form
    appRoleData.value = { user_id: null, client_id: '', roles: [] }
    fetchData() // Refresh tabel
    
  } catch (e: any) { 
    statusMsg.value = { type: 'error', text: e.data?.error || 'Gagal menyimpan data.' }
  } finally { 
    isLoading.value = false 
  }
}

const deleteAppRole = async (id: number) => {
  if (!confirm('Cabut hak akses user ini dari aplikasi terpilih?')) return
  try {
    await $fetch(`${apiBase}/api/admin/app-roles/${id}`, { method: 'DELETE' })
    fetchData()
  } catch (e) {
    alert('Gagal menghapus.')
  }
}

// Init
onMounted(fetchData)
</script>

<template>
  <div class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans text-gray-800">
    
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <NuxtLink to="/dashboard" class="hover:text-blue-600 transition">Dashboard</NuxtLink>
          <span>/</span>
          <span class="text-gray-800 font-semibold">Access Control</span>
        </div>
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
          <div class="w-10 h-10 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          App Permissions
        </h1>
        <p class="text-gray-500 mt-2">
          Mapping role spesifik untuk setiap user pada masing-masing aplikasi client.
        </p>
      </div>

      <div class="flex gap-3">
        <NuxtLink to="/admin/users" class="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:border-indigo-300 hover:text-indigo-600 shadow-sm transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          User Manager
        </NuxtLink>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      <div class="lg:col-span-1">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-800">Assign Access</h3>
            <span class="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
          </div>
          
          <form @submit.prevent="saveAppRole" class="space-y-5">
            
            <transition name="fade">
              <div v-if="statusMsg.text" :class="`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`">
                <span>{{ statusMsg.type === 'success' ? '✅' : '⛔' }}</span>
                {{ statusMsg.text }}
              </div>
            </transition>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">1. Target User</label>
              <div class="relative mt-1">
                <select v-model="appRoleData.user_id" class="w-full appearance-none px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 transition-all">
                  <option :value="null">-- Pilih Pengguna --</option>
                  <option v-for="u in users" :key="u.id" :value="u.id">{{ u.nama }} ({{ u.email }})</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">2. Target Aplikasi</label>
              <div class="relative mt-1">
                <select v-model="appRoleData.client_id" class="w-full appearance-none px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 transition-all">
                  <option value="">-- Pilih Client App --</option>
                  <option v-for="c in clients" :key="c.id" :value="c.id">{{ c.name }}</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">3. Roles (Tekan Enter)</label>
              <div class="flex gap-2 mt-1 mb-3">
                <input 
                  v-model="newRole" 
                  @keydown.enter.prevent="addRoleTag" 
                  type="text" 
                  placeholder="editor, approver..." 
                  class="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 text-sm" 
                />
                <button 
                  type="button" 
                  @click="addRoleTag" 
                  class="bg-teal-600 text-white w-10 h-10 rounded-xl font-bold hover:bg-teal-700 transition flex items-center justify-center text-xl pb-1"
                >
                  +
                </button>
              </div>
              
              <div class="flex flex-wrap gap-2 min-h-[30px]">
                <span v-for="(r, i) in appRoleData.roles" :key="i" class="bg-teal-50 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-2 border border-teal-100 uppercase tracking-wide">
                  {{ r }} 
                  <button type="button" @click="removeRoleTag(i)" class="text-teal-300 hover:text-red-500 text-lg leading-none">&times;</button>
                </span>
                <span v-if="appRoleData.roles.length === 0" class="text-xs text-gray-400 italic py-1">Belum ada role ditambahkan.</span>
              </div>
            </div>

            <button type="submit" :disabled="isLoading" class="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-black transition disabled:opacity-70 flex justify-center items-center gap-2 mt-4">
              <svg v-if="isLoading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              {{ isLoading ? 'Menyimpan...' : 'Simpan Akses' }}
            </button>
          </form>
        </div>
      </div>

    <div class="lg:col-span-2">
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    
    <div class="p-6 border-b border-gray-50 bg-white flex justify-between items-center">
      <div>
        <h3 class="text-lg font-bold text-gray-800">Daftar Hak Akses</h3>
        <p class="text-xs text-gray-400 mt-0.5">List user dan role mereka per aplikasi.</p>
      </div>
      <span class="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-full text-xs font-bold shadow-sm">
        {{ appRoles.length }} Records
      </span>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead class="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-widest font-bold border-b border-gray-100">
          <tr>
            <th class="px-6 py-4">User & Target App</th>
            <th class="px-6 py-4">Assigned Roles</th>
            <th class="px-6 py-4 text-center">Tindakan</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50 text-sm">
          <tr v-for="ar in appRoles" :key="ar.ID" class="hover:bg-gray-50 transition group">
            
            <td class="px-6 py-5 align-top">
              <div class="flex gap-4">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white">
                    {{ ar.User?.nama ? ar.User.nama.charAt(0).toUpperCase() : '?' }}
                  </div>
                </div>

                <div>
                  <p class="font-bold text-gray-900 leading-tight">
                    {{ ar.User?.nama || 'Unknown User' }}
                  </p>
                  <p class="text-xs text-gray-500 mb-2 font-medium">
                    {{ ar.User?.email || '-' }}
                  </p>
                  
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-lg text-[10px] font-bold uppercase tracking-wide">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.9-1.35a1 1 0 00-1.66-1.12l-2 3a1 1 0 00.83 1.55H15a4 4 0 004-4V5a4 4 0 00-4-4H5a4 4 0 00-4 4v8a4 4 0 004 4h1.11l-1.66 2.49a1 1 0 001.66 1.12l2-3a1 1 0 00-.83-1.55H5a2 2 0 01-2-2V5z" clip-rule="evenodd" />
                    </svg>
                    {{ ar.Client?.name || ar.ClientID }}
                  </div>
                </div>
              </div>
            </td>

            <td class="px-6 py-5 align-top">
              <div class="flex flex-wrap gap-2">
                <template v-if="ar.Roles && ar.Roles.length > 0">
                  <span 
                    v-for="role in ar.Roles" 
                    :key="role" 
                    class="bg-white text-gray-600 px-3 py-1 rounded-md border border-gray-200 text-[11px] font-bold uppercase shadow-sm tracking-wider"
                  >
                    {{ role }}
                  </span>
                </template>
                <span v-else class="text-xs text-gray-400 italic bg-gray-50 px-2 py-1 rounded">
                  No roles assigned
                </span>
              </div>
            </td>

            <td class="px-6 py-5 align-middle text-center">
              <button 
                @click="deleteAppRole(ar.ID)" 
                class="group/btn relative p-2 text-gray-400 hover:text-red-600 transition-colors rounded-xl hover:bg-red-50"
                title="Hapus Akses"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </td>

          </tr>

          <tr v-if="appRoles.length === 0">
            <td colspan="3" class="px-6 py-16 text-center text-gray-400">
              <div class="flex flex-col items-center justify-center gap-3">
                <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-500">Belum ada data akses.</p>
                  <p class="text-xs mt-1">Gunakan form di sebelah kiri untuk menambah akses.</p>
                </div>
              </div>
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
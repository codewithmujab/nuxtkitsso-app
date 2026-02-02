<script setup lang="ts">
definePageMeta({ middleware: 'role-guard', allowedRoles: ['admin'] })

// Gunakan null agar validasi !appRoleData.user_id lebih akurat
const appRoleData = ref({ 
  user_id: null as number | null, 
  client_id: '', 
  roles: [] as string[] 
})

const users = ref<any[]>([])
const clients = ref<any[]>([])
const appRoles = ref<any[]>([])
const newRole = ref('')
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })

// --- LOGIKA FETCH DATA ---
const fetchData = async () => {
  try {
    const [resUsers, resClients, resRoles] = await Promise.all([
      $fetch('http://127.0.0.1:9096/api/admin/users'),
      $fetch('http://127.0.0.1:9096/api/admin/clients'),
      $fetch('http://127.0.0.1:9096/api/admin/app-roles')
    ])
    users.value = resUsers as any[]
    clients.value = resClients as any[]
    appRoles.value = resRoles as any[]
  } catch (e) {
    console.error("Gagal sinkronisasi data ke backend")
  }
}

const addRoleTag = () => {
  const role = newRole.value.trim().toLowerCase()
  if (role && !appRoleData.value.roles.includes(role)) {
    appRoleData.value.roles.push(role)
    newRole.value = ''
  }
}

const saveAppRole = async () => {
  // Validasi diperketat: user_id tidak boleh null, client_id tidak boleh string kosong
  if (appRoleData.value.user_id === null || !appRoleData.value.client_id) {
    statusMsg.value = { type: 'error', text: 'Pilih User & Aplikasi dulu Pak!' }
    return
  }
  
  if (appRoleData.value.roles.length === 0) {
    statusMsg.value = { type: 'error', text: 'Minimal kasih 1 role lah Pak!' }
    return
  }

  isLoading.value = true
  statusMsg.value = { type: '', text: '' }

  try {
    await $fetch('http://127.0.0.1:9096/api/admin/app-roles', { 
      method: 'POST', 
      body: {
        ...appRoleData.value,
        user_id: Number(appRoleData.value.user_id) // Pastikan dikirim sebagai number
      } 
    })
    
    // Reset form
    appRoleData.value = { user_id: null, client_id: '', roles: [] }
    statusMsg.value = { type: 'success', text: 'Akses berhasil disimpan!' }
    fetchData()
  } catch (e: any) { 
    statusMsg.value = { type: 'error', text: 'Gagal simpan: ' + (e.data?.error || 'Server error') }
  } finally { 
    isLoading.value = false 
  }
}

const deleteAppRole = async (id: number) => {
  if (confirm('Cabut akses user ini dari aplikasi?')) {
    await $fetch(`http://127.0.0.1:9096/api/admin/app-roles/${id}`, { method: 'DELETE' })
    fetchData()
  }
}

onMounted(fetchData)
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12 px-6 font-sans">
    <div class="max-w-6xl mx-auto">
      
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">App Permissions</h2>
          <p class="text-gray-500 mt-1">Atur role spesifik user untuk setiap aplikasi di ekosistem SikoCloud.</p>
        </div>
        <div class="flex gap-4">
          <NuxtLink to="/admin-users" class="text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2 rounded-lg transition">
            &larr; Kelola User
          </NuxtLink>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <div class="bg-white p-6 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-6">
            <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span class="w-2 h-6 bg-blue-600 rounded-full"></span>
              Set User Access
            </h3>
            
            <div v-if="statusMsg.text" :class="`mb-5 p-3 rounded-xl text-xs font-bold ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`">
              {{ statusMsg.text }}
            </div>

           <form @submit.prevent="saveAppRole" class="space-y-5">
  
  <div>
    <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">1. Pilih User</label>
    <select v-model="appRoleData.user_id" class="w-full mt-1.5 p-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-500">
      <option :value="null">-- Pilih Pengguna --</option>
      <option v-for="u in users" :key="u.id" :value="u.id">{{ u.nama }}</option>
    </select>
  </div>

  <div>
    <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">2. Pilih Aplikasi</label>
    <select v-model="appRoleData.client_id" class="w-full mt-1.5 p-3 border border-gray-200 rounded-xl bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-500">
      <option value="">-- Pilih Client App --</option>
      <option v-for="c in clients" :key="c.id" :value="c.id">{{ c.name }}</option>
    </select>
  </div>

  <div>
    <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">3. Roles di Aplikasi Ini</label>
    <div class="flex gap-2 mt-1.5">
      <input v-model="newRole" @keydown.enter.prevent="addRoleTag" type="text" placeholder="misal: editor, hrd..." class="flex-1 p-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500" />
      <button type="button" @click="addRoleTag" class="bg-blue-600 text-white px-4 rounded-xl font-bold">+</button>
    </div>
    <div class="flex flex-wrap gap-2 mt-4">
      <span v-for="(r, i) in appRoleData.roles" :key="i" class="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-[11px] font-bold border border-emerald-100 flex items-center gap-2">
        {{ r }} 
        <button type="button" @click="appRoleData.roles.splice(i, 1)" class="hover:text-red-500 text-emerald-300">×</button>
      </span>
    </div>
  </div>

  <button type="submit" :disabled="isLoading" class="w-full bg-gray-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-black transition disabled:opacity-50 mt-4 flex justify-center items-center gap-2">
    <span v-if="isLoading">SAVING...</span>
    <span v-else>ASSIGN ACCESS</span>
  </button>
</form>
          </div>
        </div>

        <div class="lg:col-span-2 text-sm">
          <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table class="w-full text-left border-collapse">
              <thead class="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold border-b">
                <tr>
                  <th class="px-6 py-4">User & App</th>
                  <th class="px-6 py-4">App Specific Roles</th>
                  <th class="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                <tr v-for="ar in appRoles" :key="ar.ID" class="hover:bg-gray-50/50 transition group">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-4">
                      <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl flex items-center justify-center font-bold shadow-sm shadow-blue-100">
                        {{ ar.User?.nama ? ar.User.nama[0] : '?' }}
                      </div>
                      <div>
                        <p class="font-bold text-gray-800 leading-tight text-base">{{ ar.User?.nama || 'Unknown User' }}</p>
                        <p class="text-[10px] font-bold text-blue-500 uppercase mt-1 tracking-wider">{{ ar.Client?.name || ar.ClientID }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex flex-wrap gap-1.5">
                      <span v-for="role in ar.Roles" :key="role" class="bg-white text-gray-600 px-2.5 py-1 rounded-md border border-gray-200 text-[10px] font-bold uppercase shadow-sm">
                        {{ role }}
                      </span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <button @click="deleteAppRole(ar.ID)" class="text-gray-300 hover:text-red-500 p-2 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </td>
                </tr>
                <tr v-if="appRoles.length === 0">
                  <td colspan="3" class="px-6 py-12 text-center text-gray-400 italic">
                    <div class="flex flex-col items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      Belum ada pemetaan role aplikasi.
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
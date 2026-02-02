<script setup lang="ts">
definePageMeta({ middleware: 'role-guard', allowedRoles: ['admin'] })

const userData = ref({ email: '', password: '', nama: '', global_role: [] as string[] })
const users = ref<any[]>([])
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })
const newRole = ref('') // Untuk input role sementara

// --- LOGIKA ---

const fetchUsers = async () => {
  const data = await $fetch('http://127.0.0.1:9096/api/admin/users')
  users.value = data as any[]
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
  try {
    await $fetch('http://127.0.0.1:9096/api/admin/users', { method: 'POST', body: userData.value })
    statusMsg.value = { type: 'success', text: 'User berhasil didaftarkan!' }
    userData.value = { email: '', password: '', nama: '', global_role: [] }
    generatePass()
    fetchUsers()
  } catch (e) {
    statusMsg.value = { type: 'error', text: 'Gagal simpan user. Email mungkin duplikat.' }
  } finally { isLoading.value = false }
}

const deleteUser = async (id: number) => {
  if (confirm('Hapus user ini?')) {
    await $fetch(`http://127.0.0.1:9096/api/admin/users/${id}`, { method: 'DELETE' })
    fetchUsers()
  }
}

onMounted(() => { fetchUsers(); generatePass(); })
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12 px-6">
    <div class="max-w-6xl mx-auto">
      
      <div class="flex justify-between items-end mb-10">
        <div>
          <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">User Management</h2>
          <p class="text-gray-500 mt-1">Kelola akses pengguna global untuk seluruh aplikasi.</p>
        </div>
        <NuxtLink to="/adminsuperx" class="text-sm font-bold text-blue-600 hover:underline">Kelola Client Aplikasi &rarr;</NuxtLink>
              <NuxtLink to="/admin-app-roles" class="text-sm font-bold text-blue-600 hover:underline">Pemberian Role User  &rarr;</NuxtLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-6">
            <h3 class="text-lg font-bold text-gray-800 mb-6">Daftarkan User Baru</h3>
            
            <form @submit.prevent="saveUser" class="space-y-4">
              <div v-if="statusMsg.text" :class="`p-3 rounded-xl text-xs font-bold ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`">
                {{ statusMsg.text }}
              </div>

              <div>
                <label class="text-xs font-bold text-gray-400 uppercase">Nama Lengkap</label>
                <input v-model="userData.nama" type="text" class="w-full mt-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>

              <div>
                <label class="text-xs font-bold text-gray-400 uppercase">Email SSO</label>
                <input v-model="userData.email" type="email" class="w-full mt-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>

              <div>
                <label class="text-xs font-bold text-gray-400 uppercase flex justify-between">
                  Password 
                  <button @click.prevent="generatePass" class="text-blue-600 font-normal">acak ulang</button>
                </label>
                <input v-model="userData.password" type="text" class="w-full mt-1 p-3 border border-gray-200 rounded-xl bg-gray-50 font-mono text-sm" readonly />
              </div>

              <div>
                <label class="text-xs font-bold text-gray-400 uppercase">Global Roles</label>
                <div class="flex gap-2 mt-1">
                  <input v-model="newRole" @keyup.enter="addRole" type="text" placeholder="Tambah role..." class="flex-1 p-3 border border-gray-200 rounded-xl text-sm outline-none" />
                  <button @click.prevent="addRole" class="bg-gray-800 text-white px-4 rounded-xl font-bold">+</button>
                </div>
                <div class="flex flex-wrap gap-2 mt-3">
                  <span v-for="(r, i) in userData.global_role" :key="i" class="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 border border-blue-100">
                    {{ r }} <button @click="removeRole(i)" class="text-red-400 hover:text-red-600">×</button>
                  </span>
                </div>
              </div>

              <button type="submit" :disabled="isLoading" class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-700 transition disabled:opacity-50 mt-4">
                {{ isLoading ? 'MENYIMPAN...' : 'BUAT AKUN USER' }}
              </button>
            </form>
          </div>
        </div>

        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table class="w-full text-left border-collapse">
              <thead class="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th class="px-6 py-4">User</th>
                  <th class="px-6 py-4">Roles</th>
                  <th class="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 text-sm">
                <tr v-for="u in users" :key="u.id" class="hover:bg-gray-50/50">
                  <td class="px-6 py-4">
                    <p class="font-bold text-gray-800">{{ u.nama }}</p>
                    <p class="text-xs text-gray-400">{{ u.email }}</p>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex flex-wrap gap-1">
                      <span v-for="role in u.global_role" :key="role" class="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] font-bold border border-gray-200 uppercase">
                        {{ role }}
                      </span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <button @click="deleteUser(u.id)" class="text-red-400 hover:text-red-600 p-2">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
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
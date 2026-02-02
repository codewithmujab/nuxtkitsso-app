<script setup lang="ts">
definePageMeta({
  middleware: 'role-guard',
  allowedRoles: ['admin'] 
})

const clientData = ref({ id: '', secret: '', name: '', domain: '' })
const clients = ref<any[]>([]) // State untuk menampung daftar client
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })

// --- LOGIKA CRUD ---

// 1. Fungsi Ambil Data (READ)
const fetchClients = async () => {
  try {
    const data = await $fetch('http://127.0.0.1:9096/api/admin/clients')
    clients.value = data as any[]
  } catch (e) {
    console.error("Gagal load clients")
  }
}

// 2. Fungsi Simpan (CREATE)
const registerClient = async () => {
  isLoading.value = true
  statusMsg.value = { type: '', text: '' }
  try {
    await $fetch('http://127.0.0.1:9096/api/admin/clients', {
      method: 'POST',
      body: clientData.value
    })
    statusMsg.value = { type: 'success', text: 'Client berhasil ditambahkan!' }
    // Setelah sukses:
    generateRandomSecret()
    clientData.value = { id: '', secret: '', name: '', domain: '' }
    fetchClients() // Refresh tabel setelah input
    
  } catch (e) {
    statusMsg.value = { type: 'error', text: 'Gagal simpan data.' }
  } finally {
    isLoading.value = false
  }
}

// 3. Fungsi Hapus (DELETE)
const deleteClient = async (id: string) => {
  if (!confirm('Yakin ingin menghapus client ini?')) return
  try {
    await $fetch(`http://127.0.0.1:9096/api/admin/clients/${id}`, { method: 'DELETE' })
    fetchClients() // Refresh tabel
  } catch (e) {
    alert('Gagal menghapus')
  }
}

// Fungsi untuk membuat string acak (Hexadecimal/Alpha-numeric)
const generateRandomSecret = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  clientData.value.secret = result
}

// Load data saat halaman dibuka
onMounted(() => {
  fetchClients()
  generateRandomSecret()
})

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
  alert('Secret disalin ke clipboard!')
}

// showSecretInput
const showSecretInput = ref(false)
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12 px-6 font-sans">
    
    <div class="max-w-5xl mx-auto">
      <div class="mb-10 text-center">
        <div class="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl text-white font-bold text-xl shadow-lg mb-4">NF</div>
        <h2 class="text-3xl font-extrabold text-gray-900 tracking-tight">SuperAdmin Console</h2>
        <p class="text-gray-500 mt-2">Manajemen Client Aplikasi & OAuth2 Credentials</p>
         <NuxtLink to="/admin-users" class="text-sm font-bold text-blue-600 hover:underline">Kelola User Manajement  &rarr;</NuxtLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-1">
          <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-6">
            <h3 class="text-lg font-bold text-gray-800 mb-6">Tambah Client</h3>
            
            <form @submit.prevent="registerClient" class="space-y-4">
              <div v-if="statusMsg.text" :class="`p-3 rounded-lg text-xs font-bold ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`">
                {{ statusMsg.text }}
              </div>

              <div>
                <label class="text-xs font-bold text-gray-500 uppercase">Nama Aplikasi</label>
                <input v-model="clientData.name" placeholder="contoh: Aplikasi Saya" type="text" class="w-full mt-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>

              <div class="grid grid-cols-1 gap-4">
                <div>
                  <label class="text-xs font-bold text-gray-500 uppercase">Client ID</label>
                  <input v-model="clientData.id" placeholder="contoh: client-123" type="text" class="w-full mt-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
               <div>
  <label class="text-xs font-bold text-gray-500 uppercase flex justify-between">
    Client Secret
    <button @click.prevent="generateRandomSecret" class="text-blue-600 hover:text-blue-800 lowercase font-normal">
      generate ulang
    </button>
  </label>
  <div class="relative mt-1">
    <input 
      v-model="clientData.secret" 
      :type="showSecretInput ? 'text' : 'password'" 
      class="w-full p-3 pr-12 border border-gray-200 rounded-xl font-mono text-sm bg-gray-50 focus:bg-white transition" 
      readonly 
    />
    <button 
      @click.prevent="showSecretInput = !showSecretInput"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
      <svg v-if="!showSecretInput" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.882 9.882L5.146 5.147m13.708 13.708L14.122 14.121" />
      </svg>
    </button>
  </div>
</div>
              </div>

              <div>
                <label class="text-xs font-bold text-gray-500 uppercase">Redirect URI</label>
                <input v-model="clientData.domain" placeholder="https://domainanda.com/callback" type="text" class="w-full mt-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <button type="submit" :disabled="isLoading" class="w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition disabled:opacity-50">
                {{ isLoading ? 'Processing...' : 'Simpan Client' }}
              </button>
            </form>
          </div>
        </div>

        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="p-6 border-b border-gray-50 flex justify-between items-center">
              <h3 class="text-lg font-bold text-gray-800">Daftar Aplikasi Terdaftar</h3>
              <span class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">{{ clients.length }} Client</span>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                  <tr>
                    <th class="px-6 py-4">Informasi Aplikasi</th>
                    <th class="px-6 py-4">Credentials</th>
                    <th class="px-6 py-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                  <tr v-for="client in clients" :key="client.ID" class="hover:bg-gray-50/50 transition">
                    <td class="px-6 py-4">
                      <!-- nama celint -->
                        <p class="font-semibold text-gray-800">{{ client.name }}</p>
                      <p class="text-xs text-gray-400 font-mono">{{ client.Domain }}</p>
                    </td>
                   <td class="px-6 py-4">
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-2 group/id cursor-pointer" @click="copyToClipboard(client.ID)">
      <span class="text-[10px] text-gray-400 font-bold uppercase w-12">ID</span>
      <span class="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 group-hover:bg-blue-100 transition">
        {{ client.ID }}
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-gray-300 group-hover/id:text-blue-500 opacity-0 group-hover/id:opacity-100 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
      </svg>
    </div>

    <div class="flex items-center gap-2 group/secret cursor-pointer" @click="copyToClipboard(client.Secret)">
      <span class="text-[10px] text-gray-400 font-bold uppercase w-12">Secret</span>
      <div class="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded border border-gray-200 group-hover:bg-gray-200 transition">
        <span class="text-xs font-mono text-gray-600">
          ••••••••
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-gray-400 group-hover/secret:text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
        </svg>
      </div>
    </div>
  </div>
</td>
                    <td class="px-6 py-4 text-center">
                      <button @click="deleteClient(client.ID)" class="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                  <tr v-if="clients.length === 0">
                    <td colspan="3" class="px-6 py-10 text-center text-gray-400 italic text-sm">Belum ada client terdaftar.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
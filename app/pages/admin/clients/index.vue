<script setup lang="ts">
useHead({
  title: 'Client Manager | PARTNERSHIP MBX',
})

// 1. Integrasi Layout & Security Middleware
definePageMeta({
  layout: 'default', // Menggunakan layout Partnership
  middleware: 'role-guard',
  allowedRoles: ['admin', 'superadmin'] 
})

// 2. Definisi Tipe Data (Sesuai Struct Go Backend)
interface OAuthClient {
  ID: string
  Secret: string
  Domain: string
  name: string // Perhatikan huruf kecil 'n' sesuai JSON tag di Go
}

const config = useRuntimeConfig()
const apiBase = config.public.sso.baseUrl // Ambil URL dari .env

// State
const clientData = ref({ id: '', secret: '', name: '', domain: '' })
const clients = ref<OAuthClient[]>([]) 
const isLoading = ref(false)
const statusMsg = ref({ type: '', text: '' })
const showSecretInput = ref(false)

// --- LOGIKA CRUD ---

// 1. Fungsi Ambil Data (READ)
const fetchClients = async () => {
  try {
    const data = await $fetch<OAuthClient[]>(`${apiBase}/api/admin/clients`)
    clients.value = data
  } catch (e) {
    console.error("Gagal load clients", e)
  }
}

// 2. Fungsi Simpan (CREATE)
const registerClient = async () => {
  isLoading.value = true
  statusMsg.value = { type: '', text: '' }
  
  try {
    await $fetch(`${apiBase}/api/admin/clients`, {
      method: 'POST',
      body: clientData.value
    })
    
    statusMsg.value = { type: 'success', text: 'Aplikasi berhasil didaftarkan!' }
    
    // Reset Form & Generate Secret Baru
    generateRandomSecret()
    clientData.value = { ...clientData.value, id: '', name: '', domain: '' }
    
    // Refresh Table
    fetchClients()
    
  } catch (e: any) {
    statusMsg.value = { type: 'error', text: 'Gagal menyimpan. Pastikan ID unik.' }
  } finally {
    isLoading.value = false
  }
}

// 3. Fungsi Hapus (DELETE)
const deleteClient = async (id: string) => {
  if (!confirm('Hapus akses aplikasi ini? User tidak akan bisa login lagi via aplikasi ini.')) return
  try {
    await $fetch(`${apiBase}/api/admin/clients/${id}`, { method: 'DELETE' })
    fetchClients() 
  } catch (e) {
    alert('Gagal menghapus data')
  }
}

// Helper: Generate Random String
const generateRandomSecret = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  clientData.value.secret = result
}

// Helper: Copy Text
const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
  // Simple toast replacement
  const originalText = statusMsg.value.text
  statusMsg.value = { type: 'success', text: 'Disalin ke clipboard!' }
  setTimeout(() => { statusMsg.value.text = originalText }, 2000)
}

// Init Data
onMounted(() => {
  fetchClients()
  generateRandomSecret()
})
</script>

<template>
  <div class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans text-gray-800">

    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <NuxtLink to="/dashboard" class="hover:text-blue-600 transition">Dashboard</NuxtLink>
          <span>/</span>
          <span class="text-gray-800 font-semibold">Client Manager</span>
        </div>
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
          <div class="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
          </div>
          Manajemen Aplikasi SSO
        </h1>
        <p class="text-gray-500 mt-2">
          Kelola kunci API (Client ID & Secret) untuk aplikasi mitra sekolah/kampus.
        </p>
      </div>

      <NuxtLink to="/admin/users" class="group flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:border-blue-300 hover:text-blue-600 shadow-sm transition-all">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        Kelola User & Role &rarr;
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      <div class="lg:col-span-1">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-800">Tambah Client Baru</h3>
            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          </div>
          
          <form @submit.prevent="registerClient" class="space-y-5">
            
            <transition name="fade">
              <div v-if="statusMsg.text" :class="`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${statusMsg.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`">
                <span class="text-lg">{{ statusMsg.type === 'success' ? '✅' : '⚠️' }}</span>
                {{ statusMsg.text }}
              </div>
            </transition>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Nama Aplikasi</label>
              <input v-model="clientData.name" placeholder="cth: Portal Akademik" type="text" class="w-full mt-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-800" required />
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Client ID (Unique)</label>
              <input v-model="clientData.id" placeholder="cth: portal-akademik-nf" type="text" class="w-full mt-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm text-blue-600" required />
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Client Secret</label>
                <button @click.prevent="generateRandomSecret" class="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded hover:bg-blue-100 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  GENERATE
                </button>
              </div>
              <div class="relative">
                <input 
                  v-model="clientData.secret" 
                  :type="showSecretInput ? 'text' : 'password'" 
                  class="w-full px-4 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm text-gray-600 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  readonly 
                />
                <button 
                  @click.prevent="showSecretInput = !showSecretInput"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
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

            <div>
              <label class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Redirect URI (Callback)</label>
              <input v-model="clientData.domain" placeholder="https://app.sekolah.id/login" type="url" class="w-full mt-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-800" required />
            </div>

            <button type="submit" :disabled="isLoading" class="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2">
              <svg v-if="isLoading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              {{ isLoading ? 'Menyimpan...' : 'Simpan Kredensial' }}
            </button>
          </form>
        </div>
      </div>

      <div class="lg:col-span-2">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
            <h3 class="text-lg font-bold text-gray-800">Aplikasi Terdaftar</h3>
            <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">{{ clients.length }} Active</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th class="px-6 py-4">Detail Aplikasi</th>
                  <th class="px-6 py-4">Kredensial (Klik untuk Salin)</th>
                  <th class="px-6 py-4 text-center">Opsi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                <tr v-for="client in clients" :key="client.ID" class="hover:bg-blue-50/30 transition group">
                  
                  <td class="px-6 py-5 align-top">
                    <p class="font-bold text-gray-800 text-sm mb-1">{{ client.name }}</p>
                    <div class="flex items-center gap-1 text-xs text-gray-500 font-mono bg-gray-100 px-2 py-0.5 rounded w-fit">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                      {{ client.Domain }}
                    </div>
                  </td>

                  <td class="px-6 py-5 align-top space-y-3">
                    <div @click="copyToClipboard(client.ID)" class="cursor-pointer group/item">
                       <p class="text-[10px] font-bold text-gray-400 uppercase mb-0.5 flex justify-between">
                         Client ID
                         <span class="opacity-0 group-hover/item:opacity-100 text-blue-500 transition-opacity">Copy</span>
                       </p>
                       <div class="bg-blue-50 border border-blue-100 text-blue-700 font-mono text-xs px-2 py-1.5 rounded-lg break-all group-hover/item:bg-blue-100 transition">
                         {{ client.ID }}
                       </div>
                    </div>

                    <div @click="copyToClipboard(client.Secret)" class="cursor-pointer group/item">
                       <p class="text-[10px] font-bold text-gray-400 uppercase mb-0.5 flex justify-between">
                         Client Secret
                         <span class="opacity-0 group-hover/item:opacity-100 text-blue-500 transition-opacity">Copy</span>
                       </p>
                       <div class="bg-gray-100 border border-gray-200 text-gray-600 font-mono text-xs px-2 py-1.5 rounded-lg flex items-center justify-between group-hover/item:bg-gray-200 transition">
                         <span>•••••••••••••••••••••</span>
                         <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                       </div>
                    </div>
                  </td>

                  <td class="px-6 py-5 align-middle text-center">
                    <button @click="deleteClient(client.ID)" class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus Akses">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>

                <tr v-if="clients.length === 0">
                  <td colspan="3" class="px-6 py-12 text-center">
                     <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                     </div>
                     <p class="text-gray-500 font-medium">Belum ada aplikasi mitra.</p>
                     <p class="text-xs text-gray-400 mt-1">Silakan daftarkan client baru di formulir sebelah kiri.</p>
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
/* Smooth transition for list updates */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
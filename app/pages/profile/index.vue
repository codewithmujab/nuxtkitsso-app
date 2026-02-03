<script setup lang="ts">
useHead({
  title: 'Profile | PARTNERSHIP MBX',
})

// 1. Integrasi Layout & Middleware
definePageMeta({
  layout: 'default',
  middleware: 'role-guard' // Hanya user login yang bisa akses
})

// 2. Data Session
const { data, signOut } = useAuth()
const user = computed(() => data.value as any)

// 3. State UI
const isUpdating = ref(false)
const activeTab = ref('info') // Tab aktif: 'info', 'security', 'logs'

// 4. Helper Initials (Safe Version)
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
})

// 5. Logic Update
const handleUpdateProfile = () => {
  isUpdating.value = true
  
  // Simulasi Update ke Backend
  setTimeout(() => {
    isUpdating.value = false
    alert("Data profil berhasil diperbarui! (Simulasi)")
  }, 1500)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 font-sans pb-20">
    
    <div class="bg-gradient-to-r from-blue-600 to-indigo-700 h-48 w-full relative">
      <div class="absolute inset-0 bg-black/10"></div>
    </div>

    <main class="max-w-5xl mx-auto -mt-24 px-4 sm:px-6 relative z-10">
      
      <div class="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        
        <div class="p-8 border-b border-gray-50 flex flex-col md:flex-row items-center md:items-end gap-6 pb-8">
          
          <div class="relative">
            <div class="w-28 h-28 rounded-2xl bg-white p-1 shadow-lg -mt-14 md:-mt-0">
               <div class="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center text-4xl font-bold text-white uppercase tracking-wider">
                 {{ userInitials }}
               </div>
            </div>
            <div class="absolute bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
          </div>

          <div class="text-center md:text-left flex-1 mb-2">
            <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">{{ user?.name }}</h1>
            <p class="text-gray-500 font-medium">{{ user?.email }}</p>
            
            <div class="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
              <span v-for="role in user?.roles" :key="role" class="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-xs font-bold uppercase tracking-wide">
                {{ role }}
              </span>
              <span v-if="!user?.roles?.length" class="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs font-bold">MEMBER</span>
            </div>
          </div>

          <div class="flex gap-3 mt-4 md:mt-0">
            <NuxtLink to="/dashboard" class="px-4 py-2 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl text-sm hover:bg-gray-50 hover:text-blue-600 transition shadow-sm">
              Dashboard
            </NuxtLink>
            <button class="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
              Edit Foto
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
          
          <div class="md:col-span-1 bg-gray-50/50 p-6 border-r border-gray-100 space-y-2">
            <button 
              @click="activeTab = 'info'"
              :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'info' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              Data Diri
            </button>
            <button 
              @click="activeTab = 'security'"
              :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'security' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Keamanan
            </button>
            <button 
              @click="activeTab = 'logs'"
              :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'logs' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Aktivitas
            </button>
          </div>

          <div class="md:col-span-3 p-8">
            
            <div v-if="activeTab === 'info'" class="space-y-6 animate-fade-in">
              <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-gray-800">Informasi Personal</h3>
                <span class="text-xs text-green-600 bg-green-50 px-2 py-1 rounded font-bold border border-green-100">Terverifikasi</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
                  <input 
                    type="text" 
                    v-model="user.name"
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition font-medium text-gray-800"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Email (Read-Only)</label>
                  <input 
                    type="email" 
                    :value="user.email"
                    disabled
                    class="w-full px-4 py-3 bg-gray-100 border border-gray-200 text-gray-500 rounded-xl cursor-not-allowed font-mono text-sm"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">No. Telepon</label>
                  <input 
                    type="text" 
                    placeholder="+62 8..."
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Divisi / Unit</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: IT Development"
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  />
                </div>
              </div>

              <div class="pt-6 border-t border-gray-50 flex justify-end">
                <button 
                  @click="handleUpdateProfile"
                  :disabled="isUpdating"
                  class="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all disabled:opacity-70 flex items-center gap-2"
                >
                  <svg v-if="isUpdating" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  {{ isUpdating ? 'Menyimpan...' : 'Simpan Perubahan' }}
                </button>
              </div>
            </div>

            <div v-if="activeTab === 'security'" class="space-y-6 animate-fade-in text-center py-10">
              <div class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 class="text-lg font-bold text-gray-800">Manajemen Password SSO</h3>
              <p class="text-gray-500 max-w-sm mx-auto mb-6">Untuk alasan keamanan, perubahan password hanya dapat dilakukan melalui portal Admin Pusat atau link reset email.</p>
              <button class="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-xl font-bold hover:bg-gray-50 transition">Request Reset Password</button>
            </div>

            <div v-if="activeTab === 'logs'" class="space-y-4 animate-fade-in">
              <h3 class="text-lg font-bold text-gray-800 mb-4">Riwayat Login Terakhir</h3>
              <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                 <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                       <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                       <p class="text-sm font-bold text-gray-800">Login Berhasil</p>
                       <p class="text-xs text-gray-500">Chrome on Windows • 10.20.1.5</p>
                    </div>
                 </div>
                 <span class="text-xs font-bold text-gray-400">Baru saja</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div class="mt-8 text-center">
        <p class="text-xs text-gray-400 font-medium">Account ID: #{{ user?.id }} • Terdaftar di KabarNF SSO System</p>
      </div>

    </main>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
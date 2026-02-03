<script setup lang="ts">
// 1. Setup & Config
definePageMeta({ layout: 'default', middleware: 'role-guard' })
const config = useRuntimeConfig()
const appName = config.public.appName || 'Application'

useHead({ title: `My Profile | ${appName}` })

// 2. Data Session
const { data } = useAuth()
const user = computed(() => data.value as any)

// 3. State UI
const isUpdating = ref(false)
const activeTab = ref('info') 

// 4. Helper Initials
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
})

// 5. Logic Update
const handleUpdateProfile = () => {
  isUpdating.value = true
  setTimeout(() => {
    isUpdating.value = false
    alert("Profil berhasil diperbarui (Simulasi)")
  }, 1000)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 font-sans pb-20">
    
    <div class="h-48 w-full relative overflow-hidden bg-gray-900">
      <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-90"></div>
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
    </div>

    <main class="max-w-5xl mx-auto -mt-24 px-4 sm:px-6 relative z-10">
      
      <div class="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        
        <div class="p-8 border-b border-gray-50 flex flex-col md:flex-row items-center md:items-end gap-6 pb-8">
          
          <div class="relative group cursor-pointer">
            <div class="w-28 h-28 rounded-2xl bg-white p-1 shadow-lg -mt-14 md:-mt-0 transition-transform group-hover:scale-105">
               <div class="w-full h-full bg-gradient-to-br from-gray-800 to-black rounded-xl flex items-center justify-center text-4xl font-bold text-white uppercase tracking-wider">
                 {{ userInitials }}
               </div>
            </div>
            <div class="absolute bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
          </div>

          <div class="text-center md:text-left flex-1 mb-2">
            <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">{{ user?.name }}</h1>
            <p class="text-gray-500 font-medium">{{ user?.email }}</p>
            
            <div class="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
              <span v-for="role in user?.roles" :key="role" class="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                {{ role }}
              </span>
              <span v-if="!user?.roles?.length" class="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs font-bold">MEMBER</span>
            </div>
          </div>

          <div class="flex gap-3 mt-4 md:mt-0">
            <NuxtLink to="/dashboard" class="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-50 hover:text-blue-600 transition shadow-sm">
              &larr; Dashboard
            </NuxtLink>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 min-h-[450px]">
          
          <div class="md:col-span-1 bg-gray-50/50 p-4 border-r border-gray-100 space-y-1">
            <button @click="activeTab = 'info'" :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'info' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-100' : 'text-gray-500 hover:bg-gray-100'}`">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              Data Diri
            </button>
            <button @click="activeTab = 'security'" :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'security' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-100' : 'text-gray-500 hover:bg-gray-100'}`">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Keamanan
            </button>
            <button @click="activeTab = 'logs'" :class="`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition flex items-center gap-3 ${activeTab === 'logs' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-100' : 'text-gray-500 hover:bg-gray-100'}`">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Aktivitas
            </button>
          </div>

          <div class="md:col-span-3 p-8">
            
            <transition name="fade" mode="out-in">
              <div v-if="activeTab === 'info'" key="info" class="space-y-6">
                <div class="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <h3 class="text-lg font-bold text-gray-800">Informasi Personal</h3>
                  <span class="text-[10px] uppercase tracking-widest text-green-600 bg-green-50 px-2 py-1 rounded font-bold border border-green-100">SSO Verified</span>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
                    <input type="text" v-model="user.name" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition font-medium text-gray-800" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Email (SSO)</label>
                    <input type="email" :value="user.email" disabled class="w-full px-4 py-3 bg-gray-100 border border-gray-200 text-gray-500 rounded-xl cursor-not-allowed font-mono text-sm" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Nomor Ponsel</label>
                    <input type="text" placeholder="+62..." class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Divisi / Unit</label>
                    <input type="text" placeholder="Department" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" />
                  </div>
                </div>

                <div class="pt-6 flex justify-end">
                  <button @click="handleUpdateProfile" :disabled="isUpdating" class="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 flex items-center gap-2">
                    <span v-if="isUpdating" class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    {{ isUpdating ? 'Menyimpan...' : 'Simpan Perubahan' }}
                  </button>
                </div>
              </div>

              <div v-else-if="activeTab === 'security'" key="security" class="text-center py-12">
                <div class="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5 animate-pulse">
                   <svg class="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">Keamanan Akun SSO</h3>
                <p class="text-gray-500 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
                  Akun Anda dikelola secara terpusat. Untuk mengubah kata sandi, silakan gunakan portal admin SSO atau link reset di bawah.
                </p>
                <button class="bg-white border-2 border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-bold hover:border-gray-300 hover:bg-gray-50 transition shadow-sm">
                  Kirim Link Reset Password
                </button>
              </div>

              <div v-else-if="activeTab === 'logs'" key="logs" class="space-y-4">
                <h3 class="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">Riwayat Login</h3>
                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-white hover:shadow-md transition">
                   <div class="flex items-center gap-4">
                      <div class="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                         <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <div>
                         <p class="text-sm font-bold text-gray-800">Login Berhasil via SSO</p>
                         <p class="text-xs text-gray-500 font-mono mt-0.5">Chrome (Windows 11) • IP: 192.168.1.10</p>
                      </div>
                   </div>
                   <span class="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Baru Saja</span>
                </div>
              </div>
            </transition>

          </div>
        </div>
      </div>

      <div class="mt-8 text-center text-xs text-gray-400 font-medium">
        <p>User ID: #{{ user?.id }} • Terhubung ke {{ appName }}</p>
      </div>

    </main>
  </div>
</template>

<style scoped>
/* Transisi Halus Antar Tab */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
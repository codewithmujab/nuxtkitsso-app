<script setup lang="ts">
// 1. Ambil data session
const { data, signOut } = useAuth()
const user = computed(() => data.value as any)

// 2. State untuk UI (Misal untuk toggle tab atau loading)
const isUpdating = ref(false)

// 3. Helper Inisial (Sama seperti dashboard)
const userInitials = computed(() => {
  const name = user.value?.name || 'User'
  return name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
})

// 4. Simulasi Update Profile
const handleUpdateProfile = () => {
  isUpdating.value = true
  // Di sini nanti Bapak bisa panggil API Go: config.DB.Save(&user)
  setTimeout(() => {
    isUpdating.value = false
    alert("Profil berhasil diperbarui secara lokal!")
  }, 1000)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-12">
    <div class="bg-blue-600 h-32 w-full"></div>

    <main class="max-w-4xl mx-auto -mt-16 px-4">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        
        <div class="p-8 border-b border-gray-100 flex flex-col md:flex-row items-center gap-6">
          <div class="w-24 h-24 rounded-full bg-gray-800 text-white flex items-center justify-center text-3xl font-bold shadow-xl border-4 border-white">
            {{ userInitials }}
          </div>
          <div class="text-center md:text-left flex-1">
            <h1 class="text-2xl font-bold text-gray-800">{{ user?.name }}</h1>
            <p class="text-gray-500">{{ user?.email }}</p>
            <div class="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              <span v-for="role in user?.roles" :key="role" class="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded text-xs font-bold uppercase">
                {{ role }}
              </span>
            </div>
          </div>
          <NuxtLink to="/" class="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Dashboard
          </NuxtLink>
        </div>

        <div class="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div class="space-y-1">
            <button class="w-full text-left px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold text-sm">Informasi Personal</button>
            <button class="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Keamanan & Password</button>
            <button class="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Riwayat Login (SSO)</button>
          </div>

          <div class="md:col-span-2 space-y-6">
            <div class="grid grid-cols-1 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1">Nama Lengkap</label>
                <input 
                  type="text" 
                  v-model="user.name"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1">Alamat Email</label>
                <input 
                  type="email" 
                  :value="user.email"
                  disabled
                  class="w-full px-4 py-2 border border-gray-200 bg-gray-50 text-gray-500 rounded-lg cursor-not-allowed"
                />
                <p class="text-xs text-gray-400 mt-1 italic">Email utama tidak dapat diubah (SSO Policy).</p>
              </div>
            </div>

            <hr class="border-gray-100" />

            <div class="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
              <div class="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 class="text-sm font-bold text-yellow-800">Verifikasi Akun</h4>
                  <p class="text-xs text-yellow-700">Akun Anda terhubung dengan sistem KabarNF SSO.</p>
                </div>
              </div>
            </div>

            <div class="flex justify-end gap-3 pt-4">
              <button 
                @click="handleUpdateProfile"
                :disabled="isUpdating"
                class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-bold shadow-md transition-all disabled:opacity-50"
              >
                {{ isUpdating ? 'Menyimpan...' : 'Simpan Perubahan' }}
              </button>
            </div>
          </div>

        </div>
      </div>

      <div class="mt-8 text-center text-gray-400 text-xs">
        <p>Terdaftar sejak: {{ new Date().toLocaleDateString('id-ID') }}</p>
        <p class="mt-1">SikoCloud HRIS Framework v2.0</p>
      </div>
    </main>
  </div>
</template>
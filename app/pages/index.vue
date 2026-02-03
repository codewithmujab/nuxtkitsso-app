<script setup lang="ts">
// title
useHead({
  title: 'Selamat Datang | PARTNERSHIP MBX',
})

// Menggunakan layout 'default' yang baru kita buat
definePageMeta({
  layout: 'default',
  auth: false 
})

const { status, data } = useAuth()

// Helper aman ambil nama
const firstName = computed(() => {
  const user = data.value as any
  if (user && user.name) {
    return user.name.split(' ')[0]
  }
  return 'Partner'
})
</script>

<template>
  <div class="relative overflow-hidden">
    
    <div class="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div class="absolute top-0 -right-4 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center">
      
      <span class="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full mb-8 shadow-sm">
        <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
        Sistem Kemitraan Terpadu v2.0
      </span>

      <h1 class="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-[1.1]">
        Kolaborasi Tanpa Batas <br>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
          Sekolah & Industri
        </span>
      </h1>

      <p class="text-lg md:text-xl text-gray-500 mb-10 max-w-3xl mx-auto leading-relaxed">
        Platform digital untuk menjembatani kerjasama antara Sekolah, Kampus, dan Mitra Industri. 
        Kelola MoU, Magang, dan Event Pendidikan dalam satu ekosistem yang terintegrasi dengan SSO Nurul Fikri.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
        
        <div v-if="status === 'authenticated'" class="animate-fade-in">
          <div class="flex flex-col items-center gap-3">
             <p class="text-sm text-gray-500">Selamat datang kembali, <strong class="text-gray-800">{{ firstName }}</strong>!</p>
             <NuxtLink 
              to="/dashboard" 
              class="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5"
            >
              Akses Dashboard Mitra
              <svg class="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </NuxtLink>
          </div>
        </div>

        <div v-else class="flex flex-col sm:flex-row gap-4">
          <NuxtLink 
            to="/login"
            class="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-gray-900 rounded-full hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5"
          >
            Mulai Kerjasama
          </NuxtLink>
          
          <a href="#" class="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-gray-700 transition-all duration-200 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300">
            Pelajari Prosedur
          </a>
        </div>

      </div>

      <div class="mt-20 pt-10 border-t border-gray-100 w-full">
        <p class="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Dipercaya oleh Instansi Pendidikan</p>
        <div class="flex justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           <div class="h-8 w-24 bg-gray-200 rounded"></div>
           <div class="h-8 w-24 bg-gray-200 rounded"></div>
           <div class="h-8 w-24 bg-gray-200 rounded"></div>
           <div class="h-8 w-24 bg-gray-200 rounded"></div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Animasi tambahan */
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
.animate-blob {
  animation: blob 7s infinite;
}
.animation-delay-2000 {
  animation-delay: 2s;
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
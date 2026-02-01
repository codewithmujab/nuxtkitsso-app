<script setup lang="ts">
// 1. Matikan Middleware Auth agar halaman ini bisa diakses PUBLIK
definePageMeta({
  auth: false 
})

const { status, data } = useAuth()
const config = useRuntimeConfig()

// Helper untuk mengambil nama depan saja
const firstName = computed(() => {
  if (data.value && (data.value as any).name) {
    return (data.value as any).name.split(' ')[0]
  }
  return 'User'
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col font-sans">
    
    <nav class="flex justify-between items-center px-8 py-6 w-full max-w-7xl mx-auto">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          K
        </div>
        <span class="text-xl font-bold text-gray-800 tracking-tight">KabarNF</span>
      </div>
      
      <div v-if="status === 'unauthenticated'">
        <NuxtLink 
          to="/login" 
          class="text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
        >
          Masuk Akun
        </NuxtLink>
      </div>
    </nav>

    <main class="flex-grow flex flex-col items-center justify-center text-center px-4 -mt-10">
      
      <span class="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-6 border border-blue-200">
        Versi 2.0 Kini Tersedia 🚀
      </span>

      <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
        Platform Manajemen <br>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Konten Terintegrasi
        </span>
      </h1>

      <p class="text-lg text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
        Kelola berita, artikel, dan kontributor dalam satu pintu. 
        Terhubung langsung dengan Single Sign-On (SSO) Nurul Fikri yang aman dan cepat.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 w-full justify-center">
        
        <div v-if="status === 'authenticated'" class="animate-fade-in-up">
          <p class="text-sm text-gray-500 mb-3">Halo kembali, <strong>{{ firstName }}</strong>!</p>
          <NuxtLink 
            to="/dashboard" 
            class="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all duration-200 bg-blue-600 border border-transparent rounded-full hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
          >
            Buka Dashboard Saya
            <svg class="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
          </NuxtLink>
        </div>

        <div v-else class="flex flex-col sm:flex-row gap-4">
          <NuxtLink 
            to="/login"
            class="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all duration-200 bg-gray-900 border border-transparent rounded-full hover:bg-gray-700 hover:shadow-lg focus:outline-none"
          >
            Login dengan SSO
          </NuxtLink>
          
          <a href="#" class="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-gray-700 transition-all duration-200 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300 focus:outline-none">
            Pelajari Lebih Lanjut
          </a>
        </div>

      </div>
    </main>

    <footer class="py-6 text-center text-sm text-gray-400">
      &copy; 2026 Tim IT KabarNF. All rights reserved.
    </footer>

  </div>
</template>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
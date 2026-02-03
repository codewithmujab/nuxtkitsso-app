<script setup lang="ts">
// Matikan layout default agar fokus di pesan error
definePageMeta({
  layout: false 
})

const goBack = () => {
  return navigateTo('/dashboard')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 font-sans relative overflow-hidden">
    
    <div class="absolute top-1/4 -left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div class="absolute bottom-1/4 -right-10 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

    <div class="relative bg-white p-10 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full text-center transition-all duration-300 hover:shadow-2xl">
      
      <div class="relative w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <div class="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-75"></div>
        
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-red-500 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>

      <h1 class="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
        Akses Dibatasi
      </h1>
      
      <p class="text-gray-500 mb-8 leading-relaxed text-sm">
        Mohon maaf, akun Anda tidak memiliki izin 
        <span class="font-bold text-gray-700 bg-gray-100 px-1 rounded">(Role)</span> 
        yang sesuai untuk mengakses halaman ini.
      </p>

      <div class="flex flex-col gap-3">
        <button 
          @click="goBack" 
          class="w-full bg-gray-900 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-black transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali ke Dashboard
        </button>
        
        <NuxtLink 
          to="/login" 
          class="w-full bg-white text-gray-600 font-bold py-3.5 px-6 rounded-xl border border-gray-200 hover:bg-gray-50 hover:text-blue-600 transition-colors"
        >
          Ganti Akun
        </NuxtLink>
      </div>

    </div>

    <div class="mt-8 text-center opacity-60">
      <div class="flex items-center justify-center gap-2 mb-2">
        <div class="w-6 h-6 bg-blue-600 rounded text-white font-bold flex items-center justify-center text-xs">P</div>
        <span class="font-bold text-gray-500 text-sm tracking-tight">Partnership<span class="text-blue-600">NF</span></span>
      </div>
      <p class="text-[10px] text-gray-400 uppercase tracking-widest">
        &copy; {{ new Date().getFullYear() }} Security System
      </p>
    </div>

  </div>
</template>

<style scoped>
/* Animasi Blob Background */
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
</style>
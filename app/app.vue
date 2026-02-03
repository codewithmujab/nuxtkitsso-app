<script setup lang="ts">
const nuxtApp = useNuxtApp()
const isLoading = ref(false)

// Hook untuk mendeteksi navigasi
nuxtApp.hook('page:start', () => {
  isLoading.value = true
})

nuxtApp.hook('page:finish', () => {
  // Sedikit delay agar transisi tidak terlalu "kedip" jika load cepat
  setTimeout(() => {
    isLoading.value = false
  }, 300) 
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#2563eb" :height="3" />

    <Transition name="fade">
      <div v-if="isLoading" class="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/20 backdrop-blur-sm">
        
        <div class="bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 min-w-[200px] animate-bounce-small">
          <div class="relative w-12 h-12">
            <div class="absolute inset-0 rounded-full border-4 border-gray-100"></div>
            <div class="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
          </div>
          
          <div class="text-center">
            <h3 class="text-sm font-bold text-gray-800">Memuat...</h3>
            <p class="text-[10px] text-gray-500 font-medium">Mohon tunggu sebentar</p>
          </div>
        </div>

      </div>
    </Transition>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style scoped>
/* Transisi Fade untuk Overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Animasi Muncul Card */
@keyframes bounceSmall {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
.animate-bounce-small {
  animation: bounceSmall 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
</style>
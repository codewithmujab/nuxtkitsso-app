<script setup lang="ts">

definePageMeta({ layout: 'default', auth: false })
useHead({ title: 'Welcome | SSO Starter Kit' })

const { status, data } = useAuth()
// Logic ambil nama depan (One-liner safe check)
const userName = computed(() => (data.value as any)?.name?.split(' ')[0] || 'Partner')
</script>

<template>
  <div class="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden bg-white">
    
    <div class="absolute -top-20 -left-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
    <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

    <div class="relative max-w-4xl mx-auto px-4 text-center z-10">
      
      <span class="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full mb-6 border border-blue-100">
        <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
        SSO Starter Kit v1.0
      </span>

      <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Bangun Aplikasi Lebih Cepat <br>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Dengan Satu Pintu Masuk
        </span>
      </h1>

      <p class="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
        Template dasar aplikasi yang terintegrasi langsung dengan Single Sign-On. 
        Fokus pada fitur bisnis Anda, biarkan kami menangani keamanan otentikasi.
      </p>

      <div class="flex flex-col sm:flex-row gap-3 justify-center items-center">
        
        <div v-if="status === 'authenticated'" class="flex flex-col items-center gap-3 animate-pulse">
           <NuxtLink to="/dashboard" class="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-1">
             Buka Dashboard {{ userName }} &rarr;
           </NuxtLink>
        </div>

        <div v-else class="flex gap-3">
          <NuxtLink to="/login" class="px-8 py-3 bg-gray-900 hover:bg-black text-white font-bold rounded-full shadow-lg transition-all hover:-translate-y-1">
            Login SSO
          </NuxtLink>
          <a href="#" class="px-8 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-50 transition-colors">
            Dokumentasi
          </a>
        </div>

      </div>

    </div>
  </div>
</template>
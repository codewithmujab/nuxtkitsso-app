<script setup lang="ts">
definePageMeta({ layout: false })
const config = useRuntimeConfig()

// Ambil identitas aplikasi dari config (Biar dinamis)
const appName = computed(() => config.public.appName || 'System')
const appInitial = computed(() => appName.value.charAt(0).toUpperCase())
</script>

<template>
  <div class="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-50 px-4 font-sans text-center">
    
    <div class="absolute -left-10 top-1/4 h-72 w-72 animate-pulse rounded-full bg-blue-100 blur-3xl opacity-40 mix-blend-multiply"></div>
    <div class="absolute -right-10 bottom-1/4 h-72 w-72 animate-pulse rounded-full bg-red-100 blur-3xl opacity-40 mix-blend-multiply delay-700"></div>

    <div class="relative z-10 w-full max-w-md rounded-3xl border border-gray-100 bg-white p-10 shadow-xl transition-all hover:shadow-2xl">
      
      <div class="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
        <div class="absolute h-20 w-20 animate-ping rounded-full bg-red-100 opacity-75"></div>
        <svg xmlns="http://www.w3.org/2000/svg" class="relative z-10 h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>

      <h1 class="mb-3 text-3xl font-extrabold tracking-tight text-gray-900">Akses Dibatasi</h1>
      
      <p class="mb-8 text-sm leading-relaxed text-gray-500">
        Mohon maaf, akun Anda tidak memiliki izin 
        <span class="rounded bg-gray-100 px-1 font-bold text-gray-700">(Role)</span> 
        yang sesuai untuk mengakses halaman ini.
      </p>

      <div class="flex flex-col gap-3">
        <button @click="navigateTo('/dashboard')" class="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3.5 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-black">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali ke Dashboard
        </button>
        
        <NuxtLink to="/login" class="w-full rounded-xl border border-gray-200 bg-white px-6 py-3.5 font-bold text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-600">
          Ganti Akun
        </NuxtLink>
      </div>
    </div>

    <div class="mt-8 flex flex-col items-center opacity-60">
      <div class="mb-2 flex items-center gap-2">
        <div class="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-xs font-bold text-white">{{ appInitial }}</div>
        <span class="text-sm font-bold tracking-tight text-gray-500">{{ appName }}</span>
      </div>
      <p class="text-[10px] uppercase tracking-widest text-gray-400">
        &copy; {{ new Date().getFullYear() }} Security System
      </p>
    </div>

  </div>
</template>
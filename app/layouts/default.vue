<script setup lang="ts">
const { status } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
    
    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          
          <div class="flex items-center gap-2 cursor-pointer" @click="navigateTo('/')">
            <div class="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
              P
            </div>
            <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              Partnership<span class="text-blue-600">NF</span>
            </span>
          </div>
          
          <div v-if="status === 'unauthenticated'">
            <NuxtLink 
              to="/login" 
              class="text-sm font-semibold text-gray-600 hover:text-blue-600 transition px-4 py-2 rounded-full hover:bg-blue-50"
            >
              Masuk Akun
            </NuxtLink>
          </div>
          
          <div v-else class="hidden md:flex items-center gap-4">
            <NuxtLink to="/dashboard" class="text-sm font-medium text-gray-600 hover:text-blue-600">Dashboard</NuxtLink>
            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs border border-blue-200">
              User
            </div>
          </div>

        </div>
      </div>
    </nav>

    <main class="flex-grow">
      <slot />
    </main>

    <footer class="bg-white border-t border-gray-100 py-8">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-sm text-gray-400">
          &copy; 2026 Partnership Nurul Fikri. Membangun Sinergi Pendidikan.
        </p>
      </div>
    </footer>

  </div>
</template>
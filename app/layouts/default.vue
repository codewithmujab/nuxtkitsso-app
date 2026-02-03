<script setup lang="ts">
const { status } = useAuth()
const config = useRuntimeConfig()

// 1. Ambil Nama App dari Config (Default: SikoCloud App)
const appName = computed(() => config.public.appName as string)

// 2. Ambil Huruf Depan untuk Logo (Misal: "Koperasi" -> "K")
const appInitial = computed(() => appName.value.charAt(0).toUpperCase())
</script>

<template>
  <div class="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
    
    <header class="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-md transition-transform group-hover:scale-105">
            {{ appInitial }}
          </div>
          <span class="text-xl font-bold tracking-tight text-gray-900">
            {{ appName }}
          </span>
        </NuxtLink>

        <div class="flex items-center gap-4">
          <template v-if="status === 'unauthenticated'">
            <NuxtLink to="/login" class="rounded-full px-5 py-2 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition">
              Masuk
            </NuxtLink>
            <NuxtLink to="/login" class="hidden sm:block rounded-full bg-gray-900 px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-black transition hover:-translate-y-0.5">
              Get Started
            </NuxtLink>
          </template>

          <template v-else>
            <NuxtLink to="/dashboard" class="text-sm font-medium text-gray-600 hover:text-blue-600 transition">
              Dashboard
            </NuxtLink>
            <NuxtLink to="/profile" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-xs font-bold text-gray-600 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm transition">
              ME
            </NuxtLink>
          </template>
        </div>

      </div>
    </header>

    <main class="flex-grow">
      <slot />
    </main>

    <footer class="border-t border-gray-100 bg-white py-8 text-center">
      <p class="text-xs font-medium uppercase tracking-widest text-gray-400">
        &copy; {{ new Date().getFullYear() }} {{ appName }}. Powered by Bimbel Nurul Fikri SSO.
      </p>
    </footer>

  </div>
</template>
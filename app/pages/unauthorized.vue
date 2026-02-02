<template>
  <div class="h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
    <div class="bg-white p-8 rounded-2xl shadow-xl max-w-md border-t-4 border-red-500">
      <div class="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h1 class="text-2xl font-bold text-gray-800 mb-2">Akses Ditolak! ✋</h1>
      <p class="text-gray-500 mb-6">
        Maaf, akun Anda tidak memiliki izin (Role) untuk mengakses halaman ini.
      </p>
      <NuxtLink to="/" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
        Kembali ke Dashboard
      </NuxtLink>
    </div>
  </div>
</template>
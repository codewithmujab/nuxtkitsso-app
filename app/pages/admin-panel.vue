<script setup lang="ts">
definePageMeta({
  // Panggil middleware yang kita buat tadi
  middleware: 'role-guard',
  // Tentukan role apa yang boleh masuk
  allowedRoles: ['admin'] 
})
</script>

<template>
  <div class="p-10 bg-purple-50 min-h-screen">
    <h1 class="text-3xl font-bold text-purple-800">🕵️‍♂️ Admin Secret Panel</h1>
    <p class="mt-4 text-gray-700">
      Halaman ini hanya bisa dilihat oleh User dengan role <b>ADMIN</b>.
      User biasa akan ditendang.
    </p>
  </div>
</template>
<script setup lang="ts">
definePageMeta({
  middleware: 'role-guard',
  allowedRoles: ['admin', 'validator'] 
})
</script>

<template>
  <div class="p-10 bg-yellow-50 min-h-screen">
    <h1 class="text-3xl font-bold text-yellow-800">✅ Validation Queue</h1>
    <p class="mt-4 text-gray-700">
      Tempat cek fakta. Khusus <b>ADMIN</b> dan <b>VALIDATOR</b>.
    </p>
  </div>
</template>
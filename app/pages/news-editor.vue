<script setup lang="ts">
definePageMeta({
  middleware: 'role-guard',
  // Array berarti OR (Admin BOLEH, Editor BOLEH)
  allowedRoles: ['admin', 'editor'] 
})
</script>

<template>
  <div class="p-10 bg-blue-50 min-h-screen">
    <h1 class="text-3xl font-bold text-blue-800">✍️ Newsroom Editor</h1>
    <p class="mt-4 text-gray-700">
      Area tulis berita. Khusus <b>ADMIN</b> dan <b>EDITOR</b>.
      Validator tidak boleh masuk sini.
    </p>
  </div>
</template>
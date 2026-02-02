<script setup lang="ts">
// Import helper kita
const { hasRole, isAdmin } = useRole()
</script>

<template>
  <div class="p-6 border rounded shadow mt-4">
    <h2 class="text-xl font-bold">Judul Berita: KabarNF Rilis Fitur Baru</h2>
    
    <div class="mt-4 flex gap-2">
      <button class="bg-gray-200 px-4 py-2 rounded">Lihat Detail</button>

      <button 
        v-if="hasRole(['editor', 'admin'])" 
        class="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Edit Berita
      </button>

      <button 
        v-if="isAdmin" 
        class="bg-red-600 text-white px-4 py-2 rounded"
      >
        Hapus (Dangerous)
      </button>
    </div>
  </div>
</template>
// server/api/auth/logout.post.ts
export default defineEventHandler(async (event) => {
  // Tidak perlu logika aneh-aneh.
  // Cukup konfirmasi bahwa request diterima.
  // Nuxt Auth di frontend akan otomatis menghapus token lokal setelah menerima respon ini.
  
  return {
    status: 'success',
    message: 'Local session cleared'
  }
})
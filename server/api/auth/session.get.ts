// server/api/auth/session.get.ts
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  // 1. Ambil Token dari Header
  const authHeader = getRequestHeader(event, 'Authorization')

  // Jika tidak ada token, langsung tolak (Hemat resource, gak perlu nanya Go)
  if (!authHeader) {
    throw createError({ 
      statusCode: 401, 
      statusMessage: "Unauthorized",
      message: "Token autentikasi tidak ditemukan." 
    })
  }

  try {
    // 2. Teruskan ke Server Go (Dinamis dari Config)
    // URL: http://127.0.0.1:9096/api/user (Sesuai .env)
    const user = await $fetch(`${config.public.sso.baseUrl}/api/user`, {
      method: 'GET',
      headers: {
        'Authorization': authHeader, // Teruskan token 'Bearer ...'
        'Accept': 'application/json'
      }
    })

    // 3. Kembalikan Data User
    return user

  } catch (error: any) {
    // Hanya log error jika benar-benar gagal koneksi/crash
    // Jika error 401 (Token Expired) dari Go, itu hal wajar, tidak perlu pakai console.error yang heboh
    if (error.statusCode !== 401) {
      console.error("⚠️ [SESSION] Gagal mengambil profil:", error.message)
    }

    // Lempar error 401 ke frontend supaya Nuxt Auth tahu user harus logout
    throw createError({ 
      statusCode: 401, 
      statusMessage: "Session Expired",
      message: "Sesi Anda telah berakhir. Silakan login kembali." 
    })
  }
})
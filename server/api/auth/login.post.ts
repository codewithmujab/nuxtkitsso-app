// server/api/auth/login.post.ts
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  
  // 1. BACA BODY
  // Kita percaya pada Nuxt readBody, tapi tetap kasih fallback aman
  let body;
  try {
    body = await readBody(event)
  } catch (e) {
    body = null
  }

  // 2. VALIDASI INPUT
  if (!body || !body.code) {
    // Log error di server (untuk admin), tapi return pesan sopan ke user
    console.error("❌ [AUTH] Login Gagal: Code tidak diterima dari browser.")
    return { 
      error: true, 
      message: "Proses login terganggu. Silakan refresh halaman dan coba lagi." 
    }
  }

  // 3. RAKIT DATA (Dinamis dari Config)
  const params = new URLSearchParams()
  params.append('grant_type', 'authorization_code')
  params.append('client_id', config.public.sso.clientId)      
  params.append('client_secret', config.ssoClientSecret) // Aman (dari .env)
  params.append('redirect_uri', config.public.sso.redirectUri)
  params.append('code', body.code)

  try {
    // 4. TEMBAK GO
    const targetUrl = `${config.public.sso.baseUrl}/oauth/token`
    
    const response = await $fetch(targetUrl, {
      method: 'POST',
      body: params,
      headers: { 
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json' 
      },
      ignoreResponseError: true 
    })

    // 5. CEK BALASAN GO
    // if (response.error) {
    //    console.error("❌ [AUTH] Ditolak SSO:", response.error_description || response.error)
    //    return { 
    //      error: true, 
    //      message: "Gagal memverifikasi akun. (Invalid Grant)", 
    //      // Di production, jangan kirim 'details' lengkap ke user untuk keamanan
    //      // details: response 
    //    }
    // }

    // SUKSES
    return response

  } catch (err: any) {
    console.error("🔥 [AUTH] Error Koneksi:", err.message)
    return { 
      error: true, 
      message: "Terjadi kesalahan koneksi ke server autentikasi." 
    }
  }
})
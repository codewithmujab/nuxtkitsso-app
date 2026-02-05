// composables/useRole.ts

interface UserSession {
  id: number
  name: string
  email: string
  // Data dari Go: Map { "client_id_A": ["admin"], "client_id_B": ["pegawai"] }
  app_roles?: Record<string, string[]>
}

export const useRole = () => {
  const { data } = useAuth()
  const config = useRuntimeConfig()

  // Fungsi Inti: Cek ID Dulu -> Baru Cek Role
  const hasRole = (requiredRoles: string | string[]) => {
    // 1. Ambil Data User & Casting biar aman
    const user = data.value as UserSession | null
    
    // Safety: Kalau belum login atau data role kosong, tolak.
    if (!user || !user.app_roles) return false

    // 2. [LANGKAH KUNCI] BACA CLIENT ID APLIKASI INI
    // Dia akan baca dari nuxt.config.ts > public > sso > clientId
    // (Otomatis beda antara port 3000 dan 3001 sesuai .env masing-masing)
    const ssoConfig = config.public.sso as any
    const myClientId = ssoConfig?.clientId

    if (!myClientId) {
      console.error("FATAL: Client ID tidak ditemukan di Config! Cek .env anda.")
      return false
    }

    // 3. [FILTERING] AMBIL HANYA ROLE MILIK ID INI
    // Contoh :Kalau login di 3000 (kabarnf), dia cuma ambil role "pegawai".
    // Contoh :Kalau login di 3001 (parthnership), dia cuma ambil role "admin".
    const myRoles = user.app_roles[myClientId] || []

    // 4. Cek apakah Role yang diminta ada di "kantong" role saya
    const rolesToCheck = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles]
    return rolesToCheck.some((r) => myRoles.includes(r))
  }

  // Helper untuk Admin
  const isAdmin = () => hasRole('admin')

  return { hasRole, isAdmin }
}
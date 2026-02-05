// middleware/role-guard.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const { hasRole } = useRole()
  
  // Ambil meta, pastikan tipe datanya array
  const allowedRoles = to.meta.allowedRoles as string[] | undefined

  // 1. Jika halaman public (tidak ada batasan role), loloskan
  if (!allowedRoles || allowedRoles.length === 0) {
    return
  } 

  // 2. Cek Role
  if (!hasRole(allowedRoles)) {
    // Opsional: Lempar pesan error ke console biar gampang debug
    console.warn(`Akses ditolak ke ${to.path}. Butuh role: [${allowedRoles.join(', ')}]`)
    
    return navigateTo('/unauthorized')
  }
})
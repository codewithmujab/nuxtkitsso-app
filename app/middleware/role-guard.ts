export default defineNuxtRouteMiddleware((to, from) => {
  const { hasRole } = useRole()

  // 1. Ambil daftar role yang diizinkan dari konfigurasi halaman
  // Nanti kita set di definePageMeta
  const allowedRoles = to.meta.allowedRoles as string[] | undefined

  // 2. Jika halaman tidak butuh role khusus, biarkan lewat
  if (!allowedRoles || allowedRoles.length === 0) {
    return
  }

  // 3. Cek apakah user punya hak akses
  if (!hasRole(allowedRoles)) {
    // 4. Jika TIDAK punya akses, lempar ke halaman 403 (Forbidden)
    return navigateTo('/unauthorized')
  }
})
export const useRole = () => {
  const { data } = useAuth() // Asumsi Bapak pakai module auth yang sama

  // Helper: Cek apakah punya SALAH SATU dari role yang diminta
  const hasRole = (requiredRoles: string | string[]) => {
    const user = data.value as any
    const userRoles = user?.roles || [] // Pastikan array

    // Jika input cuma string satu ('admin'), bungkus jadi array
    const rolesToCheck = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles]

    // Cek irisan: Apakah ada role user yang cocok dengan role yang diminta?
    return rolesToCheck.some((r) => userRoles.includes(r))
  }

  // Helper: Cek apakah user adalah ADMIN (shortcut)
  const isAdmin = computed(() => hasRole('admin'))

  return {
    hasRole,
    isAdmin
  }
}
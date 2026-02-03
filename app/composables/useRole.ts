// composables/useRole.ts
interface UserSession {
  id: number
  name: string
  email: string
  roles: string[] // Ini yang penting
}

export const useRole = () => {
  const { data } = useAuth()

  const hasRole = (requiredRoles: string | string[]) => {
    // Casting ke Interface UserSession biar aman
    const user = data.value as UserSession | null 
    
    // Safety check: Kalau user belum login/data null, return false
    if (!user || !user.roles) return false

    const userRoles = user.roles
    const rolesToCheck = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles]

    return rolesToCheck.some((r) => userRoles.includes(r))
  }

  // const isAdmin = computed(() => hasRole('admin')) 
  // Versi computed kadang telat update di middleware, saran saya pakai function biasa:
  const isAdmin = () => hasRole('admin')

  return { hasRole, isAdmin }
}
// =================================================================
// HOOK PARA PRELOAD DE ROTAS
// =================================================================

import { useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { preloadCriticalRoutes, preloadByRole } from '@/utils/preloader'

/**
 * Hook que gerencia o preload automático de rotas
 * baseado no usuário logado e padrões de uso
 */
export const usePreloadRoutes = () => {
  const { user } = useAuth()
  const isAuthenticated = !!user

  useEffect(() => {
    if (!isAuthenticated || !user) return

    // Preload imediato das rotas críticas
    preloadCriticalRoutes()

    // Preload baseado no role do usuário (com delay)
    setTimeout(() => {
      preloadByRole(user.role)
    }, 1000)

    // Preload adicional baseado no horário (simulando padrões de uso)
    const hour = new Date().getHours()
    
    // Horário comercial (9h-18h) - preload de rotas de trabalho
    if (hour >= 9 && hour <= 18) {
      setTimeout(() => {
        import('@/pages/Timesheet').catch(() => {})
        import('@/pages/Projects').catch(() => {})
      }, 2000)
    }

    // Final do dia (17h-19h) - preload de relatórios
    if (hour >= 17 && hour <= 19) {
      setTimeout(() => {
        import('@/pages/Reports').catch(() => {})
      }, 3000)
    }

  }, [isAuthenticated, user])

  return null // Este hook não retorna JSX
}
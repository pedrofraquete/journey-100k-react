// =================================================================
// LAYOUT OTIMIZADO - PERFORMANCE OPTIMIZED LAYOUT
// =================================================================

import { memo, useMemo } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { usePreloadRoutes } from '@/hooks/usePreloadRoutes'
import { usePerformanceMetrics } from '@/hooks/usePerformance'
import OptimizedSidebar from './OptimizedSidebar'
import OptimizedHeader from './OptimizedHeader'

const OptimizedLayout = memo(function OptimizedLayout({ children }) {
  const { user } = useAuth()
  const { renderCount } = usePerformanceMetrics('OptimizedLayout')
  
  // Ativar preload automático de rotas
  usePreloadRoutes()

  // Memoizar valor de autenticação
  const isAuthenticated = useMemo(() => !!user, [user])
  
  // Memoizar classes CSS
  const layoutClasses = useMemo(() => ({
    container: "min-h-screen bg-background",
    content: "lg:ml-64",
    main: "min-h-[calc(100vh-4rem)]"
  }), [])

  // Se não estiver autenticado, renderizar apenas o conteúdo (página de login)
  if (!isAuthenticated) {
    return children
  }

  // Layout completo para usuários autenticados
  return (
    <div className={layoutClasses.container}>
      <OptimizedSidebar />
      <div className={layoutClasses.content}>
        <OptimizedHeader />
        <main className={layoutClasses.main}>
          {children}
        </main>
      </div>
    </div>
  )
})

OptimizedLayout.displayName = 'OptimizedLayout'

export default OptimizedLayout
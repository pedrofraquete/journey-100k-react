// =================================================================
// LAYOUT PRINCIPAL DA APLICAÇÃO
// =================================================================

import { memo, useMemo } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { usePreloadRoutes } from '@/hooks/usePreloadRoutes'
import Sidebar from './Sidebar'
import Header from './Header'

const Layout = memo(function Layout({ children }) {
  const { user } = useAuth()
  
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
      <Sidebar />
      <div className={layoutClasses.content}>
        <Header />
        <main className={layoutClasses.main}>
          {children}
        </main>
      </div>
    </div>
  )
})

Layout.displayName = 'Layout'

export default Layout

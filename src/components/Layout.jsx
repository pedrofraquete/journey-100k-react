// =================================================================
// LAYOUT PRINCIPAL DA APLICAÇÃO
// =================================================================

import { useAuth } from '@/contexts/AuthContext'
import { usePreloadRoutes } from '@/hooks/usePreloadRoutes'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children }) {
  const { user } = useAuth()
  const isAuthenticated = !!user
  
  // Ativar preload automático de rotas
  usePreloadRoutes()

  // Se não estiver autenticado, renderizar apenas o conteúdo (página de login)
  if (!isAuthenticated) {
    return children
  }

  // Layout completo para usuários autenticados
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
    </div>
  )
}

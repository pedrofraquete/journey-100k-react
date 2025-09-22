// =================================================================
// APLICAÇÃO PRINCIPAL REACT - JOURNEY 100K
// =================================================================

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout'
import ProtectedRoute from '@/components/ProtectedRoute'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Rota pública */}
            <Route path="/login" element={<Login />} />
            
            {/* Rotas protegidas */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Placeholder para outras páginas */}
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Funcionários</h1>
                    <p className="text-muted-foreground">
                      Módulo de gestão de funcionários em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/projects" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Projetos</h1>
                    <p className="text-muted-foreground">
                      Módulo de gestão de projetos em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/financial" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Financeiro</h1>
                    <p className="text-muted-foreground">
                      Módulo financeiro em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/chat" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Chat</h1>
                    <p className="text-muted-foreground">
                      Sistema de chat em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/ponto" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Ponto Digital</h1>
                    <p className="text-muted-foreground">
                      Sistema de ponto digital em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/documents" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Documentos</h1>
                    <p className="text-muted-foreground">
                      Gestão de documentos em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Relatórios</h1>
                    <p className="text-muted-foreground">
                      Sistema de relatórios em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/gamification" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Gamificação</h1>
                    <p className="text-muted-foreground">
                      Sistema de gamificação em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin']}>
                  <div className="p-6">
                    <h1 className="text-3xl font-bold mb-4">Configurações</h1>
                    <p className="text-muted-foreground">
                      Configurações do sistema em desenvolvimento.
                    </p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            {/* Redirecionar para dashboard por padrão */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Página 404 */}
            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">404</h1>
                    <p className="text-muted-foreground mb-4">
                      Página não encontrada
                    </p>
                    <button 
                      onClick={() => window.history.back()}
                      className="text-blue-600 hover:underline"
                    >
                      Voltar
                    </button>
                  </div>
                </div>
              } 
            />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  )
}

export default App

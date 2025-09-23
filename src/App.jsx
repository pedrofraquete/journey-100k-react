// =================================================================
// APLICAÇÃO PRINCIPAL REACT - JOURNEY 100K (PERFORMANCE OPTIMIZED)
// =================================================================

import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout'
import OptimizedLayout from '@/components/optimized/OptimizedLayout'
import ProtectedRoute from '@/components/ProtectedRoute'
import ErrorBoundary from '@/components/ErrorBoundary'
import { RouteLoader } from '@/components/ui/loading'
import { PerformanceMonitor } from '@/components/PerformanceMonitor'
import './App.css'

// Flag para ativar componentes otimizados (pode ser controlada por env var)
const USE_OPTIMIZED_COMPONENTS = process.env.REACT_APP_USE_OPTIMIZED === 'true' || false

// =================================================================
// LAZY LOADING - IMPORTAÇÕES SOB DEMANDA
// =================================================================

// Página de Login (carregamento imediato - crítica)
import Login from '@/pages/Login'

// Páginas com lazy loading (carregamento sob demanda)
const Dashboard = lazy(() => 
  USE_OPTIMIZED_COMPONENTS 
    ? import('@/components/optimized/OptimizedDashboard')
    : import('@/pages/Dashboard')
)
const Employees = lazy(() => import('@/pages/Employees'))
const Projects = lazy(() => import('@/pages/Projects'))
const Financial = lazy(() => import('@/pages/Financial'))
const Timesheet = lazy(() => import('@/pages/Timesheet'))
const Chat = lazy(() => import('@/pages/Chat'))
const Documents = lazy(() => import('@/pages/Documents'))
const Reports = lazy(() => import('@/pages/Reports'))
const Gamification = lazy(() => import('@/pages/Gamification'))
const Settings = lazy(() => import('@/pages/Settings'))

// =================================================================
// COMPONENTE WRAPPER PARA ROTAS LAZY
// =================================================================

function LazyRoute({ children, requiredRoles }) {
  if (requiredRoles) {
    return (
      <ProtectedRoute requiredRoles={requiredRoles}>
        <Suspense fallback={<RouteLoader />}>
          {children}
        </Suspense>
      </ProtectedRoute>
    )
  }
  
  return (
    <Suspense fallback={<RouteLoader />}>
      {children}
    </Suspense>
  )
}

// =================================================================
// COMPONENTE PRINCIPAL
// =================================================================

function App() {
  const LayoutComponent = USE_OPTIMIZED_COMPONENTS ? OptimizedLayout : Layout

  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <LayoutComponent>
            <Routes>
              {/* Rota pública - Login (sem lazy loading) */}
              <Route path="/login" element={<Login />} />
              
              {/* Rotas protegidas com lazy loading */}
              <Route 
                path="/dashboard" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Dashboard />
                  </LazyRoute>
                } 
              />
              
              {/* Funcionários */}
              <Route 
                path="/employees" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                    <Employees />
                  </LazyRoute>
                } 
              />
              
              {/* Projetos */}
              <Route 
                path="/projects" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Projects />
                  </LazyRoute>
                } 
              />
              
              {/* Financeiro */}
              <Route 
                path="/financial" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin']}>
                    <Financial />
                  </LazyRoute>
                } 
              />
              
              {/* Chat */}
              <Route 
                path="/chat" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Chat />
                  </LazyRoute>
                } 
              />
              
              {/* Ponto Digital */}
              <Route 
                path="/ponto" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Timesheet />
                  </LazyRoute>
                } 
              />
              
              {/* Documentos */}
              <Route 
                path="/documents" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Documents />
                  </LazyRoute>
                } 
              />
              
              {/* Relatórios */}
              <Route 
                path="/reports" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                    <Reports />
                  </LazyRoute>
                } 
              />
              
              {/* Gamificação */}
              <Route 
                path="/gamification" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                    <Gamification />
                  </LazyRoute>
                } 
              />
              
              {/* Configurações */}
              <Route 
                path="/settings" 
                element={
                  <LazyRoute requiredRoles={['super_admin', 'admin']}>
                    <Settings />
                  </LazyRoute>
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
          </LayoutComponent>
        </Router>
        <PerformanceMonitor />
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App
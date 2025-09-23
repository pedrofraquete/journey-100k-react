// =================================================================
// APLICAÇÃO PRINCIPAL REACT - JOURNEY 100K
// =================================================================

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout'
import ProtectedRoute from '@/components/ProtectedRoute'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import Employees from '@/pages/Employees'
import Projects from '@/pages/Projects'
import Financial from '@/pages/Financial'
import Timesheet from '@/pages/Timesheet'
import Chat from '@/pages/Chat'
import Documents from '@/pages/Documents'
import Reports from '@/pages/Reports'
import Gamification from '@/pages/Gamification'
import Settings from '@/pages/Settings'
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
            
            {/* Funcionários */}
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                  <Employees />
                </ProtectedRoute>
              } 
            />
            
            {/* Projetos */}
            <Route 
              path="/projects" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Projects />
                </ProtectedRoute>
              } 
            />
            
            {/* Financeiro */}
            <Route 
              path="/financial" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin']}>
                  <Financial />
                </ProtectedRoute>
              } 
            />
            
            {/* Chat */}
            <Route 
              path="/chat" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Chat />
                </ProtectedRoute>
              } 
            />
            
            {/* Ponto Digital */}
            <Route 
              path="/ponto" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Timesheet />
                </ProtectedRoute>
              } 
            />
            
            {/* Documentos */}
            <Route 
              path="/documents" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Documents />
                </ProtectedRoute>
              } 
            />
            
            {/* Relatórios */}
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                  <Reports />
                </ProtectedRoute>
              } 
            />
            
            {/* Gamificação */}
            <Route 
              path="/gamification" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin', 'manager', 'employee']}>
                  <Gamification />
                </ProtectedRoute>
              } 
            />
            
            {/* Configurações */}
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute requiredRoles={['super_admin', 'admin']}>
                  <Settings />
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
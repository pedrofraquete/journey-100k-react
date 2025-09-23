// =================================================================
// CONTEXTO DE AUTENTICAÇÃO REACT - COM BACKEND REAL
// =================================================================

import { createContext, useContext, useEffect, useState } from 'react'
import apiService from '@/lib/api'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Verificar usuário atual ao inicializar
  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      setLoading(true)
      
      // Primeiro, verificar se há dados no localStorage
      const savedUser = apiService.getCurrentUser()
      if (savedUser && apiService.token) {
        setUser(savedUser)
        setIsAuthenticated(true)
        
        // Tentar atualizar dados do servidor
        try {
          const updatedUser = await apiService.refreshCurrentUser()
          if (updatedUser) {
            setUser(updatedUser)
          }
        } catch (error) {
          // Se falhar ao atualizar, manter dados locais
          console.warn('Failed to refresh user data:', error)
        }
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error)
      // Limpar dados em caso de erro
      apiService.logout()
      setUser(null)
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (username, password) => {
    try {
      setLoading(true)
      const result = await apiService.login(username, password)
      
      if (result.success) {
        setUser(result.user)
        setIsAuthenticated(true)
        return { success: true }
      } else {
        return { 
          success: false, 
          error: result.error || 'Erro ao fazer login' 
        }
      }
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Erro ao fazer login' 
      }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      apiService.logout()
      setUser(null)
      setIsAuthenticated(false)
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Erro ao fazer logout' 
      }
    } finally {
      setLoading(false)
    }
  }

  // Verificar permissões
  const hasRole = (role) => {
    return user?.role === role
  }

  const hasAnyRole = (roles) => {
    return user && roles.includes(user.role)
  }

  const isAdmin = () => {
    return hasAnyRole(['super_admin', 'admin'])
  }

  const canAccess = (requiredRoles) => {
    if (!requiredRoles || requiredRoles.length === 0) return true
    return hasAnyRole(requiredRoles)
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    signIn,
    signOut,
    checkUser,
    hasRole,
    hasAnyRole,
    isAdmin,
    canAccess
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
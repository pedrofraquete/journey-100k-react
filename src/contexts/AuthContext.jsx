// =================================================================
// CONTEXTO DE AUTENTICAÇÃO REACT
// =================================================================

import { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '@/lib/supabase'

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
      const { data, error } = await auth.getUser()
      
      if (data?.user && !error) {
        setUser(data.user)
        setIsAuthenticated(true)
        // Salvar no localStorage para persistência
        localStorage.setItem('journey_user', JSON.stringify(data.user))
      } else {
        // Verificar localStorage como fallback
        const savedUser = localStorage.getItem('journey_user')
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          setUser(userData)
          setIsAuthenticated(true)
        }
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email, password) => {
    try {
      setLoading(true)
      const { data, error } = await auth.signIn(email, password)
      
      if (data?.user && !error) {
        setUser(data.user)
        setIsAuthenticated(true)
        // Salvar no localStorage
        localStorage.setItem('journey_user', JSON.stringify(data.user))
        return { success: true }
      } else {
        return { 
          success: false, 
          error: error?.message || 'Erro ao fazer login' 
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
      await auth.signOut()
      setUser(null)
      setIsAuthenticated(false)
      // Limpar localStorage
      localStorage.removeItem('journey_user')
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

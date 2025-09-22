// =================================================================
// CONFIGURAÇÃO DO SUPABASE PARA REACT
// =================================================================

import { createClient } from '@supabase/supabase-js'

// Configurações do Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key-here'

// Cliente Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Verificar se está em modo de desenvolvimento
export const isDevelopment = import.meta.env.DEV

// Dados mock para desenvolvimento
export const mockData = {
  user: {
    id: 'mock-user-id',
    email: 'admin@soluzionegiusta.com',
    full_name: 'Pedro Fraquete',
    role: 'super_admin',
    department: 'Administração',
    position: 'CEO',
    avatar: 'PF'
  },
  
  projects: [
    {
      id: '1',
      name: 'Sistema ERP',
      description: 'Desenvolvimento de sistema ERP completo',
      status: 'in_progress',
      progress: 75,
      budget: 150000,
      manager: 'João Marcos',
      start_date: '2025-08-01',
      end_date: '2025-12-31'
    },
    {
      id: '2',
      name: 'Website Institucional',
      description: 'Novo website da empresa',
      status: 'completed',
      progress: 100,
      budget: 25000,
      manager: 'Maria Silva',
      start_date: '2025-07-01',
      end_date: '2025-09-15'
    },
    {
      id: '3',
      name: 'App Mobile',
      description: 'Aplicativo mobile para clientes',
      status: 'planning',
      progress: 10,
      budget: 80000,
      manager: 'Carlos Santos',
      start_date: '2025-10-01',
      end_date: '2026-03-31'
    }
  ],
  
  employees: [
    {
      id: '1',
      full_name: 'Pedro Fraquete',
      email: 'pedro@soluzionegiusta.com',
      role: 'super_admin',
      department: 'Administração',
      position: 'CEO',
      hire_date: '2020-01-01',
      salary: 25000,
      is_active: true
    },
    {
      id: '2',
      full_name: 'João Marcos',
      email: 'joao@soluzionegiusta.com',
      role: 'manager',
      department: 'Desenvolvimento',
      position: 'Tech Lead',
      hire_date: '2022-03-15',
      salary: 12000,
      is_active: true
    },
    {
      id: '3',
      full_name: 'Maria Silva',
      email: 'maria@soluzionegiusta.com',
      role: 'manager',
      department: 'Design',
      position: 'Design Lead',
      hire_date: '2022-06-01',
      salary: 10000,
      is_active: true
    }
  ],
  
  transactions: [
    {
      id: '1',
      type: 'income',
      amount: 50000,
      description: 'Pagamento Cliente ABC',
      category: 'Vendas',
      status: 'paid',
      due_date: '2025-09-20',
      paid_date: '2025-09-20'
    },
    {
      id: '2',
      type: 'expense',
      amount: 25750,
      description: 'Pagamento Fornecedor XYZ',
      category: 'Fornecedores',
      status: 'pending',
      due_date: '2025-09-22'
    },
    {
      id: '3',
      type: 'expense',
      amount: 187320,
      description: 'Salários do mês',
      category: 'Salários',
      status: 'pending',
      due_date: '2025-09-23'
    }
  ],
  
  metrics: {
    revenue: {
      total: 2800000,
      monthly: 380000,
      growth: 18.2
    },
    projects: {
      active: 47,
      completed: 23,
      total: 70
    },
    employees: {
      active: 29,
      new_this_month: 3
    },
    tasks: {
      completed: 284,
      completion_rate: 94
    }
  }
}

// Funções de autenticação
export const auth = {
  // Login
  async signIn(email, password) {
    try {
      // Se não tiver configuração real do Supabase, usar mock
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        if (email === 'admin' && password === 'admin') {
          return { 
            data: { user: mockData.user }, 
            error: null 
          }
        } else {
          return { 
            data: null, 
            error: { message: 'Credenciais inválidas' } 
          }
        }
      }
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Logout
  async signOut() {
    try {
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        return { error: null }
      }
      
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error }
    }
  },
  
  // Obter usuário atual
  async getUser() {
    try {
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        const userData = localStorage.getItem('journey_user')
        if (userData) {
          return { 
            data: { user: JSON.parse(userData) }, 
            error: null 
          }
        }
        return { data: { user: null }, error: null }
      }
      
      const { data, error } = await supabase.auth.getUser()
      return { data, error }
    } catch (error) {
      return { data: { user: null }, error }
    }
  }
}

// Funções de banco de dados
export const db = {
  // Buscar dados
  async select(table, options = {}) {
    try {
      // Usar dados mock em desenvolvimento
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        const data = mockData[table] || []
        return { data, error: null }
      }
      
      let query = supabase.from(table).select(options.select || '*')
      
      if (options.filters) {
        options.filters.forEach(filter => {
          query = query.eq(filter.column, filter.value)
        })
      }
      
      if (options.orderBy) {
        query = query.order(options.orderBy.column, { 
          ascending: options.orderBy.ascending !== false 
        })
      }
      
      if (options.limit) {
        query = query.limit(options.limit)
      }
      
      const { data, error } = await query
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Inserir dados
  async insert(table, data) {
    try {
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        const newItem = { ...data, id: 'mock-id-' + Date.now() }
        return { data: newItem, error: null }
      }
      
      const { data: result, error } = await supabase
        .from(table)
        .insert(data)
        .select()
        .single()
      
      return { data: result, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Atualizar dados
  async update(table, id, data) {
    try {
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        return { data: { ...data, id }, error: null }
      }
      
      const { data: result, error } = await supabase
        .from(table)
        .update(data)
        .eq('id', id)
        .select()
        .single()
      
      return { data: result, error }
    } catch (error) {
      return { data: null, error }
    }
  },
  
  // Deletar dados
  async delete(table, id) {
    try {
      if (supabaseUrl.includes('your-project') || isDevelopment) {
        return { error: null }
      }
      
      const { error } = await supabase
        .from(table)
        .delete()
        .eq('id', id)
      
      return { error }
    } catch (error) {
      return { error }
    }
  }
}

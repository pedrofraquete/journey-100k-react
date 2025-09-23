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
  
  // FUNCIONÁRIOS EXPANDIDO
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
      phone: '(11) 99999-0001',
      address: 'São Paulo, SP',
      birth_date: '1985-05-15',
      is_active: true,
      avatar: 'PF',
      bio: 'CEO e fundador da Soluzione Giusta',
      skills: ['Gestão', 'Estratégia', 'Liderança'],
      performance: 95
    },
    {
      id: '2',
      full_name: 'João Marcos Silva',
      email: 'joao@soluzionegiusta.com',
      role: 'manager',
      department: 'Desenvolvimento',
      position: 'Tech Lead',
      hire_date: '2022-03-15',
      salary: 12000,
      phone: '(11) 99999-0002',
      address: 'São Paulo, SP',
      birth_date: '1990-08-22',
      is_active: true,
      avatar: 'JM',
      bio: 'Especialista em React e Node.js',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
      performance: 92
    },
    {
      id: '3',
      full_name: 'Maria Silva Santos',
      email: 'maria@soluzionegiusta.com',
      role: 'manager',
      department: 'Design',
      position: 'Design Lead',
      hire_date: '2022-06-01',
      salary: 10000,
      phone: '(11) 99999-0003',
      address: 'São Paulo, SP',
      birth_date: '1988-12-10',
      is_active: true,
      avatar: 'MS',
      bio: 'Expert em UX/UI Design',
      skills: ['Figma', 'Adobe XD', 'UI/UX', 'Prototipagem'],
      performance: 90
    },
    {
      id: '4',
      full_name: 'Carlos Roberto',
      email: 'carlos@soluzionegiusta.com',
      role: 'employee',
      department: 'Desenvolvimento',
      position: 'Desenvolvedor Full Stack',
      hire_date: '2023-01-10',
      salary: 8000,
      phone: '(11) 99999-0004',
      address: 'Santo André, SP',
      birth_date: '1992-03-18',
      is_active: true,
      avatar: 'CR',
      bio: 'Desenvolvedor apaixonado por tecnologia',
      skills: ['Python', 'Django', 'PostgreSQL'],
      performance: 88
    },
    {
      id: '5',
      full_name: 'Ana Paula Costa',
      email: 'ana@soluzionegiusta.com',
      role: 'employee',
      department: 'Marketing',
      position: 'Analista de Marketing',
      hire_date: '2023-05-20',
      salary: 6500,
      phone: '(11) 99999-0005',
      address: 'São Caetano, SP',
      birth_date: '1995-11-08',
      is_active: true,
      avatar: 'AP',
      bio: 'Especialista em marketing digital',
      skills: ['Marketing Digital', 'SEO', 'Google Ads', 'Analytics'],
      performance: 85
    }
  ],
  
  // PROJETOS EXPANDIDO
  projects: [
    {
      id: '1',
      name: 'Sistema ERP Completo',
      description: 'Desenvolvimento de sistema ERP completo para gestão empresarial',
      status: 'in_progress',
      priority: 'high',
      progress: 75,
      budget: 150000,
      spent: 112500,
      manager: 'João Marcos Silva',
      manager_id: '2',
      team: ['2', '4'],
      client: 'Empresa ABC Ltda',
      start_date: '2025-08-01',
      end_date: '2025-12-31',
      created_at: '2025-07-15',
      category: 'Desenvolvimento',
      tags: ['ERP', 'Sistema', 'Gestão'],
      tasks_completed: 28,
      tasks_total: 45
    },
    {
      id: '2',
      name: 'Website Institucional Responsivo',
      description: 'Desenvolvimento do novo website institucional da empresa com design responsivo',
      status: 'completed',
      priority: 'medium',
      progress: 100,
      budget: 25000,
      spent: 23500,
      manager: 'Maria Silva Santos',
      manager_id: '3',
      team: ['3', '5'],
      client: 'Soluzione Giusta',
      start_date: '2025-07-01',
      end_date: '2025-09-15',
      completed_date: '2025-09-10',
      created_at: '2025-06-20',
      category: 'Design',
      tags: ['Website', 'Responsivo', 'Institucional'],
      tasks_completed: 15,
      tasks_total: 15
    },
    {
      id: '3',
      name: 'App Mobile para Clientes',
      description: 'Aplicativo mobile para que clientes possam acompanhar seus projetos',
      status: 'planning',
      priority: 'high',
      progress: 10,
      budget: 80000,
      spent: 5000,
      manager: 'Carlos Roberto',
      manager_id: '4',
      team: ['2', '4'],
      client: 'Diversos Clientes',
      start_date: '2025-10-01',
      end_date: '2026-03-31',
      created_at: '2025-09-01',
      category: 'Mobile',
      tags: ['Mobile', 'App', 'Cliente'],
      tasks_completed: 3,
      tasks_total: 32
    },
    {
      id: '4',
      name: 'Dashboard Analytics',
      description: 'Painel de analytics em tempo real para métricas empresariais',
      status: 'in_progress',
      priority: 'medium',
      progress: 45,
      budget: 35000,
      spent: 18000,
      manager: 'João Marcos Silva',
      manager_id: '2',
      team: ['2', '4'],
      client: 'Soluzione Giusta',
      start_date: '2025-09-01',
      end_date: '2025-11-30',
      created_at: '2025-08-20',
      category: 'Analytics',
      tags: ['Dashboard', 'Analytics', 'Métricas'],
      tasks_completed: 12,
      tasks_total: 25
    }
  ],
  
  // TRANSAÇÕES FINANCEIRAS EXPANDIDAS
  transactions: [
    {
      id: '1',
      type: 'income',
      amount: 50000,
      description: 'Pagamento Sistema ERP - Cliente ABC',
      category: 'Projetos',
      subcategory: 'Desenvolvimento',
      status: 'paid',
      due_date: '2025-09-20',
      paid_date: '2025-09-20',
      client: 'Empresa ABC Ltda',
      project_id: '1',
      invoice_number: 'INV-2025-001',
      payment_method: 'Transferência',
      created_at: '2025-09-15'
    },
    {
      id: '2',
      type: 'expense',
      amount: 25750,
      description: 'Licenças Software - Desenvolvimento',
      category: 'Tecnologia',
      subcategory: 'Software',
      status: 'paid',
      due_date: '2025-09-22',
      paid_date: '2025-09-22',
      supplier: 'Software House XYZ',
      invoice_number: 'INV-2025-002',
      payment_method: 'Cartão Corporativo',
      created_at: '2025-09-18'
    },
    {
      id: '3',
      type: 'expense',
      amount: 87320,
      description: 'Salários - Setembro 2025',
      category: 'Pessoal',
      subcategory: 'Salários',
      status: 'pending',
      due_date: '2025-09-30',
      payment_method: 'Transferência',
      created_at: '2025-09-25'
    },
    {
      id: '4',
      type: 'income',
      amount: 30000,
      description: 'Website Institucional - Final',
      category: 'Projetos',
      subcategory: 'Design',
      status: 'paid',
      due_date: '2025-09-15',
      paid_date: '2025-09-15',
      client: 'Soluzione Giusta',
      project_id: '2',
      invoice_number: 'INV-2025-003',
      payment_method: 'PIX',
      created_at: '2025-09-10'
    },
    {
      id: '5',
      type: 'expense',
      amount: 3200,
      description: 'Marketing Digital - Google Ads',
      category: 'Marketing',
      subcategory: 'Publicidade',
      status: 'paid',
      due_date: '2025-09-25',
      paid_date: '2025-09-25',
      supplier: 'Google LLC',
      invoice_number: 'INV-2025-004',
      payment_method: 'Cartão Corporativo',
      created_at: '2025-09-20'
    }
  ],
  
  // CHAT/MENSAGENS
  chats: [
    {
      id: '1',
      name: 'Equipe Desenvolvimento',
      type: 'group',
      participants: ['1', '2', '4'],
      last_message: 'Vamos revisar o código hoje às 14h',
      last_message_time: '2025-09-25T10:30:00',
      unread_count: 2,
      avatar: 'ED'
    },
    {
      id: '2',
      name: 'João Marcos Silva',
      type: 'direct',
      participants: ['1', '2'],
      last_message: 'O sistema ERP está quase pronto!',
      last_message_time: '2025-09-25T09:15:00',
      unread_count: 0,
      avatar: 'JM'
    },
    {
      id: '3',
      name: 'Projeto ERP',
      type: 'project',
      participants: ['1', '2', '4'],
      project_id: '1',
      last_message: 'Arquivos enviados para revisão',
      last_message_time: '2025-09-24T16:45:00',
      unread_count: 1,
      avatar: 'PE'
    }
  ],
  
  messages: [
    {
      id: '1',
      chat_id: '1',
      sender_id: '2',
      sender_name: 'João Marcos Silva',
      message: 'Pessoal, conseguimos finalizar o módulo de relatórios!',
      timestamp: '2025-09-25T10:30:00',
      type: 'text',
      read: false
    },
    {
      id: '2',
      chat_id: '1',
      sender_id: '1',
      sender_name: 'Pedro Fraquete',
      message: 'Excelente trabalho, João! 👏',
      timestamp: '2025-09-25T10:32:00',
      type: 'text',
      read: true
    },
    {
      id: '3',
      chat_id: '2',
      sender_id: '2',
      sender_name: 'João Marcos Silva',
      message: 'O sistema ERP está quase pronto! Falta apenas alguns ajustes finais.',
      timestamp: '2025-09-25T09:15:00',
      type: 'text',
      read: true
    }
  ],
  
  // PONTO DIGITAL
  timesheet: [
    {
      id: '1',
      employee_id: '2',
      employee_name: 'João Marcos Silva',
      date: '2025-09-25',
      check_in: '08:00:00',
      check_out: '17:30:00',
      break_start: '12:00:00',
      break_end: '13:00:00',
      hours_worked: 8.5,
      overtime: 0.5,
      status: 'present'
    },
    {
      id: '2',
      employee_id: '3',
      employee_name: 'Maria Silva Santos',
      date: '2025-09-25',
      check_in: '08:15:00',
      check_out: '17:45:00',
      break_start: '12:00:00',
      break_end: '13:00:00',
      hours_worked: 8.5,
      overtime: 0.5,
      status: 'present'
    },
    {
      id: '3',
      employee_id: '4',
      employee_name: 'Carlos Roberto',
      date: '2025-09-25',
      check_in: '09:00:00',
      check_out: '18:00:00',
      break_start: '12:30:00',
      break_end: '13:30:00',
      hours_worked: 8,
      overtime: 0,
      status: 'present'
    },
    {
      id: '4',
      employee_id: '5',
      employee_name: 'Ana Paula Costa',
      date: '2025-09-25',
      check_in: null,
      check_out: null,
      hours_worked: 0,
      overtime: 0,
      status: 'absent',
      absence_reason: 'Licença médica'
    }
  ],
  
  // DOCUMENTOS
  documents: [
    {
      id: '1',
      name: 'Contrato - Cliente ABC',
      type: 'contract',
      category: 'Contratos',
      size: '2.5 MB',
      format: 'pdf',
      uploaded_by: '1',
      uploaded_by_name: 'Pedro Fraquete',
      upload_date: '2025-08-15',
      project_id: '1',
      permissions: ['admin', 'manager'],
      description: 'Contrato do projeto Sistema ERP'
    },
    {
      id: '2',
      name: 'Especificações Técnicas - ERP',
      type: 'specification',
      category: 'Projetos',
      size: '1.8 MB',
      format: 'pdf',
      uploaded_by: '2',
      uploaded_by_name: 'João Marcos Silva',
      upload_date: '2025-08-20',
      project_id: '1',
      permissions: ['admin', 'manager', 'employee'],
      description: 'Documento com especificações técnicas do ERP'
    },
    {
      id: '3',
      name: 'Design System - Website',
      type: 'design',
      category: 'Design',
      size: '5.2 MB',
      format: 'fig',
      uploaded_by: '3',
      uploaded_by_name: 'Maria Silva Santos',
      upload_date: '2025-07-10',
      project_id: '2',
      permissions: ['admin', 'manager'],
      description: 'Sistema de design para o website institucional'
    }
  ],
  
  // GAMIFICAÇÃO
  gamification: {
    points: [
      {
        employee_id: '2',
        employee_name: 'João Marcos Silva',
        total_points: 1250,
        monthly_points: 450,
        level: 'Expert',
        badges: ['Code Master', 'Project Leader', 'Team Player']
      },
      {
        employee_id: '3',
        employee_name: 'Maria Silva Santos',
        total_points: 980,
        monthly_points: 320,
        level: 'Advanced',
        badges: ['Design Guru', 'Creative Mind', 'Quality First']
      },
      {
        employee_id: '4',
        employee_name: 'Carlos Roberto',
        total_points: 720,
        monthly_points: 280,
        level: 'Intermediate',
        badges: ['Fast Learner', 'Bug Hunter']
      }
    ],
    achievements: [
      {
        id: 'code_master',
        name: 'Code Master',
        description: 'Completou 100+ commits de qualidade',
        icon: '💻',
        points: 200
      },
      {
        id: 'project_leader',
        name: 'Project Leader',
        description: 'Liderou projeto com sucesso',
        icon: '🎯',
        points: 300
      },
      {
        id: 'team_player',
        name: 'Team Player',
        description: 'Colaborou ativamente em projetos de equipe',
        icon: '🤝',
        points: 150
      }
    ]
  },
  
  // CONFIGURAÇÕES
  settings: {
    company: {
      name: 'Soluzione Giusta',
      logo: '/logo.png',
      address: 'São Paulo, SP, Brasil',
      phone: '(11) 99999-0000',
      email: 'contato@soluzionegiusta.com',
      website: 'https://soluzionegiusta.com'
    },
    system: {
      theme: 'dark',
      language: 'pt-BR',
      timezone: 'America/Sao_Paulo',
      date_format: 'DD/MM/YYYY',
      currency: 'BRL'
    },
    notifications: {
      email: true,
      push: true,
      chat: true,
      project_updates: true
    }
  },
  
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

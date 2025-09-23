// =================================================================
// PÁGINA DE DASHBOARD REACT
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  FolderOpen, 
  DollarSign, 
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Calendar,
  MessageSquare,
  Target
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import apiService from '@/lib/api'

// Dados para os gráficos
const revenueData = [
  { month: 'Jan', revenue: 180000, expenses: 120000 },
  { month: 'Fev', revenue: 220000, expenses: 140000 },
  { month: 'Mar', revenue: 280000, expenses: 160000 },
  { month: 'Abr', revenue: 320000, expenses: 180000 },
  { month: 'Mai', revenue: 380000, expenses: 200000 },
  { month: 'Jun', revenue: 420000, expenses: 220000 },
  { month: 'Jul', revenue: 480000, expenses: 240000 },
  { month: 'Ago', revenue: 520000, expenses: 260000 },
  { month: 'Set', revenue: 580000, expenses: 280000 }
]

const projectsData = [
  { name: 'Concluídos', value: 23, color: '#10b981' },
  { name: 'Em Andamento', value: 47, color: '#3b82f6' },
  { name: 'Planejamento', value: 12, color: '#f59e0b' },
  { name: 'Pausados', value: 3, color: '#ef4444' }
]

const tasksData = [
  { day: 'Seg', completed: 12, total: 15 },
  { day: 'Ter', completed: 18, total: 20 },
  { day: 'Qua', completed: 14, total: 18 },
  { day: 'Qui', completed: 22, total: 25 },
  { day: 'Sex', completed: 16, total: 20 },
  { day: 'Sab', completed: 8, total: 10 },
  { day: 'Dom', completed: 5, total: 8 }
]

export default function Dashboard() {
  const { user } = useAuth()
  const [metrics, setMetrics] = useState(null)
  const [recentProjects, setRecentProjects] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      // Carregar dados reais da API
      const analytics = await apiService.getDashboardAnalytics()
      setMetrics(analytics.metrics)
      
      // Para projetos e transações, vamos carregar dados reais também
      const [projects, transactions] = await Promise.all([
        apiService.getProjects(),
        apiService.getTransactions().catch(() => []) // Fallback se não tiver permissão
      ])
      
      setRecentProjects(projects.slice(0, 3))
      setRecentTransactions(transactions.slice(0, 4))
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error)
      // Fallback para dados mock em caso de erro
      const { mockData } = await import('@/lib/supabase')
      setMetrics(mockData.metrics)
      setRecentProjects(mockData.projects.slice(0, 3))
      setRecentTransactions(mockData.transactions.slice(0, 4))
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bom dia'
    if (hour < 18) return 'Boa tarde'
    return 'Boa noite'
  }

  const getProjectStatusColor = (status) => {
    const colors = {
      'completed': 'bg-green-500',
      'in_progress': 'bg-blue-500',
      'planning': 'bg-yellow-500',
      'paused': 'bg-red-500'
    }
    return colors[status] || 'bg-gray-500'
  }

  const getProjectStatusText = (status) => {
    const texts = {
      'completed': 'Concluído',
      'in_progress': 'Em Andamento',
      'planning': 'Planejamento',
      'paused': 'Pausado'
    }
    return texts[status] || 'Desconhecido'
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      
      {/* Header */}
      <motion.div 
        className="space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold">
          {getGreeting()}, {user?.full_name?.split(' ')[0] || 'Usuário'}! 👋
        </h1>
        <p className="text-muted-foreground">
          Aqui está um resumo do que está acontecendo na sua empresa hoje.
        </p>
      </motion.div>

      {/* Loading */}
      {!metrics && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Carregando dados...</p>
          </div>
        </div>
      )}

      {/* Métricas Principais */}
      {metrics && (
        <motion.div 
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(metrics.revenue.total)}
              </div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                +{metrics.revenue.growth}% em relação ao mês anterior
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
              <FolderOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.projects.active}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <CheckCircle className="mr-1 h-3 w-3 text-green-500" />
                {metrics.projects.completed} concluídos este mês
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Funcionários</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.employees.active}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                +{metrics.employees.new_this_month} novos este mês
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.tasks.completion_rate}%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <CheckCircle className="mr-1 h-3 w-3 text-green-500" />
                {metrics.tasks.completed} tarefas concluídas
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
      )}

      {/* Gráficos */}
      {metrics && (
        <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Receita vs Despesas */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Receita vs Despesas</CardTitle>
              <CardDescription>
                Comparação mensal de receitas e despesas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stackId="1"
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.6}
                    name="Receita"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    stackId="2"
                    stroke="#ef4444" 
                    fill="#ef4444" 
                    fillOpacity={0.6}
                    name="Despesas"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Status dos Projetos */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Status dos Projetos</CardTitle>
              <CardDescription>
                Distribuição atual dos projetos por status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={projectsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {projectsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="grid grid-cols-2 gap-2 mt-4">
                {projectsData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {item.name}: {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      )}

      {/* Tarefas da Semana */}
      {metrics && (
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Produtividade da Semana</CardTitle>
            <CardDescription>
              Tarefas concluídas vs total por dia
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={tasksData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" fill="#e5e7eb" name="Total" />
                <Bar dataKey="completed" fill="#10b981" name="Concluídas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
      )}

      {/* Projetos e Transações Recentes */}
      {metrics && (
        <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Projetos Recentes */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Projetos Recentes</CardTitle>
              <CardDescription>
                Últimos projetos atualizados
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{project.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {project.manager}
                    </p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span>Progresso</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-1" />
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <Badge 
                      variant="secondary" 
                      className={`${getProjectStatusColor(project.status)} text-white`}
                    >
                      {getProjectStatusText(project.status)}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formatCurrency(project.budget)}
                    </p>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                Ver todos os projetos
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transações Recentes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Transações Recentes</CardTitle>
              <CardDescription>
                Últimas movimentações financeiras
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <h4 className="font-medium">{transaction.description}</h4>
                      <p className="text-sm text-muted-foreground">
                        {transaction.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                    <Badge variant={transaction.status === 'paid' ? 'default' : 'secondary'}>
                      {transaction.status === 'paid' ? 'Pago' : 'Pendente'}
                    </Badge>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                Ver todas as transações
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      )}
    </div>
  )
}

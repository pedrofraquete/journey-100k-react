// =================================================================
// DASHBOARD OTIMIZADO - PERFORMANCE OPTIMIZED DASHBOARD
// =================================================================

import { memo, useMemo, useState, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { usePerformanceMetrics } from '@/hooks/usePerformance'
import {
  Users,
  FolderOpen,
  DollarSign,
  Clock,
  TrendingUp,
  Activity,
  Calendar,
  MessageSquare
} from 'lucide-react'

// Mover dados para fora do componente
const statsData = [
  {
    title: "Total de Funcionários",
    value: "142",
    change: "+12%",
    changeType: "increase",
    icon: Users,
    color: "text-blue-600"
  },
  {
    title: "Projetos Ativos",
    value: "23",
    change: "+3",
    changeType: "increase", 
    icon: FolderOpen,
    color: "text-green-600"
  },
  {
    title: "Receita Mensal",
    value: "R$ 284.5k",
    change: "+8.2%",
    changeType: "increase",
    icon: DollarSign,
    color: "text-yellow-600"
  },
  {
    title: "Horas Trabalhadas",
    value: "1,234h",
    change: "-2.1%",
    changeType: "decrease",
    icon: Clock,
    color: "text-purple-600"
  }
]

const recentActivities = [
  {
    id: 1,
    user: "Ana Silva",
    action: "completou a tarefa",
    target: "Revisão do sistema",
    time: "2 min atrás",
    type: "task"
  },
  {
    id: 2,
    user: "Carlos Santos", 
    action: "criou um novo projeto",
    target: "App Mobile",
    time: "15 min atrás",
    type: "project"
  },
  {
    id: 3,
    user: "Maria João",
    action: "enviou uma mensagem",
    target: "Equipe de Design",
    time: "32 min atrás",
    type: "message"
  },
  {
    id: 4,
    user: "João Pedro",
    action: "registrou ponto",
    target: "Entrada - 08:30",
    time: "1 hora atrás",
    type: "timesheet"
  }
]

// Componente de Stat Card memoizado
const StatCard = memo(function StatCard({ stat }) {
  const Icon = stat.icon
  
  const cardClasses = useMemo(() => 
    "hover:shadow-md transition-shadow cursor-pointer",
    []
  )
  
  const changeClasses = useMemo(() => 
    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600',
    [stat.changeType]
  )

  return (
    <Card className={cardClasses}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {stat.title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${stat.color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{stat.value}</div>
        <p className={`text-xs ${changeClasses}`}>
          {stat.change} em relação ao mês anterior
        </p>
      </CardContent>
    </Card>
  )
})

// Componente de Activity Item memoizado
const ActivityItem = memo(function ActivityItem({ activity }) {
  const typeColors = useMemo(() => ({
    task: 'bg-green-100 text-green-800',
    project: 'bg-blue-100 text-blue-800', 
    message: 'bg-yellow-100 text-yellow-800',
    timesheet: 'bg-purple-100 text-purple-800'
  }), [])

  const badgeClasses = useMemo(() => 
    `px-2 py-1 text-xs rounded-full ${typeColors[activity.type] || 'bg-gray-100 text-gray-800'}`,
    [activity.type, typeColors]
  )

  return (
    <div className="flex items-center space-x-4 p-3 hover:bg-muted/50 rounded-lg transition-colors">
      <div className="flex-1 space-y-1">
        <p className="text-sm font-medium leading-none">
          <span className="font-semibold">{activity.user}</span> {activity.action} 
          <span className="font-semibold"> {activity.target}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          {activity.time}
        </p>
      </div>
      <span className={badgeClasses}>
        {activity.type}
      </span>
    </div>
  )
})

// Componente de Quick Actions memoizado
const QuickActions = memo(function QuickActions() {
  const actions = useMemo(() => [
    { icon: Users, label: "Adicionar Funcionário", color: "bg-blue-500" },
    { icon: FolderOpen, label: "Novo Projeto", color: "bg-green-500" },
    { icon: MessageSquare, label: "Enviar Mensagem", color: "bg-purple-500" },
    { icon: Calendar, label: "Agendar Reunião", color: "bg-orange-500" }
  ], [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <Button
            key={index}
            variant="outline"
            className="h-20 flex-col space-y-2 hover:shadow-md transition-shadow"
          >
            <div className={`p-2 rounded-lg ${action.color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            <span className="text-xs text-center">{action.label}</span>
          </Button>
        )
      })}
    </div>
  )
})

const OptimizedDashboard = memo(function OptimizedDashboard() {
  const { renderCount } = usePerformanceMetrics('OptimizedDashboard')
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  // Callback estável para mudança de período
  const handlePeriodChange = useCallback((period) => {
    setSelectedPeriod(period)
  }, [])

  // Memoizar o layout principal
  const dashboardLayout = useMemo(() => ({
    container: "container mx-auto p-6 space-y-8",
    header: "flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    statsGrid: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
    contentGrid: "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
  }), [])

  return (
    <div className={dashboardLayout.container}>
      {/* Header */}
      <div className={dashboardLayout.header}>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Visão geral do seu negócio
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant={selectedPeriod === 'week' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => handlePeriodChange('week')}
          >
            Semana
          </Button>
          <Button 
            variant={selectedPeriod === 'month' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => handlePeriodChange('month')}
          >
            Mês
          </Button>
          <Button 
            variant={selectedPeriod === 'year' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => handlePeriodChange('year')}
          >
            Ano
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={dashboardLayout.statsGrid}>
        {statsData.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className={dashboardLayout.contentGrid}>
        {/* Ações Rápidas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Ações Rápidas
            </CardTitle>
            <CardDescription>
              Acesse funcionalidades frequentes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>

        {/* Atividades Recentes */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Atividade Recente
            </CardTitle>
            <CardDescription>
              Últimas ações da equipe
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentActivities.map((activity) => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
})

OptimizedDashboard.displayName = 'OptimizedDashboard'

export default OptimizedDashboard
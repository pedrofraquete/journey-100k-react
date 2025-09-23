// =================================================================
// PÁGINA RELATÓRIOS - ANALYTICS E REPORTS
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart3, 
  Download, 
  Filter, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  TrendingDown,
  Users,
  DollarSign,
  FolderOpen,
  Clock,
  Target,
  Activity,
  FileText,
  Mail,
  Printer,
  Share,
  Settings,
  Eye
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const reportTypes = [
  {
    id: 'financial',
    name: 'Relatório Financeiro',
    description: 'Receitas, despesas e análises financeiras',
    icon: DollarSign,
    color: 'text-green-600',
    category: 'Financeiro'
  },
  {
    id: 'projects',
    name: 'Relatório de Projetos',
    description: 'Status, progresso e performance dos projetos',
    icon: FolderOpen,
    color: 'text-blue-600',
    category: 'Projetos'
  },
  {
    id: 'employees',
    name: 'Relatório de Funcionários',
    description: 'Performance, presença e produtividade',
    icon: Users,
    color: 'text-purple-600',
    category: 'RH'
  },
  {
    id: 'timesheet',
    name: 'Relatório de Ponto',
    description: 'Horas trabalhadas e controle de frequência',
    icon: Clock,
    color: 'text-orange-600',
    category: 'RH'
  },
  {
    id: 'performance',
    name: 'Relatório de Performance',
    description: 'KPIs e métricas de performance geral',
    icon: TrendingUp,
    color: 'text-indigo-600',
    category: 'Analytics'
  },
  {
    id: 'custom',
    name: 'Relatório Personalizado',
    description: 'Crie relatórios com métricas específicas',
    icon: Activity,
    color: 'text-cyan-600',
    category: 'Personalizado'
  }
]

// Dados para relatórios
const financialReportData = [
  { month: 'Jan', receitas: 280000, despesas: 180000, lucro: 100000 },
  { month: 'Fev', receitas: 320000, despesas: 200000, lucro: 120000 },
  { month: 'Mar', receitas: 380000, despesas: 220000, lucro: 160000 },
  { month: 'Abr', receitas: 420000, despesas: 250000, lucro: 170000 },
  { month: 'Mai', receitas: 450000, despesas: 280000, lucro: 170000 },
  { month: 'Jun', receitas: 500000, despesas: 300000, lucro: 200000 }
]

const projectsReportData = [
  { status: 'Concluídos', count: 23, percentage: 32 },
  { status: 'Em Andamento', count: 35, percentage: 49 },
  { status: 'Planejamento', count: 10, percentage: 14 },
  { status: 'Pausados', count: 4, percentage: 5 }
]

const employeePerformanceData = [
  { name: 'João Marcos', performance: 95, projects: 8, hours: 168 },
  { name: 'Maria Silva', performance: 92, projects: 6, hours: 165 },
  { name: 'Carlos Roberto', performance: 88, projects: 5, hours: 172 },
  { name: 'Ana Paula', performance: 85, projects: 4, hours: 160 }
]

const monthlyProductivityData = [
  { month: 'Jan', productivity: 85, satisfaction: 88 },
  { month: 'Fev', productivity: 88, satisfaction: 85 },
  { month: 'Mar', productivity: 92, satisfaction: 90 },
  { month: 'Abr', productivity: 89, satisfaction: 87 },
  { month: 'Mai', productivity: 94, satisfaction: 91 },
  { month: 'Jun', productivity: 91, satisfaction: 89 }
]

export default function Reports() {
  const { user } = useAuth()
  const [selectedReport, setSelectedReport] = useState(null)
  const [dateRange, setDateRange] = useState({
    from: startOfMonth(subMonths(new Date(), 2)),
    to: endOfMonth(new Date())
  })
  const [reportFilters, setReportFilters] = useState({
    department: 'all',
    employee: 'all',
    project: 'all'
  })
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [generatedReports, setGeneratedReports] = useState([])

  // Form data para criar relatório
  const [reportData, setReportData] = useState({
    name: '',
    type: 'financial',
    description: '',
    format: 'pdf',
    schedule: 'manual',
    recipients: [],
    filters: {}
  })

  useEffect(() => {
    // Simular relatórios já gerados
    setGeneratedReports([
      {
        id: '1',
        name: 'Relatório Financeiro - Junho 2025',
        type: 'financial',
        generated_at: '2025-07-01T10:00:00',
        generated_by: user?.full_name,
        format: 'pdf',
        size: '2.3 MB',
        downloads: 12
      },
      {
        id: '2',
        name: 'Performance da Equipe - Q2 2025',
        type: 'employees',
        generated_at: '2025-06-28T15:30:00',
        generated_by: user?.full_name,
        format: 'xlsx',
        size: '1.8 MB',
        downloads: 8
      }
    ])
  }, [user])

  const handleGenerateReport = (reportType) => {
    const report = reportTypes.find(r => r.id === reportType.id)
    
    const newReport = {
      id: Date.now().toString(),
      name: `${report.name} - ${format(new Date(), 'MMMM yyyy', { locale: ptBR })}`,
      type: reportType.id,
      generated_at: new Date().toISOString(),
      generated_by: user?.full_name,
      format: 'pdf',
      size: `${(Math.random() * 3 + 1).toFixed(1)} MB`,
      downloads: 0
    }

    setGeneratedReports([newReport, ...generatedReports])
    setSelectedReport(reportType)
    setShowPreviewModal(true)
  }

  const handleCreateCustomReport = () => {
    const newReport = {
      id: Date.now().toString(),
      name: reportData.name,
      type: reportData.type,
      generated_at: new Date().toISOString(),
      generated_by: user?.full_name,
      format: reportData.format,
      size: `${(Math.random() * 3 + 1).toFixed(1)} MB`,
      downloads: 0
    }

    setGeneratedReports([newReport, ...generatedReports])
    setShowCreateModal(false)
    setReportData({
      name: '',
      type: 'financial',
      description: '',
      format: 'pdf',
      schedule: 'manual',
      recipients: [],
      filters: {}
    })
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatDate = (dateString) => {
    return format(new Date(dateString), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })
  }

  const getReportIcon = (type) => {
    const report = reportTypes.find(r => r.id === type)
    return report ? report.icon : FileText
  }

  const getReportColor = (type) => {
    const report = reportTypes.find(r => r.id === type)
    return report ? report.color : 'text-gray-600'
  }

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Relatórios</h1>
          <p className="text-muted-foreground">
            Analise dados e gere relatórios personalizados
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" />
            Configurar
          </Button>
          
          <Button onClick={() => setShowCreateModal(true)} className="gap-2">
            <FileText className="w-4 h-4" />
            Criar Relatório
          </Button>
        </div>
      </div>

      {/* Métricas Rápidas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Relatórios Gerados</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{generatedReports.length}</div>
            <p className="text-xs text-muted-foreground">este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Downloads</CardTitle>
            <Download className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {generatedReports.reduce((acc, report) => acc + report.downloads, 0)}
            </div>
            <p className="text-xs text-muted-foreground">total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Automáticos</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">5</div>
            <p className="text-xs text-muted-foreground">agendados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tamanho Total</CardTitle>
            <FileText className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {(generatedReports.reduce((acc, report) => 
                acc + parseFloat(report.size), 0
              )).toFixed(1)} MB
            </div>
            <p className="text-xs text-muted-foreground">armazenados</p>
          </CardContent>
        </Card>
      </div>

      {/* Tipos de Relatórios */}
      <Card>
        <CardHeader>
          <CardTitle>Tipos de Relatórios Disponíveis</CardTitle>
          <CardDescription>
            Selecione o tipo de relatório que deseja gerar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reportTypes.map((report, index) => {
              const Icon = report.icon
              
              return (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                          <Icon className={`w-6 h-6 ${report.color}`} />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{report.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {report.description}
                          </p>
                          
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {report.category}
                            </Badge>
                            
                            <Button
                              size="sm"
                              onClick={() => handleGenerateReport(report)}
                              className="ml-auto"
                            >
                              Gerar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Relatórios Recentes */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Relatórios Recentes</CardTitle>
              <CardDescription>
                Histórico de relatórios gerados
              </CardDescription>
            </div>
            
            <div className="flex gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    Período
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filtros
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {generatedReports.map((report, index) => {
              const Icon = getReportIcon(report.type)
              
              return (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${getReportColor(report.type)}`} />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold">{report.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span>{formatDate(report.generated_at)}</span>
                        <span>•</span>
                        <span>Por {report.generated_by}</span>
                        <span>•</span>
                        <span>{report.format.toUpperCase()}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {report.downloads} downloads
                    </Badge>
                    
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                    
                    <Button variant="ghost" size="sm">
                      <Share className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Modal Criar Relatório */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Criar Relatório Personalizado</DialogTitle>
            <DialogDescription>
              Configure um novo relatório com suas especificações
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Relatório</Label>
                <Input
                  id="name"
                  value={reportData.name}
                  onChange={(e) => setReportData({...reportData, name: e.target.value})}
                  placeholder="Digite o nome do relatório"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select value={reportData.type} onValueChange={(value) => setReportData({...reportData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Input
                id="description"
                value={reportData.description}
                onChange={(e) => setReportData({...reportData, description: e.target.value})}
                placeholder="Descreva o objetivo do relatório"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="format">Formato</Label>
                <Select value={reportData.format} onValueChange={(value) => setReportData({...reportData, format: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="html">HTML</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="schedule">Agendamento</Label>
                <Select value={reportData.schedule} onValueChange={(value) => setReportData({...reportData, schedule: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">Manual</SelectItem>
                    <SelectItem value="daily">Diário</SelectItem>
                    <SelectItem value="weekly">Semanal</SelectItem>
                    <SelectItem value="monthly">Mensal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Período de Dados</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, 'dd/MM/yyyy')} -{' '}
                          {format(dateRange.to, 'dd/MM/yyyy')}
                        </>
                      ) : (
                        format(dateRange.from, 'dd/MM/yyyy')
                      )
                    ) : (
                      'Selecione o período'
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Filtros Específicos</Label>
              <div className="grid grid-cols-3 gap-2">
                <Select 
                  value={reportFilters.department} 
                  onValueChange={(value) => setReportFilters({...reportFilters, department: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>

                <Select 
                  value={reportFilters.employee} 
                  onValueChange={(value) => setReportFilters({...reportFilters, employee: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Funcionário" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    {mockData.employees.map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.full_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select 
                  value={reportFilters.project} 
                  onValueChange={(value) => setReportFilters({...reportFilters, project: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Projeto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    {mockData.projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateCustomReport}>
              Criar Relatório
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Preview do Relatório */}
      <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Preview do Relatório</DialogTitle>
            <DialogDescription>
              {selectedReport?.name} - {format(new Date(), 'MMMM yyyy', { locale: ptBR })}
            </DialogDescription>
          </DialogHeader>
          
          {selectedReport && (
            <Tabs defaultValue="charts" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="charts">Gráficos</TabsTrigger>
                <TabsTrigger value="data">Dados</TabsTrigger>
                <TabsTrigger value="settings">Configurações</TabsTrigger>
              </TabsList>
              
              <TabsContent value="charts" className="space-y-6">
                {selectedReport.id === 'financial' && (
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Evolução Financeira</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <AreaChart data={financialReportData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip formatter={(value) => formatCurrency(value)} />
                            <Area type="monotone" dataKey="receitas" stackId="1" stroke="#10b981" fill="#10b981" />
                            <Area type="monotone" dataKey="despesas" stackId="2" stroke="#ef4444" fill="#ef4444" />
                            <Line type="monotone" dataKey="lucro" stroke="#3b82f6" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {selectedReport.id === 'projects' && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Distribuição dos Projetos</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={projectsReportData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="status" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="count" fill="#3b82f6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}

                {selectedReport.id === 'employees' && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance dos Funcionários</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={employeePerformanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="performance" fill="#10b981" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}

                {selectedReport.id === 'performance' && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Produtividade Mensal</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyProductivityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="productivity" stroke="#3b82f6" name="Produtividade" />
                          <Line type="monotone" dataKey="satisfaction" stroke="#10b981" name="Satisfação" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              
              <TabsContent value="data">
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Os dados brutos do relatório apareceriam aqui em formato tabular.
                  </p>
                  
                  <div className="border rounded-lg p-4 bg-muted/20">
                    <h4 className="font-medium mb-2">Resumo Executivo</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Total de registros: {Math.floor(Math.random() * 1000) + 100}</li>
                      <li>• Período analisado: {format(dateRange?.from || new Date(), 'dd/MM/yyyy')} - {format(dateRange?.to || new Date(), 'dd/MM/yyyy')}</li>
                      <li>• Última atualização: {format(new Date(), 'dd/MM/yyyy HH:mm')}</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="settings">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Opções de Exportação</h4>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="w-4 h-4" />
                        PDF
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="w-4 h-4" />
                        Excel
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Mail className="w-4 h-4" />
                        Enviar por Email
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Compartilhamento</h4>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Share className="w-4 h-4" />
                        Copiar Link
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Printer className="w-4 h-4" />
                        Imprimir
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          )}
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowPreviewModal(false)}>
              Fechar
            </Button>
            <Button className="gap-2">
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
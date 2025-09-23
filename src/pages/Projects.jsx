// =================================================================
// PÁGINA DE PROJETOS - GESTÃO COMPLETA
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  FolderOpen,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  PlayCircle,
  PauseCircle,
  Target,
  TrendingUp,
  User
} from 'lucide-react'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'

const projectStatuses = [
  { value: 'all', label: 'Todos', color: 'bg-gray-500' },
  { value: 'planning', label: 'Planejamento', color: 'bg-yellow-500' },
  { value: 'in_progress', label: 'Em Andamento', color: 'bg-blue-500' },
  { value: 'completed', label: 'Concluído', color: 'bg-green-500' },
  { value: 'paused', label: 'Pausado', color: 'bg-orange-500' },
  { value: 'cancelled', label: 'Cancelado', color: 'bg-red-500' }
]

const priorities = [
  { value: 'low', label: 'Baixa', color: 'text-green-600' },
  { value: 'medium', label: 'Média', color: 'text-yellow-600' },
  { value: 'high', label: 'Alta', color: 'text-red-600' }
]

export default function Projects() {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [employees, setEmployees] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)

  // Form data
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    client: '',
    manager_id: '',
    team: [],
    status: 'planning',
    priority: 'medium',
    budget: '',
    start_date: '',
    end_date: '',
    category: '',
    tags: ''
  })

  useEffect(() => {
    setProjects(mockData.projects)
    setEmployees(mockData.employees)
    setFilteredProjects(mockData.projects)
  }, [])

  // Filtrar projetos
  useEffect(() => {
    let filtered = projects

    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.client.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(project => project.status === selectedStatus)
    }

    setFilteredProjects(filtered)
  }, [searchTerm, selectedStatus, projects])

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      client: '',
      manager_id: '',
      team: [],
      status: 'planning',
      priority: 'medium',
      budget: '',
      start_date: '',
      end_date: '',
      category: '',
      tags: ''
    })
  }

  const handleAdd = () => {
    const manager = employees.find(emp => emp.id === formData.manager_id)
    
    const newProject = {
      id: Date.now().toString(),
      ...formData,
      manager: manager?.full_name || '',
      progress: 0,
      spent: 0,
      tasks_completed: 0,
      tasks_total: 1,
      created_at: new Date().toISOString(),
      tags: formData.tags.split(',').map(tag => tag.trim()),
      budget: parseFloat(formData.budget) || 0
    }

    setProjects([newProject, ...projects])
    setShowAddModal(false)
    resetForm()
  }

  const handleEdit = () => {
    const manager = employees.find(emp => emp.id === formData.manager_id)
    
    const updatedProjects = projects.map(project =>
      project.id === selectedProject.id
        ? { 
            ...project, 
            ...formData,
            manager: manager?.full_name || project.manager,
            tags: formData.tags.split(',').map(tag => tag.trim()),
            budget: parseFloat(formData.budget) || project.budget
          }
        : project
    )
    
    setProjects(updatedProjects)
    setShowEditModal(false)
    setSelectedProject(null)
    resetForm()
  }

  const handleDelete = (projectId) => {
    setProjects(projects.filter(project => project.id !== projectId))
  }

  const openEditModal = (project) => {
    setSelectedProject(project)
    setFormData({
      name: project.name,
      description: project.description,
      client: project.client,
      manager_id: project.manager_id,
      team: project.team || [],
      status: project.status,
      priority: project.priority || 'medium',
      budget: project.budget.toString(),
      start_date: project.start_date,
      end_date: project.end_date,
      category: project.category || '',
      tags: project.tags ? project.tags.join(', ') : ''
    })
    setShowEditModal(true)
  }

  const openViewModal = (project) => {
    setSelectedProject(project)
    setShowViewModal(true)
  }

  const getStatusInfo = (status) => {
    return projectStatuses.find(s => s.value === status) || projectStatuses[0]
  }

  const getPriorityInfo = (priority) => {
    return priorities.find(p => p.value === priority) || priorities[1]
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  const calculateDaysRemaining = (endDate) => {
    const today = new Date()
    const end = new Date(endDate)
    const diffTime = end - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getTeamMembers = (teamIds) => {
    if (!teamIds || teamIds.length === 0) return []
    return employees.filter(emp => teamIds.includes(emp.id))
  }

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projetos</h1>
          <p className="text-muted-foreground">
            Gerencie seus projetos e acompanhe o progresso
          </p>
        </div>
        
        <Button onClick={() => setShowAddModal(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Projeto
        </Button>
      </div>

      {/* Métricas Rápidas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">projetos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
            <PlayCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {projects.filter(p => p.status === 'in_progress').length}
            </div>
            <p className="text-xs text-muted-foreground">ativos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Concluídos</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {projects.filter(p => p.status === 'completed').length}
            </div>
            <p className="text-xs text-muted-foreground">finalizados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orçamento Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(projects.reduce((acc, p) => acc + (p.budget || 0), 0))}
            </div>
            <p className="text-xs text-muted-foreground">investimento</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Buscar projetos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {projectStatuses.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Projetos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {project.client}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <Badge 
                      className={`${getStatusInfo(project.status).color} text-white`}
                    >
                      {getStatusInfo(project.status).label}
                    </Badge>
                    
                    <Badge 
                      variant="outline" 
                      className={getPriorityInfo(project.priority).color}
                    >
                      {getPriorityInfo(project.priority).label}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
                
                {/* Progresso */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progresso</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{project.tasks_completed}/{project.tasks_total} tarefas</span>
                    <span>{calculateDaysRemaining(project.end_date)} dias</span>
                  </div>
                </div>
                
                {/* Orçamento */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Orçamento</span>
                  <div className="text-right">
                    <div className="font-medium">{formatCurrency(project.budget)}</div>
                    <div className="text-xs text-muted-foreground">
                      Gasto: {formatCurrency(project.spent || 0)}
                    </div>
                  </div>
                </div>
                
                {/* Gerente */}
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{project.manager}</span>
                </div>
                
                {/* Equipe */}
                {project.team && project.team.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div className="flex -space-x-2">
                      {getTeamMembers(project.team).slice(0, 3).map((member) => (
                        <Avatar key={member.id} className="w-6 h-6 border-2 border-background">
                          <AvatarFallback className="text-xs bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {project.team.length > 3 && (
                        <div className="w-6 h-6 bg-muted rounded-full border-2 border-background flex items-center justify-center text-xs">
                          +{project.team.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Ações */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openViewModal(project)}
                    className="flex-1"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Ver
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditModal(project)}
                    className="flex-1"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                  
                  {user?.role === 'super_admin' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(project.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal Adicionar */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Novo Projeto</DialogTitle>
            <DialogDescription>
              Criar um novo projeto para sua empresa
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Projeto</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Digite o nome do projeto"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="client">Cliente</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                  placeholder="Nome do cliente"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Descreva o projeto..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="manager_id">Gerente</Label>
                <Select value={formData.manager_id} onValueChange={(value) => setFormData({...formData, manager_id: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o gerente" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.filter(emp => emp.role === 'manager' || emp.role === 'admin').map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.full_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Desenvolvimento">Desenvolvimento</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Consultoria">Consultoria</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projectStatuses.slice(1).map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="priority">Prioridade</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority.value} value={priority.value}>
                        {priority.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="budget">Orçamento (R$)</Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_date">Data de Início</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="end_date">Data de Término</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                placeholder="React, Website, Frontend (separado por vírgula)"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowAddModal(false); resetForm(); }}>
              Cancelar
            </Button>
            <Button onClick={handleAdd}>Criar Projeto</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Editar */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Projeto</DialogTitle>
            <DialogDescription>
              Atualizar informações do projeto
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_name">Nome do Projeto</Label>
                <Input
                  id="edit_name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit_client">Cliente</Label>
                <Input
                  id="edit_client"
                  value={formData.client}
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_description">Descrição</Label>
              <Textarea
                id="edit_description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projectStatuses.slice(1).map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit_priority">Prioridade</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority.value} value={priority.value}>
                        {priority.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit_budget">Orçamento (R$)</Label>
                <Input
                  id="edit_budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_start_date">Data de Início</Label>
                <Input
                  id="edit_start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit_end_date">Data de Término</Label>
                <Input
                  id="edit_end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowEditModal(false); resetForm(); }}>
              Cancelar
            </Button>
            <Button onClick={handleEdit}>Salvar</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Visualizar */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detalhes do Projeto</DialogTitle>
          </DialogHeader>
          
          {selectedProject && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedProject.name}</h2>
                  <p className="text-muted-foreground">{selectedProject.client}</p>
                </div>
                
                <div className="flex gap-2">
                  <Badge className={`${getStatusInfo(selectedProject.status).color} text-white`}>
                    {getStatusInfo(selectedProject.status).label}
                  </Badge>
                  <Badge variant="outline" className={getPriorityInfo(selectedProject.priority).color}>
                    {getPriorityInfo(selectedProject.priority).label}
                  </Badge>
                </div>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                  <TabsTrigger value="team">Equipe</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="budget">Orçamento</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Descrição</h4>
                    <p className="text-muted-foreground">{selectedProject.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progresso Geral</span>
                      <span>{selectedProject.progress}%</span>
                    </div>
                    <Progress value={selectedProject.progress} className="h-3" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{selectedProject.tasks_completed} de {selectedProject.tasks_total} tarefas concluídas</span>
                      <span>{calculateDaysRemaining(selectedProject.end_date)} dias restantes</span>
                    </div>
                  </div>

                  {selectedProject.tags && selectedProject.tags.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="team">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Gerente do Projeto</h4>
                      <p>{selectedProject.manager}</p>
                    </div>
                    
                    {selectedProject.team && selectedProject.team.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Membros da Equipe</h4>
                        <div className="space-y-2">
                          {getTeamMembers(selectedProject.team).map((member) => (
                            <div key={member.id} className="flex items-center gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                  {member.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{member.full_name}</p>
                                <p className="text-sm text-muted-foreground">{member.position}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>
                
                <TabsContent value="timeline">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Data de Início</h4>
                        <p className="text-muted-foreground">{formatDate(selectedProject.start_date)}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Data de Término</h4>
                        <p className="text-muted-foreground">{formatDate(selectedProject.end_date)}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Duração do Projeto</h4>
                      <p className="text-muted-foreground">
                        {Math.ceil((new Date(selectedProject.end_date) - new Date(selectedProject.start_date)) / (1000 * 60 * 60 * 24))} dias
                      </p>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="budget">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Orçamento Total</h4>
                        <p className="text-2xl font-bold text-green-600">
                          {formatCurrency(selectedProject.budget)}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Valor Gasto</h4>
                        <p className="text-2xl font-bold text-red-600">
                          {formatCurrency(selectedProject.spent || 0)}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Saldo Restante</h4>
                      <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(selectedProject.budget - (selectedProject.spent || 0))}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uso do Orçamento</span>
                        <span>
                          {Math.round(((selectedProject.spent || 0) / selectedProject.budget) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={((selectedProject.spent || 0) / selectedProject.budget) * 100} 
                        className="h-3"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
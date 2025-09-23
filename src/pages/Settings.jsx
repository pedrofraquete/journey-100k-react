// =================================================================
// PÁGINA CONFIGURAÇÕES - ADMINISTRAÇÃO DO SISTEMA
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { 
  Settings as SettingsIcon,
  Building2,
  Users,
  Bell,
  Shield,
  Database,
  Mail,
  Palette,
  Globe,
  Save,
  Upload,
  Download,
  RefreshCw,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Sun,
  Moon,
  Monitor,
  Lock,
  Unlock,
  Eye,
  EyeOff
} from 'lucide-react'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'

const themes = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor }
]

const languages = [
  { value: 'pt-BR', label: 'Português (BR)', flag: '🇧🇷' },
  { value: 'en-US', label: 'English (US)', flag: '🇺🇸' },
  { value: 'es-ES', label: 'Español', flag: '🇪🇸' }
]

const timezones = [
  { value: 'America/Sao_Paulo', label: 'São Paulo (GMT-3)' },
  { value: 'America/New_York', label: 'New York (GMT-5)' },
  { value: 'Europe/London', label: 'London (GMT+0)' }
]

const currencies = [
  { value: 'BRL', label: 'Real Brasileiro (R$)', symbol: 'R$' },
  { value: 'USD', label: 'Dólar Americano ($)', symbol: '$' },
  { value: 'EUR', label: 'Euro (€)', symbol: '€' }
]

export default function Settings() {
  const { user } = useAuth()
  const [settings, setSettings] = useState(mockData.settings)
  const [employees, setEmployees] = useState(mockData.employees)
  const [unsavedChanges, setUnsavedChanges] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Estados locais para diferentes seções
  const [companySettings, setCompanySettings] = useState(settings.company)
  const [systemSettings, setSystemSettings] = useState(settings.system)
  const [notificationSettings, setNotificationSettings] = useState(settings.notifications)

  useEffect(() => {
    setEmployees(mockData.employees)
  }, [])

  const handleSave = (section) => {
    const updatedSettings = {
      ...settings,
      [section]: section === 'company' ? companySettings :
                 section === 'system' ? systemSettings :
                 notificationSettings
    }
    
    setSettings(updatedSettings)
    setUnsavedChanges(false)
    
    // Simular salvamento
    console.log('Configurações salvas:', updatedSettings)
  }

  const handleUserRoleChange = (userId, newRole) => {
    const updatedEmployees = employees.map(emp =>
      emp.id === userId ? { ...emp, role: newRole } : emp
    )
    setEmployees(updatedEmployees)
  }

  const handleUserStatusToggle = (userId) => {
    const updatedEmployees = employees.map(emp =>
      emp.id === userId ? { ...emp, is_active: !emp.is_active } : emp
    )
    setEmployees(updatedEmployees)
  }

  const handleBackup = () => {
    // Simular backup
    const backupData = {
      timestamp: new Date().toISOString(),
      data: { settings, employees, ...mockData }
    }
    console.log('Backup criado:', backupData)
  }

  const handleRestore = () => {
    // Simular restore
    console.log('Sistema restaurado')
  }

  const getRoleColor = (role) => {
    const colors = {
      'super_admin': 'bg-purple-500',
      'admin': 'bg-red-500',
      'manager': 'bg-blue-500',
      'employee': 'bg-green-500'
    }
    return colors[role] || 'bg-gray-500'
  }

  const getRoleLabel = (role) => {
    const labels = {
      'super_admin': 'Super Admin',
      'admin': 'Admin',
      'manager': 'Gerente',
      'employee': 'Funcionário'
    }
    return labels[role] || role
  }

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Configurações</h1>
          <p className="text-muted-foreground">
            Gerencie as configurações do sistema e da empresa
          </p>
        </div>
        
        {unsavedChanges && (
          <div className="flex items-center gap-2 text-orange-600">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm">Alterações não salvas</span>
          </div>
        )}
      </div>

      <Tabs defaultValue="company" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="company">Empresa</TabsTrigger>
          <TabsTrigger value="system">Sistema</TabsTrigger>
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
          <TabsTrigger value="advanced">Avançado</TabsTrigger>
        </TabsList>
        
        {/* Tab Empresa */}
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Informações da Empresa
              </CardTitle>
              <CardDescription>
                Configurações gerais da sua empresa
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Nome da Empresa</Label>
                  <Input
                    id="company-name"
                    value={companySettings.name}
                    onChange={(e) => {
                      setCompanySettings({...companySettings, name: e.target.value})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company-website">Website</Label>
                  <Input
                    id="company-website"
                    type="url"
                    value={companySettings.website}
                    onChange={(e) => {
                      setCompanySettings({...companySettings, website: e.target.value})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company-email">Email</Label>
                  <Input
                    id="company-email"
                    type="email"
                    value={companySettings.email}
                    onChange={(e) => {
                      setCompanySettings({...companySettings, email: e.target.value})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company-phone">Telefone</Label>
                  <Input
                    id="company-phone"
                    value={companySettings.phone}
                    onChange={(e) => {
                      setCompanySettings({...companySettings, phone: e.target.value})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company-address">Endereço</Label>
                <Textarea
                  id="company-address"
                  value={companySettings.address}
                  onChange={(e) => {
                    setCompanySettings({...companySettings, address: e.target.value})
                    setUnsavedChanges(true)
                  }}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Logo da Empresa</Label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <Button variant="outline" className="gap-2">
                      <Upload className="w-4 h-4" />
                      Fazer Upload
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG até 2MB. Recomendado: 200x200px
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSave('company')} className="gap-2">
                  <Save className="w-4 h-4" />
                  Salvar Alterações
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Sistema */}
        <TabsContent value="system">
          <div className="space-y-6">
            
            {/* Aparência */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Aparência
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Tema</Label>
                  <Select 
                    value={systemSettings.theme} 
                    onValueChange={(value) => {
                      setSystemSettings({...systemSettings, theme: value})
                      setUnsavedChanges(true)
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {themes.map((theme) => {
                        const Icon = theme.icon
                        return (
                          <SelectItem key={theme.value} value={theme.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              {theme.label}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Localização */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Idioma</Label>
                    <Select 
                      value={systemSettings.language} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, language: value})
                        setUnsavedChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            <div className="flex items-center gap-2">
                              <span>{lang.flag}</span>
                              {lang.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Fuso Horário</Label>
                    <Select 
                      value={systemSettings.timezone} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, timezone: value})
                        setUnsavedChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz.value} value={tz.value}>
                            {tz.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Moeda</Label>
                    <Select 
                      value={systemSettings.currency} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, currency: value})
                        setUnsavedChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.value} value={currency.value}>
                            <div className="flex items-center gap-2">
                              <span className="font-mono">{currency.symbol}</span>
                              {currency.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Formato de Data</Label>
                    <Select 
                      value={systemSettings.date_format} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, date_format: value})
                        setUnsavedChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => handleSave('system')} className="gap-2">
                <Save className="w-4 h-4" />
                Salvar Configurações
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Tab Usuários */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Gerenciamento de Usuários
              </CardTitle>
              <CardDescription>
                Gerencie permissões e status dos usuários
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employees.map((employee, index) => (
                  <motion.div
                    key={employee.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                          {employee.avatar || employee.full_name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{employee.full_name}</h3>
                          <Badge 
                            className={`${getRoleColor(employee.role)} text-white`}
                          >
                            {getRoleLabel(employee.role)}
                          </Badge>
                          {!employee.is_active && (
                            <Badge variant="destructive">Inativo</Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{employee.email}</span>
                          <span>•</span>
                          <span>{employee.department}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Select 
                        value={employee.role} 
                        onValueChange={(value) => handleUserRoleChange(employee.id, value)}
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employee">Funcionário</SelectItem>
                          <SelectItem value="manager">Gerente</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          {user?.role === 'super_admin' && (
                            <SelectItem value="super_admin">Super Admin</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                      
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={employee.is_active}
                          onCheckedChange={() => handleUserStatusToggle(employee.id)}
                        />
                        <Label className="text-sm">
                          {employee.is_active ? 'Ativo' : 'Inativo'}
                        </Label>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Notificações */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Configurações de Notificações
              </CardTitle>
              <CardDescription>
                Configure quando e como receber notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificações por Email</h4>
                    <p className="text-sm text-muted-foreground">
                      Receber notificações importantes por email
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.email}
                    onCheckedChange={(checked) => {
                      setNotificationSettings({...notificationSettings, email: checked})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificações Push</h4>
                    <p className="text-sm text-muted-foreground">
                      Notificações no navegador em tempo real
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.push}
                    onCheckedChange={(checked) => {
                      setNotificationSettings({...notificationSettings, push: checked})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificações de Chat</h4>
                    <p className="text-sm text-muted-foreground">
                      Avisos sobre novas mensagens
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.chat}
                    onCheckedChange={(checked) => {
                      setNotificationSettings({...notificationSettings, chat: checked})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Atualizações de Projetos</h4>
                    <p className="text-sm text-muted-foreground">
                      Notificações sobre progresso dos projetos
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.project_updates}
                    onCheckedChange={(checked) => {
                      setNotificationSettings({...notificationSettings, project_updates: checked})
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSave('notifications')} className="gap-2">
                  <Save className="w-4 h-4" />
                  Salvar Preferências
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Avançado */}
        <TabsContent value="advanced">
          <div className="space-y-6">
            
            {/* Backup & Restore */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Backup & Restore
                </CardTitle>
                <CardDescription>
                  Gerencie backups do sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Backup Automático</h4>
                    <p className="text-sm text-muted-foreground">
                      Backup diário às 02:00
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex gap-4">
                  <Button onClick={handleBackup} className="gap-2">
                    <Download className="w-4 h-4" />
                    Criar Backup
                  </Button>
                  
                  <Button variant="outline" onClick={handleRestore} className="gap-2">
                    <Upload className="w-4 h-4" />
                    Restaurar Backup
                  </Button>
                </div>

                <div className="text-xs text-muted-foreground">
                  <p>Último backup: 25/09/2025 às 02:00</p>
                  <p>Próximo backup: 26/09/2025 às 02:00</p>
                </div>
              </CardContent>
            </Card>

            {/* Segurança */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Segurança
                </CardTitle>
                <CardDescription>
                  Configurações de segurança do sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Autenticação de Dois Fatores</h4>
                    <p className="text-sm text-muted-foreground">
                      Adicione uma camada extra de segurança
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Login por IP Restrito</h4>
                    <p className="text-sm text-muted-foreground">
                      Permitir login apenas de IPs específicos
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Timeout de Sessão</h4>
                    <p className="text-sm text-muted-foreground">
                      Logout automático após inatividade
                    </p>
                  </div>
                  <Select defaultValue="30">
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="60">1 hora</SelectItem>
                      <SelectItem value="120">2 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Zona de Perigo */}
            <Card className="border-red-200 dark:border-red-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  Zona de Perigo
                </CardTitle>
                <CardDescription>
                  Ações irreversíveis que podem afetar o sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
                  <div>
                    <h4 className="font-medium text-red-700">Limpar Cache do Sistema</h4>
                    <p className="text-sm text-muted-foreground">
                      Remove todos os arquivos temporários e cache
                    </p>
                  </div>
                  <Button variant="destructive" className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Limpar Cache
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
                  <div>
                    <h4 className="font-medium text-red-700">Reset Completo</h4>
                    <p className="text-sm text-muted-foreground">
                      Restaura o sistema ao estado inicial (CUIDADO!)
                    </p>
                  </div>
                  <Button variant="destructive" className="gap-2">
                    <Trash2 className="w-4 h-4" />
                    Reset Sistema
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
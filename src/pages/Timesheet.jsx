// =================================================================
// PÁGINA PONTO DIGITAL - CONTROLE DE PONTO
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Clock, 
  LogIn, 
  LogOut, 
  Coffee, 
  Calendar as CalendarIcon,
  Users, 
  UserCheck, 
  UserX,
  Timer,
  TrendingUp,
  Download,
  Filter,
  Search,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  BarChart3
} from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

// Dados para gráficos
const weeklyHoursData = [
  { day: 'Seg', hours: 8.5, target: 8 },
  { day: 'Ter', hours: 8.2, target: 8 },
  { day: 'Qua', hours: 7.8, target: 8 },
  { day: 'Qui', hours: 9.1, target: 8 },
  { day: 'Sex', hours: 8.4, target: 8 },
  { day: 'Sab', hours: 4.0, target: 4 },
  { day: 'Dom', hours: 0, target: 0 }
]

const monthlyAttendanceData = [
  { month: 'Jul', present: 22, absent: 1, late: 3 },
  { month: 'Ago', present: 23, absent: 0, late: 2 },
  { month: 'Set', present: 20, absent: 2, late: 1 }
]

export default function Timesheet() {
  const { user } = useAuth()
  const [timesheets, setTimesheets] = useState([])
  const [employees, setEmployees] = useState([])
  const [filteredTimesheets, setFilteredTimesheets] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [searchTerm, setSearchTerm] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isWorking, setIsWorking] = useState(false)
  const [todayRecord, setTodayRecord] = useState(null)
  const [showCheckInModal, setShowCheckInModal] = useState(false)
  const [showBreakModal, setShowBreakModal] = useState(false)

  useEffect(() => {
    setTimesheets(mockData.timesheet)
    setEmployees(mockData.employees)
    setFilteredTimesheets(mockData.timesheet)
    
    // Verificar se há registro de hoje para o usuário logado
    const today = format(new Date(), 'yyyy-MM-dd')
    const userToday = mockData.timesheet.find(t => 
      t.employee_id === user?.id && t.date === today
    )
    setTodayRecord(userToday)
    setIsWorking(userToday?.check_in && !userToday?.check_out)
  }, [user])

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Filtrar registros
  useEffect(() => {
    let filtered = timesheets
    const dateStr = format(selectedDate, 'yyyy-MM-dd')

    if (selectedEmployee !== 'all') {
      filtered = filtered.filter(record => record.employee_id === selectedEmployee)
    }

    if (selectedDate) {
      filtered = filtered.filter(record => record.date === dateStr)
    }

    if (searchTerm) {
      filtered = filtered.filter(record =>
        record.employee_name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredTimesheets(filtered)
  }, [selectedEmployee, selectedDate, searchTerm, timesheets])

  const formatTime = (timeString) => {
    if (!timeString) return '-'
    return timeString.slice(0, 5) // Remove seconds
  }

  const formatHours = (hours) => {
    if (!hours || hours === 0) return '-'
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return `${h}h ${m}m`
  }

  const getStatusColor = (status) => {
    const colors = {
      'present': 'bg-green-500',
      'absent': 'bg-red-500',
      'late': 'bg-yellow-500',
      'partial': 'bg-orange-500'
    }
    return colors[status] || 'bg-gray-500'
  }

  const getStatusLabel = (status) => {
    const labels = {
      'present': 'Presente',
      'absent': 'Ausente',
      'late': 'Atrasado',
      'partial': 'Parcial'
    }
    return labels[status] || status
  }

  const handleCheckIn = () => {
    const now = new Date()
    const timeStr = now.toTimeString().slice(0, 8)
    const dateStr = format(now, 'yyyy-MM-dd')
    
    const newRecord = {
      id: Date.now().toString(),
      employee_id: user?.id,
      employee_name: user?.full_name,
      date: dateStr,
      check_in: timeStr,
      check_out: null,
      break_start: null,
      break_end: null,
      hours_worked: 0,
      overtime: 0,
      status: 'present'
    }

    setTimesheets([newRecord, ...timesheets])
    setTodayRecord(newRecord)
    setIsWorking(true)
    setShowCheckInModal(false)
  }

  const handleCheckOut = () => {
    if (!todayRecord) return

    const now = new Date()
    const timeStr = now.toTimeString().slice(0, 8)
    
    // Calcular horas trabalhadas (simplificado)
    const checkInTime = new Date(`2000-01-01T${todayRecord.check_in}`)
    const checkOutTime = new Date(`2000-01-01T${timeStr}`)
    const workingHours = (checkOutTime - checkInTime) / (1000 * 60 * 60)
    
    const updatedRecord = {
      ...todayRecord,
      check_out: timeStr,
      hours_worked: Math.max(0, workingHours),
      overtime: Math.max(0, workingHours - 8)
    }

    setTimesheets(timesheets.map(t => 
      t.id === todayRecord.id ? updatedRecord : t
    ))
    setTodayRecord(updatedRecord)
    setIsWorking(false)
  }

  const handleStartBreak = () => {
    if (!todayRecord) return

    const now = new Date()
    const timeStr = now.toTimeString().slice(0, 8)
    
    const updatedRecord = {
      ...todayRecord,
      break_start: timeStr
    }

    setTimesheets(timesheets.map(t => 
      t.id === todayRecord.id ? updatedRecord : t
    ))
    setTodayRecord(updatedRecord)
    setShowBreakModal(false)
  }

  const handleEndBreak = () => {
    if (!todayRecord) return

    const now = new Date()
    const timeStr = now.toTimeString().slice(0, 8)
    
    const updatedRecord = {
      ...todayRecord,
      break_end: timeStr
    }

    setTimesheets(timesheets.map(t => 
      t.id === todayRecord.id ? updatedRecord : t
    ))
    setTodayRecord(updatedRecord)
  }

  // Estatísticas
  const totalEmployees = employees.length
  const presentToday = filteredTimesheets.filter(t => t.status === 'present').length
  const absentToday = filteredTimesheets.filter(t => t.status === 'absent').length
  const avgHours = filteredTimesheets.reduce((acc, t) => acc + (t.hours_worked || 0), 0) / (filteredTimesheets.length || 1)

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Ponto Digital</h1>
          <p className="text-muted-foreground">
            Controle de ponto e acompanhamento de jornada
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Relatório
          </Button>
          
          <div className="text-right">
            <div className="text-2xl font-mono font-bold">
              {format(currentTime, 'HH:mm:ss')}
            </div>
            <div className="text-sm text-muted-foreground">
              {format(currentTime, "EEEE, dd 'de' MMMM", { locale: ptBR })}
            </div>
          </div>
        </div>
      </div>

      {/* Painel do Funcionário */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Timer className="w-5 h-5" />
            Meu Ponto Hoje
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            
            {/* Status atual */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className={`w-4 h-4 rounded-full ${
                  isWorking ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                }`} />
                <span className="font-medium">
                  {isWorking ? 'Trabalhando' : 'Fora do horário'}
                </span>
              </div>

              {todayRecord && (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Entrada</p>
                    <p className="font-mono font-bold text-lg">
                      {formatTime(todayRecord.check_in)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">Saída</p>
                    <p className="font-mono font-bold text-lg">
                      {formatTime(todayRecord.check_out) || '--:--'}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">Intervalo</p>
                    <p className="font-mono">
                      {formatTime(todayRecord.break_start)} - {formatTime(todayRecord.break_end)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground">Horas</p>
                    <p className="font-bold">
                      {formatHours(todayRecord.hours_worked)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Ações de ponto */}
            <div className="flex flex-col gap-2">
              {!todayRecord ? (
                <Button onClick={() => setShowCheckInModal(true)} className="gap-2" size="lg">
                  <LogIn className="w-5 h-5" />
                  Registrar Entrada
                </Button>
              ) : (
                <>
                  {isWorking && !todayRecord.check_out && (
                    <Button onClick={handleCheckOut} className="gap-2" size="lg">
                      <LogOut className="w-5 h-5" />
                      Registrar Saída
                    </Button>
                  )}
                  
                  {isWorking && !todayRecord.break_start && (
                    <Button 
                      onClick={() => setShowBreakModal(true)} 
                      variant="outline" 
                      className="gap-2"
                    >
                      <Pause className="w-5 h-5" />
                      Iniciar Intervalo
                    </Button>
                  )}
                  
                  {isWorking && todayRecord.break_start && !todayRecord.break_end && (
                    <Button onClick={handleEndBreak} variant="outline" className="gap-2">
                      <Play className="w-5 h-5" />
                      Finalizar Intervalo
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métricas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">funcionários</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Presentes</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{presentToday}</div>
            <p className="text-xs text-muted-foreground">hoje</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ausentes</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{absentToday}</div>
            <p className="text-xs text-muted-foreground">hoje</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Média Horas</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {avgHours.toFixed(1)}h
            </div>
            <p className="text-xs text-muted-foreground">por dia</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Horas Semanais */}
        <Card>
          <CardHeader>
            <CardTitle>Horas Trabalhadas - Semana</CardTitle>
            <CardDescription>
              Comparação com meta diária
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyHoursData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => `${value}h`} />
                <Bar dataKey="target" fill="#e5e7eb" name="Meta" />
                <Bar dataKey="hours" fill="#3b82f6" name="Trabalhadas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Frequência Mensal */}
        <Card>
          <CardHeader>
            <CardTitle>Frequência Mensal</CardTitle>
            <CardDescription>
              Presença, faltas e atrasos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#10b981" name="Presente" />
                <Bar dataKey="late" fill="#f59e0b" name="Atrasos" />
                <Bar dataKey="absent" fill="#ef4444" name="Faltas" />
              </BarChart>
            </ResponsiveContainer>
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
                  placeholder="Buscar funcionários..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {employees.map((emp) => (
                  <SelectItem key={emp.id} value={emp.id}>
                    {emp.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  {format(selectedDate, "dd/MM/yyyy")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Registros */}
      <Card>
        <CardHeader>
          <CardTitle>
            Registros do Dia ({format(selectedDate, "dd/MM/yyyy")})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTimesheets.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                      {record.employee_name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{record.employee_name}</h3>
                      <Badge 
                        className={`${getStatusColor(record.status)} text-white`}
                      >
                        {getStatusLabel(record.status)}
                      </Badge>
                    </div>
                    
                    {record.absence_reason && (
                      <p className="text-sm text-muted-foreground">
                        {record.absence_reason}
                      </p>
                    )}
                  </div>
                </div>

                {record.status !== 'absent' ? (
                  <div className="grid grid-cols-4 gap-6 text-sm">
                    <div className="text-center">
                      <p className="text-muted-foreground">Entrada</p>
                      <p className="font-mono font-semibold">
                        {formatTime(record.check_in)}
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-muted-foreground">Saída</p>
                      <p className="font-mono font-semibold">
                        {formatTime(record.check_out)}
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-muted-foreground">Intervalo</p>
                      <p className="font-mono text-xs">
                        {record.break_start ? 
                          `${formatTime(record.break_start)} - ${formatTime(record.break_end)}` 
                          : '-'
                        }
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-muted-foreground">Horas</p>
                      <p className="font-semibold">
                        {formatHours(record.hours_worked)}
                      </p>
                      {record.overtime > 0 && (
                        <p className="text-xs text-green-600">
                          +{formatHours(record.overtime)} extra
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-right">
                    <Badge variant="destructive">Ausente</Badge>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modal Check-in */}
      <Dialog open={showCheckInModal} onOpenChange={setShowCheckInModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Entrada</DialogTitle>
            <DialogDescription>
              Confirme o registro da sua entrada
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-mono font-bold mb-2">
                {format(currentTime, 'HH:mm:ss')}
              </div>
              <div className="text-muted-foreground">
                {format(currentTime, "EEEE, dd 'de' MMMM", { locale: ptBR })}
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800 dark:text-green-300">
                  Entrada registrada
                </p>
                <p className="text-sm text-green-600 dark:text-green-400">
                  Seu horário de trabalho iniciará agora
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCheckInModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCheckIn} className="gap-2">
              <LogIn className="w-4 h-4" />
              Confirmar Entrada
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Break */}
      <Dialog open={showBreakModal} onOpenChange={setShowBreakModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Iniciar Intervalo</DialogTitle>
            <DialogDescription>
              Registrar início do seu intervalo/almoço
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-mono font-bold mb-2">
                {format(currentTime, 'HH:mm:ss')}
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
              <Coffee className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-800 dark:text-yellow-300">
                  Intervalo iniciado
                </p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  Lembre-se de registrar o retorno
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowBreakModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleStartBreak} className="gap-2">
              <Pause className="w-4 h-4" />
              Iniciar Intervalo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
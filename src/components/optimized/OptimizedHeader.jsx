// =================================================================
// HEADER OTIMIZADO - PERFORMANCE OPTIMIZED HEADER
// =================================================================

import { memo, useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { usePerformanceMetrics, useStableCallback } from '@/hooks/usePerformance'
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  Moon, 
  Sun,
  ChevronDown,
  MessageSquare,
  Calendar,
  HelpCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mover dados mock para fora do componente
const mockNotifications = [
  {
    id: 1,
    title: 'Nova mensagem no chat',
    message: 'João Marcos enviou uma mensagem',
    time: '2 min atrás',
    type: 'message',
    unread: true
  },
  {
    id: 2,
    title: 'Projeto atualizado',
    message: 'Sistema ERP teve progresso atualizado',
    time: '15 min atrás',
    type: 'project',
    unread: true
  },
  {
    id: 3,
    title: 'Pagamento recebido',
    message: 'Cliente ABC efetuou pagamento',
    time: '1 hora atrás',
    type: 'financial',
    unread: false
  }
]

// Componente de Notificação memoizado
const NotificationItem = memo(function NotificationItem({ notification }) {
  const itemClasses = useMemo(() => cn(
    "px-4 py-3 hover:bg-muted/50 cursor-pointer border-l-2 transition-colors",
    notification.unread 
      ? "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20" 
      : "border-l-transparent"
  ), [notification.unread])

  const indicatorClasses = useMemo(() => cn(
    "w-2 h-2 rounded-full mt-2 flex-shrink-0",
    notification.type === 'message' && "bg-green-500",
    notification.type === 'project' && "bg-blue-500",
    notification.type === 'financial' && "bg-yellow-500"
  ), [notification.type])

  return (
    <div className={itemClasses}>
      <div className="flex items-start gap-3">
        <div className={indicatorClasses} />
        
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm">
            {notification.title}
          </p>
          <p className="text-sm text-muted-foreground truncate">
            {notification.message}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {notification.time}
          </p>
        </div>
      </div>
    </div>
  )
})

// Componente do Dropdown de Notificações
const NotificationsDropdown = memo(function NotificationsDropdown({ 
  showNotifications, 
  unreadCount, 
  onClose 
}) {
  if (!showNotifications) return null

  return (
    <div className="absolute right-0 mt-2 w-80 bg-popover border rounded-lg shadow-lg py-2 z-50">
      <div className="px-4 py-2 border-b">
        <h3 className="font-medium">Notificações</h3>
        <p className="text-sm text-muted-foreground">
          {unreadCount} não lidas
        </p>
      </div>
      
      <div className="max-h-80 overflow-y-auto">
        {mockNotifications.map((notification) => (
          <NotificationItem 
            key={notification.id} 
            notification={notification} 
          />
        ))}
      </div>
      
      <div className="px-4 py-2 border-t">
        <Button variant="ghost" size="sm" className="w-full">
          Ver todas as notificações
        </Button>
      </div>
    </div>
  )
})

// Componente do Menu do Usuário
const UserMenuDropdown = memo(function UserMenuDropdown({ 
  showUserMenu, 
  user, 
  onSignOut 
}) {
  if (!showUserMenu) return null

  return (
    <div className="absolute right-0 mt-2 w-56 bg-popover border rounded-lg shadow-lg py-2 z-50">
      <div className="px-4 py-2 border-b">
        <p className="font-medium">{user?.full_name || 'Usuário'}</p>
        <p className="text-sm text-muted-foreground">
          {user?.email || 'email@exemplo.com'}
        </p>
      </div>

      <div className="py-1">
        <Button
          variant="ghost"
          className="w-full justify-start px-4 py-2 h-auto"
        >
          <User className="w-4 h-4 mr-2" />
          Meu Perfil
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start px-4 py-2 h-auto"
        >
          <Settings className="w-4 h-4 mr-2" />
          Configurações
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start px-4 py-2 h-auto"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Mensagens
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start px-4 py-2 h-auto"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Agenda
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start px-4 py-2 h-auto"
        >
          <HelpCircle className="w-4 h-4 mr-2" />
          Ajuda
        </Button>
      </div>

      <div className="border-t pt-1">
        <Button
          variant="ghost"
          onClick={onSignOut}
          className="w-full justify-start px-4 py-2 h-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sair
        </Button>
      </div>
    </div>
  )
})

const OptimizedHeader = memo(function OptimizedHeader() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const { user, signOut } = useAuth()
  const { renderCount } = usePerformanceMetrics('OptimizedHeader')
  
  const notificationRef = useRef(null)
  const userMenuRef = useRef(null)

  // Callbacks estáveis
  const handleSearch = useStableCallback((e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log('Buscar por:', searchQuery)
      // Implementar busca global aqui
    }
  }, [searchQuery])

  const handleSignOut = useStableCallback(async () => {
    await signOut()
  }, [signOut])

  const getInitials = useStableCallback((name) => {
    if (!name) return 'U'
    return name.split(' ')
      .map(word => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }, [])

  const toggleTheme = useStableCallback(() => {
    const newTheme = !darkMode
    setDarkMode(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  const toggleNotifications = useStableCallback(() => {
    setShowNotifications(!showNotifications)
  }, [showNotifications])

  const toggleUserMenu = useStableCallback(() => {
    setShowUserMenu(!showUserMenu)
  }, [showUserMenu])

  // Fechar dropdowns ao clicar fora - com debounce
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }

    let timeoutId
    const debouncedClick = (event) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => handleClickOutside(event), 50)
    }

    document.addEventListener('mousedown', debouncedClick)
    return () => {
      document.removeEventListener('mousedown', debouncedClick)
      clearTimeout(timeoutId)
    }
  }, [])

  // Verificar tema do sistema
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark' || (!savedTheme && systemTheme)) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Memoizar contagem de não lidas
  const unreadCount = useMemo(() => 
    mockNotifications.filter(n => n.unread).length,
    []
  )

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Busca Global */}
        <div className="flex-1 max-w-md">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="search"
              placeholder="Buscar em tudo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 w-full bg-muted/50 border-0 focus-visible:ring-1"
            />
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          
          {/* Toggle Tema */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>

          {/* Notificações */}
          <div className="relative" ref={notificationRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleNotifications}
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>

            <NotificationsDropdown 
              showNotifications={showNotifications}
              unreadCount={unreadCount}
              onClose={() => setShowNotifications(false)}
            />
          </div>

          {/* Menu do Usuário */}
          <div className="relative" ref={userMenuRef}>
            <Button
              variant="ghost"
              onClick={toggleUserMenu}
              className="flex items-center gap-2 px-3 py-2 h-auto"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                {getInitials(user?.full_name)}
              </div>
              
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium">
                  {user?.full_name || 'Usuário'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.position || user?.role || 'Usuário'}
                </p>
              </div>
              
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>

            <UserMenuDropdown 
              showUserMenu={showUserMenu}
              user={user}
              onSignOut={handleSignOut}
            />
          </div>
        </div>
      </div>
    </header>
  )
})

OptimizedHeader.displayName = 'OptimizedHeader'

export default OptimizedHeader
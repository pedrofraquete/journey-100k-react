// =================================================================
// COMPONENTE HEADER REACT
// =================================================================

import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const { user, signOut } = useAuth()
  
  const notificationRef = useRef(null)
  const userMenuRef = useRef(null)

  // Fechar dropdowns ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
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

  const toggleTheme = () => {
    const newTheme = !darkMode
    setDarkMode(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log('Buscar por:', searchQuery)
      // Implementar busca global aqui
    }
  }

  const handleSignOut = async () => {
    await signOut()
  }

  const getInitials = (name) => {
    if (!name) return 'U'
    return name.split(' ')
      .map(word => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }

  const unreadCount = mockNotifications.filter(n => n.unread).length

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
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>

            {/* Dropdown de Notificações */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-popover border rounded-lg shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b">
                  <h3 className="font-medium">Notificações</h3>
                  <p className="text-sm text-muted-foreground">
                    {unreadCount} não lidas
                  </p>
                </div>
                
                <div className="max-h-80 overflow-y-auto">
                  {mockNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        "px-4 py-3 hover:bg-muted/50 cursor-pointer border-l-2 transition-colors",
                        notification.unread 
                          ? "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20" 
                          : "border-l-transparent"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full mt-2 flex-shrink-0",
                          notification.type === 'message' && "bg-green-500",
                          notification.type === 'project' && "bg-blue-500",
                          notification.type === 'financial' && "bg-yellow-500"
                        )} />
                        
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
                  ))}
                </div>
                
                <div className="px-4 py-2 border-t">
                  <Button variant="ghost" size="sm" className="w-full">
                    Ver todas as notificações
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Menu do Usuário */}
          <div className="relative" ref={userMenuRef}>
            <Button
              variant="ghost"
              onClick={() => setShowUserMenu(!showUserMenu)}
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

            {/* Dropdown do Usuário */}
            {showUserMenu && (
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
                    onClick={handleSignOut}
                    className="w-full justify-start px-4 py-2 h-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

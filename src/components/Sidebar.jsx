// =================================================================
// COMPONENTE SIDEBAR REACT
// =================================================================

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { preloadOnHover } from '@/utils/preloader'
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  DollarSign, 
  MessageCircle, 
  Clock, 
  FileText, 
  BarChart3, 
  Trophy, 
  Settings,
  Menu,
  Rocket,
  LogOut
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigationItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    routeName: 'dashboard',
    roles: ['super_admin', 'admin', 'manager', 'employee']
  },
  {
    title: 'Funcionários',
    href: '/employees',
    icon: Users,
    routeName: 'employees',
    roles: ['super_admin', 'admin', 'manager'],
    badge: null
  },
  {
    title: 'Projetos',
    href: '/projects',
    icon: FolderOpen,
    routeName: 'projects',
    roles: ['super_admin', 'admin', 'manager', 'employee']
  },
  {
    title: 'Financeiro',
    href: '/financial',
    icon: DollarSign,
    routeName: 'financial',
    roles: ['super_admin', 'admin'],
    badge: 'new'
  },
  {
    title: 'Chat',
    href: '/chat',
    icon: MessageCircle,
    routeName: 'chat',
    roles: ['super_admin', 'admin', 'manager', 'employee'],
    badge: '3'
  },
  {
    title: 'Ponto Digital',
    href: '/ponto',
    icon: Clock,
    routeName: 'timesheet',
    roles: ['super_admin', 'admin', 'manager', 'employee']
  },
  {
    title: 'Documentos',
    href: '/documents',
    icon: FileText,
    routeName: 'documents',
    roles: ['super_admin', 'admin', 'manager', 'employee']
  },
  {
    title: 'Relatórios',
    href: '/reports',
    icon: BarChart3,
    routeName: 'reports',
    roles: ['super_admin', 'admin', 'manager']
  },
  {
    title: 'Gamificação',
    href: '/gamification',
    icon: Trophy,
    routeName: 'gamification',
    roles: ['super_admin', 'admin', 'manager', 'employee']
  },
  {
    title: 'Configurações',
    href: '/settings',
    icon: Settings,
    routeName: 'settings',
    roles: ['super_admin', 'admin']
  }
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { user, signOut, canAccess } = useAuth()
  const location = useLocation()

  // Detectar mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setCollapsed(true)
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Restaurar estado da sidebar
  useEffect(() => {
    const savedState = localStorage.getItem('sidebar_collapsed')
    if (savedState && !isMobile) {
      setCollapsed(JSON.parse(savedState))
    }
  }, [isMobile])

  const toggleSidebar = () => {
    const newState = !collapsed
    setCollapsed(newState)
    if (!isMobile) {
      localStorage.setItem('sidebar_collapsed', JSON.stringify(newState))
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

  const filteredNavigation = navigationItems.filter(item => 
    canAccess(item.roles)
  )

  return (
    <>
      {/* Overlay para mobile */}
      {isMobile && !collapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed left-0 top-0 z-50 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64",
        isMobile && collapsed && "-translate-x-full"
      )}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className={cn(
            "flex items-center gap-3 transition-opacity duration-300",
            collapsed && "opacity-0"
          )}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Journey 100k</h1>
              <p className="text-xs text-slate-400">Soluzione Giusta</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="text-white hover:bg-white/10 p-2"
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {filteredNavigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            
            return (
              <Link
                key={item.href}
                to={item.href}
                onMouseEnter={() => preloadOnHover(item.routeName)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                  isActive 
                    ? "bg-blue-600 text-white shadow-lg" 
                    : "text-slate-300 hover:bg-white/10 hover:text-white",
                  collapsed && "justify-center"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                
                <span className={cn(
                  "transition-opacity duration-300",
                  collapsed && "opacity-0 w-0 overflow-hidden"
                )}>
                  {item.title}
                </span>

                {/* Badge */}
                {item.badge && !collapsed && (
                  <span className={cn(
                    "ml-auto px-2 py-0.5 text-xs rounded-full font-medium",
                    item.badge === 'new' 
                      ? "bg-green-500 text-white" 
                      : "bg-red-500 text-white"
                  )}>
                    {item.badge}
                  </span>
                )}

                {/* Tooltip para sidebar colapsada */}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-white/10">
          <div className={cn(
            "flex items-center gap-3 p-3 rounded-lg bg-white/5 transition-all duration-300",
            collapsed && "justify-center"
          )}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
              {getInitials(user?.full_name)}
            </div>
            
            <div className={cn(
              "flex-1 min-w-0 transition-opacity duration-300",
              collapsed && "opacity-0 w-0 overflow-hidden"
            )}>
              <p className="text-sm font-medium text-white truncate">
                {user?.full_name || 'Usuário'}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {user?.position || user?.role || 'Usuário'}
              </p>
            </div>

            {!collapsed && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="text-slate-400 hover:text-white hover:bg-white/10 p-1.5"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Spacer para o conteúdo principal */}
      <div className={cn(
        "transition-all duration-300",
        collapsed ? "ml-16" : "ml-64",
        isMobile && "ml-0"
      )} />
    </>
  )
}

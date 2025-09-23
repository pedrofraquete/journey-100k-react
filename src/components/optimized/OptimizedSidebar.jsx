// =================================================================
// SIDEBAR OTIMIZADO - PERFORMANCE OPTIMIZED SIDEBAR
// =================================================================

import { memo, useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { preloadOnHover } from '@/utils/preloader'
import { usePerformanceMetrics, useStableCallback } from '@/hooks/usePerformance'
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

// Mover navigationItems para fora do componente para evitar recriação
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

// Componente de Navigation Item memoizado
const NavigationItem = memo(function NavigationItem({ 
  item, 
  isActive, 
  collapsed, 
  onMouseEnter 
}) {
  const Icon = item.icon
  
  // Memoizar classes CSS
  const linkClasses = useMemo(() => cn(
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group",
    isActive 
      ? "bg-blue-600 text-white shadow-lg" 
      : "text-slate-300 hover:bg-white/10 hover:text-white",
    collapsed && "justify-center"
  ), [isActive, collapsed])
  
  const spanClasses = useMemo(() => cn(
    "transition-opacity duration-300",
    collapsed && "opacity-0 w-0 overflow-hidden"
  ), [collapsed])
  
  const badgeClasses = useMemo(() => cn(
    "ml-auto px-2 py-0.5 text-xs rounded-full font-medium",
    item.badge === 'new' 
      ? "bg-green-500 text-white" 
      : "bg-red-500 text-white"
  ), [item.badge])

  return (
    <Link
      to={item.href}
      onMouseEnter={onMouseEnter}
      className={linkClasses}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      
      <span className={spanClasses}>
        {item.title}
      </span>

      {/* Badge */}
      {item.badge && !collapsed && (
        <span className={badgeClasses}>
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
})

const OptimizedSidebar = memo(function OptimizedSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { user, signOut, canAccess } = useAuth()
  const location = useLocation()
  const { renderCount } = usePerformanceMetrics('OptimizedSidebar')

  // Callbacks estáveis
  const toggleSidebar = useStableCallback(() => {
    const newState = !collapsed
    setCollapsed(newState)
    if (!isMobile) {
      localStorage.setItem('sidebar_collapsed', JSON.stringify(newState))
    }
  }, [collapsed, isMobile])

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

  // Detectar mobile - com debounce
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setCollapsed(true)
      }
    }
    
    let timeoutId
    const debouncedResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(checkMobile, 150)
    }
    
    checkMobile()
    window.addEventListener('resize', debouncedResize)
    return () => {
      window.removeEventListener('resize', debouncedResize)
      clearTimeout(timeoutId)
    }
  }, [])

  // Restaurar estado da sidebar
  useEffect(() => {
    const savedState = localStorage.getItem('sidebar_collapsed')
    if (savedState && !isMobile) {
      setCollapsed(JSON.parse(savedState))
    }
  }, [isMobile])

  // Memoizar navegação filtrada
  const filteredNavigation = useMemo(() => 
    navigationItems.filter(item => canAccess(item.roles)),
    [canAccess]
  )

  // Memoizar classes CSS
  const sidebarClasses = useMemo(() => cn(
    "fixed left-0 top-0 z-50 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 flex flex-col",
    collapsed ? "w-16" : "w-64",
    isMobile && collapsed && "-translate-x-full"
  ), [collapsed, isMobile])

  const headerClasses = useMemo(() => cn(
    "flex items-center gap-3 transition-opacity duration-300",
    collapsed && "opacity-0"
  ), [collapsed])

  const profileClasses = useMemo(() => cn(
    "flex items-center gap-3 p-3 rounded-lg bg-white/5 transition-all duration-300",
    collapsed && "justify-center"
  ), [collapsed])

  const profileTextClasses = useMemo(() => cn(
    "flex-1 min-w-0 transition-opacity duration-300",
    collapsed && "opacity-0 w-0 overflow-hidden"
  ), [collapsed])

  const spacerClasses = useMemo(() => cn(
    "transition-all duration-300",
    collapsed ? "ml-16" : "ml-64",
    isMobile && "ml-0"
  ), [collapsed, isMobile])

  // Handler para preload com debounce
  const handlePreloadHover = useCallback((routeName) => {
    preloadOnHover(routeName)
  }, [])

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
      <div className={sidebarClasses}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className={headerClasses}>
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
          {filteredNavigation.map((item) => (
            <NavigationItem
              key={item.href}
              item={item}
              isActive={location.pathname === item.href}
              collapsed={collapsed}
              onMouseEnter={() => handlePreloadHover(item.routeName)}
            />
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-white/10">
          <div className={profileClasses}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
              {getInitials(user?.full_name)}
            </div>
            
            <div className={profileTextClasses}>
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
      <div className={spacerClasses} />
    </>
  )
})

OptimizedSidebar.displayName = 'OptimizedSidebar'

export default OptimizedSidebar
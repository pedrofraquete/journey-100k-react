// =================================================================
// PRELOADER - CARREGAMENTO ANTECIPADO DE ROTAS CRÍTICAS
// =================================================================

/**
 * Preload de componentes lazy para melhorar UX
 * Carrega componentes antes que o usuário navegue para eles
 */

// Função para preload de rotas críticas
export const preloadCriticalRoutes = () => {
  // Preload do Dashboard (rota mais acessada)
  import('@/pages/Dashboard').catch(() => {
    console.log('Preload do Dashboard falhou silenciosamente')
  })
  
  // Preload do Chat (rota frequente)
  import('@/pages/Chat').catch(() => {
    console.log('Preload do Chat falhou silenciosamente')
  })
  
  // Preload dos Projetos (rota frequente)
  import('@/pages/Projects').catch(() => {
    console.log('Preload dos Projetos falhou silenciosamente')
  })
}

// Preload baseado em role do usuário
export const preloadByRole = (userRole) => {
  const rolePreloads = {
    'super_admin': [
      () => import('@/pages/Settings'),
      () => import('@/pages/Financial'),
      () => import('@/pages/Employees'),
      () => import('@/pages/Reports')
    ],
    'admin': [
      () => import('@/pages/Financial'),
      () => import('@/pages/Employees'),
      () => import('@/pages/Reports'),
      () => import('@/pages/Settings')
    ],
    'manager': [
      () => import('@/pages/Employees'),
      () => import('@/pages/Reports'),
      () => import('@/pages/Timesheet')
    ],
    'employee': [
      () => import('@/pages/Timesheet'),
      () => import('@/pages/Documents'),
      () => import('@/pages/Gamification')
    ]
  }

  const preloads = rolePreloads[userRole] || []
  
  // Executa preloads com delay para não impactar performance inicial
  preloads.forEach((preloadFn, index) => {
    setTimeout(() => {
      preloadFn().catch(() => {
        console.log(`Preload baseado em role falhou para ${userRole}`)
      })
    }, (index + 1) * 500) // 500ms entre cada preload
  })
}

// Preload on hover (para links de navegação)
export const preloadOnHover = (routeName) => {
  const routeMap = {
    'dashboard': () => import('@/pages/Dashboard'),
    'employees': () => import('@/pages/Employees'),
    'projects': () => import('@/pages/Projects'),
    'financial': () => import('@/pages/Financial'),
    'timesheet': () => import('@/pages/Timesheet'),
    'chat': () => import('@/pages/Chat'),
    'documents': () => import('@/pages/Documents'),
    'reports': () => import('@/pages/Reports'),
    'gamification': () => import('@/pages/Gamification'),
    'settings': () => import('@/pages/Settings')
  }

  const preloadFn = routeMap[routeName]
  if (preloadFn) {
    preloadFn().catch(() => {
      console.log(`Preload on hover falhou para ${routeName}`)
    })
  }
}

// Hook para usar no componente de navegação
export const useRoutePreloader = () => {
  return {
    preloadRoute: preloadOnHover,
    preloadCritical: preloadCriticalRoutes,
    preloadByRole
  }
}
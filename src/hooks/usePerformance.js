// =================================================================
// HOOK DE PERFORMANCE - MONITORAMENTO DE RE-RENDERS
// =================================================================

import { useRef, useEffect, useMemo, useCallback } from 'react'

/**
 * Hook para monitorar re-renders de componentes (apenas em desenvolvimento)
 */
export const useWhyDidYouUpdate = (name, props) => {
  const previousProps = useRef()
  
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      if (previousProps.current) {
        const allKeys = Object.keys({ ...previousProps.current, ...props })
        const changedProps = {}
        
        allKeys.forEach(key => {
          if (previousProps.current[key] !== props[key]) {
            changedProps[key] = {
              from: previousProps.current[key],
              to: props[key]
            }
          }
        })
        
        if (Object.keys(changedProps).length) {
          console.log('[WhyDidYouUpdate]', name, changedProps)
        }
      }
      
      previousProps.current = props
    }
  })
}

/**
 * Hook para métricas de performance
 */
export const usePerformanceMetrics = (componentName) => {
  const renderCount = useRef(0)
  const startTime = useRef(Date.now())
  
  useEffect(() => {
    renderCount.current += 1
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName} renderizado ${renderCount.current} vezes`)
    }
  })
  
  const measureRender = (callback) => {
    const start = performance.now()
    callback()
    const end = performance.now()
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName} render time: ${end - start}ms`)
    }
  }
  
  return { renderCount: renderCount.current, measureRender }
}

/**
 * Hook para criar callbacks estáveis (memoizados)
 */
export const useStableCallback = (callback, dependencies = []) => {
  return useCallback(callback, dependencies)
}

/**
 * Hook para valores computados pesados
 */
export const useComputedValue = (computeValue, dependencies = []) => {
  return useMemo(computeValue, dependencies)
}

/**
 * Hook para detectar mudanças desnecessárias em objetos
 */
export const useDeepCompareMemo = (callback, dependencies) => {
  const ref = useRef()
  
  if (!ref.current || !deepEqual(dependencies, ref.current.deps)) {
    ref.current = {
      deps: dependencies,
      value: callback()
    }
  }
  
  return ref.current.value
}

// Função helper para comparação profunda
const deepEqual = (a, b) => {
  if (a === b) return true
  if (a == null || b == null) return false
  if (typeof a !== typeof b) return false
  
  if (typeof a === 'object') {
    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    
    if (keysA.length !== keysB.length) return false
    
    for (let key of keysA) {
      if (!keysB.includes(key) || !deepEqual(a[key], b[key])) {
        return false
      }
    }
    
    return true
  }
  
  return false
}
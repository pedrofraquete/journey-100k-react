// =================================================================
// MONITOR DE PERFORMANCE - DESENVOLVIMENTO
// =================================================================

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Activity, Zap, Timer, Cpu } from 'lucide-react'

export const PerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    renderCount: 0,
    bundleSize: 0,
    loadTime: 0,
    memoryUsage: 0
  })

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Só mostrar em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      // Observer para Performance API
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry) => {
          if (entry.entryType === 'navigation') {
            setMetrics(prev => ({
              ...prev,
              loadTime: entry.loadEventEnd - entry.loadEventStart
            }))
          }
        })
      })

      observer.observe({ entryTypes: ['navigation'] })

      // Monitor de memória (se disponível)
      if ('memory' in performance) {
        const updateMemory = () => {
          setMetrics(prev => ({
            ...prev,
            memoryUsage: (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(1)
          }))
        }
        
        updateMemory()
        const interval = setInterval(updateMemory, 5000)
        
        return () => {
          clearInterval(interval)
          observer.disconnect()
        }
      }

      return () => observer.disconnect()
    }
  }, [])

  // Só renderizar em desenvolvimento
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsVisible(true)}
          className="rounded-full"
        >
          <Activity className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              Performance Monitor
            </CardTitle>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsVisible(false)}
              className="h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
          <CardDescription className="text-xs">
            Métricas em tempo real (DEV)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Timer className="w-3 h-3 text-blue-500" />
              <div>
                <p className="text-xs font-medium">Load Time</p>
                <p className="text-xs text-muted-foreground">
                  {metrics.loadTime.toFixed(0)}ms
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Cpu className="w-3 h-3 text-green-500" />
              <div>
                <p className="text-xs font-medium">Memória</p>
                <p className="text-xs text-muted-foreground">
                  {metrics.memoryUsage}MB
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs">Lazy Loading</span>
              <Badge variant="secondary" className="text-xs">Ativo</Badge>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs">React.memo</span>
              <Badge variant="secondary" className="text-xs">Ativo</Badge>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs">Preloading</span>
              <Badge variant="secondary" className="text-xs">Ativo</Badge>
            </div>
          </div>

          <div className="pt-2 border-t">
            <Button
              size="sm"
              variant="outline"
              className="w-full text-xs"
              onClick={() => {
                console.log('Performance metrics:', metrics)
                alert('Métricas enviadas para console')
              }}
            >
              Log Metrics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
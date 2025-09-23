// =================================================================
// ERROR BOUNDARY - TRATAMENTO DE ERROS REACT
// =================================================================

import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      retryCount: 0 
    }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error,
      errorInfo,
      hasError: true
    })
    
    // Log do erro (em produção seria enviado para serviço de monitoramento)
    console.error('Error Boundary caught an error:', error, errorInfo)
  }

  handleRetry = () => {
    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1
    }))
  }

  handleGoHome = () => {
    window.location.href = '/dashboard'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <CardTitle className="text-2xl">Oops! Algo deu errado</CardTitle>
              <CardDescription>
                Encontramos um erro inesperado. Não se preocupe, nossa equipe foi notificada.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Informações do erro (apenas em desenvolvimento) */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="text-sm">
                  <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
                    Detalhes do erro (dev mode)
                  </summary>
                  <div className="mt-2 p-3 bg-muted rounded-md font-mono text-xs overflow-auto max-h-40">
                    <p className="font-bold mb-2">{this.state.error.toString()}</p>
                    <pre>{this.state.errorInfo.componentStack}</pre>
                  </div>
                </details>
              )}

              {/* Ações */}
              <div className="flex flex-col gap-3">
                <Button 
                  onClick={this.handleRetry} 
                  className="w-full gap-2"
                  disabled={this.state.retryCount >= 3}
                >
                  <RefreshCw className="w-4 h-4" />
                  {this.state.retryCount >= 3 ? 'Muitas tentativas' : 'Tentar Novamente'}
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={this.handleGoHome}
                  className="w-full gap-2"
                >
                  <Home className="w-4 h-4" />
                  Voltar ao Dashboard
                </Button>
              </div>

              {/* Dicas */}
              <div className="text-center text-sm text-muted-foreground">
                <p className="mb-2">Algumas coisas que você pode tentar:</p>
                <ul className="text-left space-y-1">
                  <li>• Recarregue a página (Ctrl+R)</li>
                  <li>• Verifique sua conexão com a internet</li>
                  <li>• Limpe o cache do navegador</li>
                  <li>• Entre em contato com o suporte se o problema persistir</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
// =================================================================
// API SERVICE - INTEGRAÇÃO COM BACKEND REAL
// =================================================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001'
const API_V1_URL = import.meta.env.VITE_API_V1_URL || `${API_BASE_URL}/api/v1`

// Storage para token JWT
const TOKEN_KEY = 'journey_token'
const USER_KEY = 'journey_user'

class ApiService {
  constructor() {
    this.token = localStorage.getItem(TOKEN_KEY)
  }

  // Headers com autenticação
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    }
    
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }
    
    return headers
  }

  // Requests básicos
  async request(url, options = {}) {
    const config = {
      headers: this.getHeaders(),
      ...options,
    }

    try {
      const response = await fetch(`${API_BASE_URL}${url}`, config)
      
      if (!response.ok) {
        if (response.status === 401) {
          this.logout()
          window.location.href = '/login'
        }
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API Request failed:', error)
      throw error
    }
  }

  async get(url) {
    return this.request(url, { method: 'GET' })
  }

  async post(url, data) {
    return this.request(url, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async put(url, data) {
    return this.request(url, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async delete(url) {
    return this.request(url, { method: 'DELETE' })
  }

  // Autenticação
  async login(username, password) {
    try {
      const formData = new URLSearchParams()
      formData.append('username', username)
      formData.append('password', password)

      const response = await fetch(`${API_V1_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Login failed')
      }

      const data = await response.json()
      
      // Armazenar token e usuário
      this.token = data.access_token
      localStorage.setItem(TOKEN_KEY, this.token)
      localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      
      return { success: true, user: data.user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  logout() {
    this.token = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  getCurrentUser() {
    const userData = localStorage.getItem(USER_KEY)
    return userData ? JSON.parse(userData) : null
  }

  async refreshCurrentUser() {
    try {
      const user = await this.get(`${API_V1_URL}/auth/me`)
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      return user
    } catch (error) {
      console.error('Failed to refresh user:', error)
      return null
    }
  }

  // Funcionários
  async getEmployees() {
    return this.get(`${API_V1_URL}/employees`)
  }

  async createEmployee(employeeData) {
    return this.post(`${API_V1_URL}/employees`, employeeData)
  }

  async updateEmployee(employeeId, employeeData) {
    return this.put(`${API_V1_URL}/employees/${employeeId}`, employeeData)
  }

  async deleteEmployee(employeeId) {
    return this.delete(`${API_V1_URL}/employees/${employeeId}`)
  }

  // Projetos
  async getProjects() {
    return this.get(`${API_V1_URL}/projects`)
  }

  async createProject(projectData) {
    return this.post(`${API_V1_URL}/projects`, projectData)
  }

  async updateProject(projectId, projectData) {
    return this.put(`${API_V1_URL}/projects/${projectId}`, projectData)
  }

  async deleteProject(projectId) {
    return this.delete(`${API_V1_URL}/projects/${projectId}`)
  }

  // Transações Financeiras
  async getTransactions() {
    return this.get(`${API_V1_URL}/transactions`)
  }

  async createTransaction(transactionData) {
    return this.post(`${API_V1_URL}/transactions`, transactionData)
  }

  async updateTransaction(transactionId, transactionData) {
    return this.put(`${API_V1_URL}/transactions/${transactionId}`, transactionData)
  }

  async deleteTransaction(transactionId) {
    return this.delete(`${API_V1_URL}/transactions/${transactionId}`)
  }

  // Dashboard Analytics
  async getDashboardAnalytics() {
    return this.get(`${API_V1_URL}/analytics/dashboard`)
  }

  // Health Check
  async healthCheck() {
    return this.get('/api/health')
  }
}

// Instância singleton
const apiService = new ApiService()

export default apiService
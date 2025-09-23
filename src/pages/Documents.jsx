// =================================================================
// PÁGINA DOCUMENTOS - GESTÃO DE ARQUIVOS
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Upload, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  FileText,
  Image,
  File,
  Folder,
  FolderOpen,
  Share,
  Lock,
  Unlock,
  Calendar,
  User,
  MoreHorizontal,
  Grid3x3,
  List,
  Star,
  StarOff,
  Archive,
  Tag,
  BookOpen,
  FileImage,
  FileVideo,
  FileSpreadsheet,
  FileCode
} from 'lucide-react'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const documentTypes = [
  { value: 'all', label: 'Todos', icon: File },
  { value: 'contract', label: 'Contratos', icon: FileText },
  { value: 'specification', label: 'Especificações', icon: BookOpen },
  { value: 'design', label: 'Design', icon: FileImage },
  { value: 'report', label: 'Relatórios', icon: FileSpreadsheet },
  { value: 'presentation', label: 'Apresentações', icon: FileVideo },
  { value: 'code', label: 'Código', icon: FileCode }
]

const categories = [
  'Todos',
  'Contratos',
  'Projetos',
  'Design',
  'Marketing',
  'Financeiro',
  'RH',
  'Jurídico',
  'Técnico'
]

const fileFormats = {
  'pdf': { color: 'text-red-600', bg: 'bg-red-50' },
  'doc': { color: 'text-blue-600', bg: 'bg-blue-50' },
  'docx': { color: 'text-blue-600', bg: 'bg-blue-50' },
  'xls': { color: 'text-green-600', bg: 'bg-green-50' },
  'xlsx': { color: 'text-green-600', bg: 'bg-green-50' },
  'ppt': { color: 'text-orange-600', bg: 'bg-orange-50' },
  'pptx': { color: 'text-orange-600', bg: 'bg-orange-50' },
  'jpg': { color: 'text-purple-600', bg: 'bg-purple-50' },
  'jpeg': { color: 'text-purple-600', bg: 'bg-purple-50' },
  'png': { color: 'text-purple-600', bg: 'bg-purple-50' },
  'svg': { color: 'text-purple-600', bg: 'bg-purple-50' },
  'fig': { color: 'text-pink-600', bg: 'bg-pink-50' },
  'zip': { color: 'text-gray-600', bg: 'bg-gray-50' },
  'default': { color: 'text-gray-600', bg: 'bg-gray-50' }
}

export default function Documents() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState([])
  const [filteredDocuments, setFilteredDocuments] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  // Form data
  const [uploadData, setUploadData] = useState({
    name: '',
    type: 'contract',
    category: 'Contratos',
    description: '',
    project_id: '',
    permissions: ['admin'],
    tags: ''
  })

  useEffect(() => {
    setDocuments(mockData.documents)
    setFilteredDocuments(mockData.documents)
  }, [])

  // Filtrar documentos
  useEffect(() => {
    let filtered = documents

    if (searchTerm) {
      filtered = filtered.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(doc => doc.type === selectedType)
    }

    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(doc => doc.category === selectedCategory)
    }

    setFilteredDocuments(filtered)
  }, [searchTerm, selectedType, selectedCategory, documents])

  const resetUploadForm = () => {
    setUploadData({
      name: '',
      type: 'contract',
      category: 'Contratos',
      description: '',
      project_id: '',
      permissions: ['admin'],
      tags: ''
    })
  }

  const handleUpload = () => {
    const newDocument = {
      id: Date.now().toString(),
      ...uploadData,
      size: '2.1 MB', // Simulated
      format: 'pdf', // Simulated
      uploaded_by: user?.id,
      uploaded_by_name: user?.full_name,
      upload_date: new Date().toISOString().split('T')[0],
      tags: uploadData.tags.split(',').map(tag => tag.trim()),
      favorites: false
    }

    setDocuments([newDocument, ...documents])
    setShowUploadModal(false)
    resetUploadForm()
  }

  const handleEdit = () => {
    const updatedDocuments = documents.map(doc =>
      doc.id === selectedDocument.id
        ? { 
            ...doc, 
            ...uploadData,
            tags: uploadData.tags.split(',').map(tag => tag.trim())
          }
        : doc
    )
    
    setDocuments(updatedDocuments)
    setShowEditModal(false)
    setSelectedDocument(null)
    resetUploadForm()
  }

  const handleDelete = (documentId) => {
    setDocuments(documents.filter(doc => doc.id !== documentId))
  }

  const toggleFavorite = (documentId) => {
    const updatedDocuments = documents.map(doc =>
      doc.id === documentId ? { ...doc, favorites: !doc.favorites } : doc
    )
    setDocuments(updatedDocuments)
  }

  const openEditModal = (document) => {
    setSelectedDocument(document)
    setUploadData({
      name: document.name,
      type: document.type,
      category: document.category,
      description: document.description,
      project_id: document.project_id || '',
      permissions: document.permissions || ['admin'],
      tags: Array.isArray(document.tags) ? document.tags.join(', ') : ''
    })
    setShowEditModal(true)
  }

  const openViewModal = (document) => {
    setSelectedDocument(document)
    setShowViewModal(true)
  }

  const getFileIcon = (format) => {
    const iconMap = {
      'pdf': FileText,
      'doc': FileText,
      'docx': FileText,
      'xls': FileSpreadsheet,
      'xlsx': FileSpreadsheet,
      'jpg': FileImage,
      'jpeg': FileImage,
      'png': FileImage,
      'fig': FileImage,
      'default': File
    }
    return iconMap[format] || iconMap.default
  }

  const formatFileSize = (size) => {
    if (typeof size === 'string') return size
    const units = ['B', 'KB', 'MB', 'GB']
    let index = 0
    while (size >= 1024 && index < units.length - 1) {
      size /= 1024
      index++
    }
    return `${size.toFixed(1)} ${units[index]}`
  }

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy')
  }

  const canViewDocument = (document) => {
    if (!document.permissions || document.permissions.length === 0) return true
    return document.permissions.includes(user?.role)
  }

  const getFormatStyle = (format) => {
    return fileFormats[format] || fileFormats.default
  }

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documentos</h1>
          <p className="text-muted-foreground">
            Gerencie todos os documentos da empresa
          </p>
        </div>
        
        <div className="flex gap-2">
          <div className="flex border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          
          <Button onClick={() => setShowUploadModal(true)} className="gap-2">
            <Upload className="w-4 h-4" />
            Upload
          </Button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <File className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{documents.length}</div>
            <p className="text-xs text-muted-foreground">documentos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contratos</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {documents.filter(d => d.type === 'contract').length}
            </div>
            <p className="text-xs text-muted-foreground">ativos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Design</CardTitle>
            <FileImage className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {documents.filter(d => d.type === 'design').length}
            </div>
            <p className="text-xs text-muted-foreground">arquivos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projetos</CardTitle>
            <Folder className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {documents.filter(d => d.category === 'Projetos').length}
            </div>
            <p className="text-xs text-muted-foreground">vinculados</p>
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
                  placeholder="Buscar documentos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {documentTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista/Grid de Documentos */}
      {viewMode === 'grid' ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDocuments.map((document, index) => {
            const FileIcon = getFileIcon(document.format)
            const formatStyle = getFormatStyle(document.format)
            
            return (
              <motion.div
                key={document.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-lg ${formatStyle.bg} flex items-center justify-center`}>
                        <FileIcon className={`w-6 h-6 ${formatStyle.color}`} />
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(document.id)}
                          className="h-8 w-8 p-0"
                        >
                          {document.favorites ? (
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          ) : (
                            <StarOff className="w-4 h-4" />
                          )}
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm line-clamp-2">
                        {document.name}
                      </h3>
                      
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {document.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground uppercase">
                          {document.format}
                        </span>
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {document.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{document.size}</span>
                        <span>{formatDate(document.upload_date)}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openViewModal(document)}
                          className="flex-1"
                          disabled={!canViewDocument(document)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Ver
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!canViewDocument(document)}
                        >
                          <Download className="w-3 h-3" />
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditModal(document)}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        
                        {user?.role === 'super_admin' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(document.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredDocuments.map((document, index) => {
                const FileIcon = getFileIcon(document.format)
                const formatStyle = getFormatStyle(document.format)
                
                return (
                  <motion.div
                    key={document.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-10 h-10 rounded-lg ${formatStyle.bg} flex items-center justify-center`}>
                        <FileIcon className={`w-5 h-5 ${formatStyle.color}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold truncate">{document.name}</h3>
                          {document.favorites && (
                            <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{document.category}</span>
                          <span>•</span>
                          <span>{document.size}</span>
                          <span>•</span>
                          <span>{document.uploaded_by_name}</span>
                          <span>•</span>
                          <span>{formatDate(document.upload_date)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openViewModal(document)}
                        disabled={!canViewDocument(document)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={!canViewDocument(document)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditModal(document)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      
                      {user?.role === 'super_admin' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(document.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modal Upload */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upload de Documento</DialogTitle>
            <DialogDescription>
              Enviar um novo documento para a biblioteca
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">Arraste e solte seu arquivo aqui</p>
              <p className="text-muted-foreground mb-4">ou clique para selecionar</p>
              <Button variant="outline">Selecionar Arquivo</Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Documento</Label>
                <Input
                  id="name"
                  value={uploadData.name}
                  onChange={(e) => setUploadData({...uploadData, name: e.target.value})}
                  placeholder="Nome do arquivo"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select value={uploadData.type} onValueChange={(value) => setUploadData({...uploadData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {documentTypes.slice(1).map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Select value={uploadData.category} onValueChange={(value) => setUploadData({...uploadData, category: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.slice(1).map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="project_id">Projeto (Opcional)</Label>
                <Select value={uploadData.project_id} onValueChange={(value) => setUploadData({...uploadData, project_id: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vincular a um projeto" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={uploadData.description}
                onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                placeholder="Descreva o documento..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="permissions">Permissões de Acesso</Label>
              <div className="flex gap-2">
                {['super_admin', 'admin', 'manager', 'employee'].map((role) => (
                  <Button
                    key={role}
                    type="button"
                    variant={uploadData.permissions.includes(role) ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const newPermissions = uploadData.permissions.includes(role)
                        ? uploadData.permissions.filter(p => p !== role)
                        : [...uploadData.permissions, role]
                      setUploadData({...uploadData, permissions: newPermissions})
                    }}
                  >
                    {role === 'super_admin' ? 'Super Admin' : role === 'admin' ? 'Admin' : role === 'manager' ? 'Gerente' : 'Funcionário'}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={uploadData.tags}
                onChange={(e) => setUploadData({...uploadData, tags: e.target.value})}
                placeholder="importante, urgente, revisao (separado por vírgula)"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowUploadModal(false); resetUploadForm(); }}>
              Cancelar
            </Button>
            <Button onClick={handleUpload}>Upload</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Visualizar */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Visualizar Documento</DialogTitle>
          </DialogHeader>
          
          {selectedDocument && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-lg ${getFormatStyle(selectedDocument.format).bg} flex items-center justify-center`}>
                  {React.createElement(getFileIcon(selectedDocument.format), {
                    className: `w-8 h-8 ${getFormatStyle(selectedDocument.format).color}`
                  })}
                </div>
                
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{selectedDocument.name}</h2>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Tamanho: {selectedDocument.size}</span>
                    <span>•</span>
                    <span>Formato: {selectedDocument.format?.toUpperCase()}</span>
                    <span>•</span>
                    <span>Categoria: {selectedDocument.category}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4 mr-2" />
                    Compartilhar
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="info">Informações</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="permissions">Permissões</TabsTrigger>
                </TabsList>
                
                <TabsContent value="info" className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Descrição</h4>
                    <p className="text-muted-foreground">
                      {selectedDocument.description || 'Sem descrição disponível'}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Enviado por</h4>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedDocument.uploaded_by_name}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Data de Upload</h4>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{formatDate(selectedDocument.upload_date)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {selectedDocument.tags && selectedDocument.tags.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedDocument.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="preview">
                  <div className="border rounded-lg p-8 text-center bg-muted/20">
                    <File className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Preview não disponível</p>
                    <p className="text-muted-foreground">
                      Faça o download do arquivo para visualizar o conteúdo
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="permissions">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Quem pode acessar</h4>
                      <div className="space-y-2">
                        {['super_admin', 'admin', 'manager', 'employee'].map((role) => {
                          const hasPermission = selectedDocument.permissions?.includes(role)
                          return (
                            <div key={role} className="flex items-center gap-2">
                              {hasPermission ? (
                                <Unlock className="w-4 h-4 text-green-600" />
                              ) : (
                                <Lock className="w-4 h-4 text-red-600" />
                              )}
                              <span className={hasPermission ? 'text-green-600' : 'text-red-600'}>
                                {role === 'super_admin' ? 'Super Administrador' : 
                                 role === 'admin' ? 'Administrador' :
                                 role === 'manager' ? 'Gerente' : 'Funcionário'}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal Editar */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Documento</DialogTitle>
            <DialogDescription>
              Atualizar informações do documento
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_name">Nome do Documento</Label>
                <Input
                  id="edit_name"
                  value={uploadData.name}
                  onChange={(e) => setUploadData({...uploadData, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit_category">Categoria</Label>
                <Select value={uploadData.category} onValueChange={(value) => setUploadData({...uploadData, category: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.slice(1).map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_description">Descrição</Label>
              <Textarea
                id="edit_description"
                value={uploadData.description}
                onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_tags">Tags</Label>
              <Input
                id="edit_tags"
                value={uploadData.tags}
                onChange={(e) => setUploadData({...uploadData, tags: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label>Permissões de Acesso</Label>
              <div className="flex gap-2">
                {['super_admin', 'admin', 'manager', 'employee'].map((role) => (
                  <Button
                    key={role}
                    type="button"
                    variant={uploadData.permissions.includes(role) ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const newPermissions = uploadData.permissions.includes(role)
                        ? uploadData.permissions.filter(p => p !== role)
                        : [...uploadData.permissions, role]
                      setUploadData({...uploadData, permissions: newPermissions})
                    }}
                  >
                    {role === 'super_admin' ? 'Super Admin' : role === 'admin' ? 'Admin' : role === 'manager' ? 'Gerente' : 'Funcionário'}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setShowEditModal(false); resetUploadForm(); }}>
              Cancelar
            </Button>
            <Button onClick={handleEdit}>Salvar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
// =================================================================
// PÁGINA CHAT - SISTEMA DE MENSAGENS
// =================================================================

import { useState, useEffect, useRef } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  Send, 
  Plus, 
  Search, 
  Phone, 
  Video, 
  MoreHorizontal,
  Users,
  MessageSquare,
  Hash,
  Smile,
  Paperclip,
  Image,
  File,
  Mic,
  Settings,
  Bell,
  BellOff,
  Archive,
  Pin,
  Edit,
  Trash2
} from 'lucide-react'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function Chat() {
  const { user } = useAuth()
  const [chats, setChats] = useState([])
  const [messages, setMessages] = useState([])
  const [employees, setEmployees] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewChatModal, setShowNewChatModal] = useState(false)
  const [showGroupModal, setShowGroupModal] = useState(false)
  const messagesEndRef = useRef(null)

  // Form data para novo chat
  const [newChatData, setNewChatData] = useState({
    type: 'direct',
    name: '',
    participants: [],
    description: ''
  })

  useEffect(() => {
    setChats(mockData.chats)
    setMessages(mockData.messages)
    setEmployees(mockData.employees)
    
    // Selecionar primeiro chat por padrão
    if (mockData.chats.length > 0) {
      setSelectedChat(mockData.chats[0])
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, selectedChat])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedChatMessages = messages.filter(msg => 
    selectedChat && msg.chat_id === selectedChat.id
  )

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return

    const newMsg = {
      id: Date.now().toString(),
      chat_id: selectedChat.id,
      sender_id: user?.id,
      sender_name: user?.full_name,
      message: newMessage,
      timestamp: new Date().toISOString(),
      type: 'text',
      read: true
    }

    setMessages([...messages, newMsg])
    
    // Atualizar última mensagem do chat
    const updatedChats = chats.map(chat =>
      chat.id === selectedChat.id
        ? {
            ...chat,
            last_message: newMessage,
            last_message_time: new Date().toISOString(),
            unread_count: 0
          }
        : chat
    )
    setChats(updatedChats)

    setNewMessage('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const isToday = date.toDateString() === now.toDateString()
    
    if (isToday) {
      return format(date, 'HH:mm')
    } else {
      return format(date, 'dd/MM HH:mm')
    }
  }

  const formatLastMessageTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - date) / (1000 * 60))
      return `${diffInMinutes}m`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h`
    } else {
      return format(date, 'dd/MM')
    }
  }

  const getChatAvatar = (chat) => {
    if (chat.type === 'direct') {
      // Para chat direto, pegar o outro participante
      const otherParticipant = employees.find(emp => 
        emp.id !== user?.id && chat.participants.includes(emp.id)
      )
      return otherParticipant?.avatar || chat.avatar
    }
    return chat.avatar
  }

  const getChatName = (chat) => {
    if (chat.type === 'direct') {
      const otherParticipant = employees.find(emp => 
        emp.id !== user?.id && chat.participants.includes(emp.id)
      )
      return otherParticipant?.full_name || chat.name
    }
    return chat.name
  }

  const handleCreateDirectChat = () => {
    if (newChatData.participants.length === 0) return

    const participant = employees.find(emp => emp.id === newChatData.participants[0])
    
    const newChat = {
      id: Date.now().toString(),
      type: 'direct',
      name: participant?.full_name || 'Chat Direto',
      participants: [user?.id, ...newChatData.participants],
      last_message: '',
      last_message_time: new Date().toISOString(),
      unread_count: 0,
      avatar: participant?.avatar || 'DC'
    }

    setChats([newChat, ...chats])
    setSelectedChat(newChat)
    setShowNewChatModal(false)
    setNewChatData({ type: 'direct', name: '', participants: [], description: '' })
  }

  const handleCreateGroup = () => {
    if (!newChatData.name.trim() || newChatData.participants.length === 0) return

    const newGroup = {
      id: Date.now().toString(),
      type: 'group',
      name: newChatData.name,
      participants: [user?.id, ...newChatData.participants],
      last_message: '',
      last_message_time: new Date().toISOString(),
      unread_count: 0,
      avatar: newChatData.name.split(' ').map(w => w[0]).join('').toUpperCase()
    }

    setChats([newGroup, ...chats])
    setSelectedChat(newGroup)
    setShowGroupModal(false)
    setNewChatData({ type: 'direct', name: '', participants: [], description: '' })
  }

  return (
    <div className="p-6">
      <div className="h-[calc(100vh-8rem)] flex gap-6">
        
        {/* Sidebar - Lista de Chats */}
        <div className="w-80 flex flex-col">
          
          {/* Header da Sidebar */}
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Conversas</CardTitle>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowNewChatModal(true)}
                    title="Nova conversa"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowGroupModal(true)}
                    title="Novo grupo"
                  >
                    <Users className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Buscar conversas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
          </Card>

          {/* Lista de Chats */}
          <Card className="flex-1">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-2">
                {filteredChats.map((chat) => (
                  <motion.div
                    key={chat.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedChat?.id === chat.id 
                        ? 'bg-primary/10 border border-primary/20' 
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedChat(chat)}
                  >
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                          {getChatAvatar(chat)}
                        </AvatarFallback>
                      </Avatar>
                      
                      {chat.type === 'group' && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <Users className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold truncate">
                          {getChatName(chat)}
                        </h3>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            {formatLastMessageTime(chat.last_message_time)}
                          </span>
                          {chat.unread_count > 0 && (
                            <Badge variant="destructive" className="text-xs min-w-5 h-5">
                              {chat.unread_count}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground truncate mt-1">
                        {chat.last_message || 'Sem mensagens'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* Área Principal do Chat */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Header do Chat */}
              <Card className="mb-4">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                          {getChatAvatar(selectedChat)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div>
                        <h2 className="font-semibold">{getChatName(selectedChat)}</h2>
                        <p className="text-sm text-muted-foreground">
                          {selectedChat.type === 'group' 
                            ? `${selectedChat.participants.length} membros`
                            : 'Online agora'
                          }
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Área de Mensagens */}
              <Card className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {selectedChatMessages.map((message, index) => {
                      const isOwnMessage = message.sender_id === user?.id
                      const showAvatar = index === 0 || 
                        selectedChatMessages[index - 1].sender_id !== message.sender_id

                      return (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className={`flex items-start gap-3 ${
                            isOwnMessage ? 'flex-row-reverse' : ''
                          }`}
                        >
                          {!isOwnMessage && showAvatar && (
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs">
                                {message.sender_name?.split(' ').map(n => n[0]).join('') || 'U'}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          
                          {!isOwnMessage && !showAvatar && (
                            <div className="w-8" />
                          )}
                          
                          <div className={`max-w-xs lg:max-w-md ${
                            isOwnMessage ? 'text-right' : ''
                          }`}>
                            {!isOwnMessage && showAvatar && (
                              <p className="text-xs text-muted-foreground mb-1">
                                {message.sender_name}
                              </p>
                            )}
                            
                            <div className={`inline-block p-3 rounded-lg ${
                              isOwnMessage 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted'
                            }`}>
                              <p className="text-sm whitespace-pre-wrap">
                                {message.message}
                              </p>
                            </div>
                            
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatMessageTime(message.timestamp)}
                            </p>
                          </div>
                        </motion.div>
                      )
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input de Nova Mensagem */}
                <div className="p-4 border-t">
                  <div className="flex items-end gap-2">
                    <Button variant="ghost" size="sm" className="mb-1">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    
                    <div className="flex-1">
                      <Textarea
                        placeholder="Digite sua mensagem..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="min-h-[40px] max-h-32 resize-none"
                        rows={1}
                      />
                    </div>
                    
                    <Button variant="ghost" size="sm" className="mb-1">
                      <Smile className="w-4 h-4" />
                    </Button>
                    
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="mb-1"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <Card className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Selecione uma conversa</h3>
                <p className="text-muted-foreground">
                  Escolha uma conversa para começar a conversar
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Modal Nova Conversa */}
      <Dialog open={showNewChatModal} onOpenChange={setShowNewChatModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova Conversa</DialogTitle>
            <DialogDescription>
              Iniciar uma conversa direta com um funcionário
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Selecionar Funcionário</Label>
              <Select 
                value={newChatData.participants[0] || ''} 
                onValueChange={(value) => setNewChatData({...newChatData, participants: [value]})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Escolha um funcionário" />
                </SelectTrigger>
                <SelectContent>
                  {employees.filter(emp => emp.id !== user?.id).map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {emp.avatar}
                          </AvatarFallback>
                        </Avatar>
                        {emp.full_name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowNewChatModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateDirectChat}>
              Iniciar Conversa
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Novo Grupo */}
      <Dialog open={showGroupModal} onOpenChange={setShowGroupModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo Grupo</DialogTitle>
            <DialogDescription>
              Criar um grupo de conversa com vários membros
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nome do Grupo</Label>
              <Input
                placeholder="Digite o nome do grupo"
                value={newChatData.name}
                onChange={(e) => setNewChatData({...newChatData, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Adicionar Membros</Label>
              <Select 
                value=""
                onValueChange={(value) => {
                  if (!newChatData.participants.includes(value)) {
                    setNewChatData({
                      ...newChatData, 
                      participants: [...newChatData.participants, value]
                    })
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Escolha funcionários para o grupo" />
                </SelectTrigger>
                <SelectContent>
                  {employees
                    .filter(emp => emp.id !== user?.id && !newChatData.participants.includes(emp.id))
                    .map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {emp.avatar}
                          </AvatarFallback>
                        </Avatar>
                        {emp.full_name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {newChatData.participants.length > 0 && (
              <div className="space-y-2">
                <Label>Membros Selecionados</Label>
                <div className="flex flex-wrap gap-2">
                  {newChatData.participants.map(participantId => {
                    const participant = employees.find(emp => emp.id === participantId)
                    return participant ? (
                      <Badge key={participantId} variant="secondary" className="gap-1">
                        {participant.full_name}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0 hover:bg-transparent"
                          onClick={() => setNewChatData({
                            ...newChatData,
                            participants: newChatData.participants.filter(id => id !== participantId)
                          })}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </Badge>
                    ) : null
                  })}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowGroupModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateGroup}>
              Criar Grupo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
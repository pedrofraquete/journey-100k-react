// =================================================================
// PÁGINA GAMIFICAÇÃO - SISTEMA DE PONTOS E BADGES
// =================================================================

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarContent, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Trophy, 
  Star, 
  Award, 
  Target, 
  TrendingUp,
  Medal,
  Crown,
  Zap,
  Gift,
  Users,
  Calendar,
  Plus,
  Edit,
  Trash2,
  Sparkles,
  Flame,
  Heart,
  ThumbsUp,
  CheckCircle,
  Code,
  Coffee,
  Rocket,
  Shield
} from 'lucide-react'
import { mockData } from '@/lib/supabase'
import { motion } from 'framer-motion'

const levelThresholds = [
  { level: 1, name: 'Iniciante', min: 0, max: 100, color: 'text-gray-600', bg: 'bg-gray-100' },
  { level: 2, name: 'Aprendiz', min: 101, max: 300, color: 'text-green-600', bg: 'bg-green-100' },
  { level: 3, name: 'Competente', min: 301, max: 600, color: 'text-blue-600', bg: 'bg-blue-100' },
  { level: 4, name: 'Profissional', min: 601, max: 1000, color: 'text-purple-600', bg: 'bg-purple-100' },
  { level: 5, name: 'Expert', min: 1001, max: 1500, color: 'text-orange-600', bg: 'bg-orange-100' },
  { level: 6, name: 'Master', min: 1501, max: 9999, color: 'text-red-600', bg: 'bg-red-100' }
]

const badgeCategories = {
  productivity: {
    name: 'Produtividade',
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    icon: Zap
  },
  collaboration: {
    name: 'Colaboração',
    color: 'text-green-600',
    bg: 'bg-green-100',
    icon: Users
  },
  innovation: {
    name: 'Inovação',
    color: 'text-purple-600',
    bg: 'bg-purple-100',
    icon: Rocket
  },
  quality: {
    name: 'Qualidade',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
    icon: Shield
  },
  leadership: {
    name: 'Liderança',
    color: 'text-red-600',
    bg: 'bg-red-100',
    icon: Crown
  }
}

const defaultChallenges = [
  {
    id: '1',
    title: 'Sprint Master',
    description: 'Complete 5 projetos no prazo',
    category: 'productivity',
    points: 150,
    deadline: '2025-10-31',
    progress: 3,
    total: 5,
    status: 'active',
    participants: ['2', '3', '4']
  },
  {
    id: '2',
    title: 'Code Review Champion',
    description: 'Faça 20 revisões de código com qualidade',
    category: 'quality',
    points: 100,
    deadline: '2025-10-15',
    progress: 12,
    total: 20,
    status: 'active',
    participants: ['2', '4']
  },
  {
    id: '3',
    title: 'Team Player',
    description: 'Colabore em 3 projetos diferentes',
    category: 'collaboration',
    points: 200,
    deadline: '2025-11-30',
    progress: 2,
    total: 3,
    status: 'active',
    participants: ['2', '3', '4', '5']
  }
]

export default function Gamification() {
  const { user } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])
  const [challenges, setChallenges] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [showCreateChallengeModal, setShowCreateChallengeModal] = useState(false)
  const [showBadgeModal, setShowBadgeModal] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState(null)

  // Form data para criar desafio
  const [challengeData, setChallengeData] = useState({
    title: '',
    description: '',
    category: 'productivity',
    points: '',
    deadline: '',
    total: '',
    participants: []
  })

  useEffect(() => {
    setLeaderboard(mockData.gamification.points)
    setChallenges(defaultChallenges)
    
    // Encontrar stats do usuário atual
    const currentUserStats = mockData.gamification.points.find(p => p.employee_id === user?.id)
    setUserStats(currentUserStats)
  }, [user])

  const getUserLevel = (points) => {
    return levelThresholds.find(level => points >= level.min && points <= level.max) || levelThresholds[0]
  }

  const getNextLevel = (points) => {
    const currentLevel = getUserLevel(points)
    return levelThresholds.find(level => level.level === currentLevel.level + 1)
  }

  const getProgressToNextLevel = (points) => {
    const currentLevel = getUserLevel(points)
    const nextLevel = getNextLevel(points)
    
    if (!nextLevel) return 100
    
    const progressInCurrentLevel = points - currentLevel.min
    const levelRange = nextLevel.min - currentLevel.min
    return Math.min((progressInCurrentLevel / levelRange) * 100, 100)
  }

  const handleCreateChallenge = () => {
    const newChallenge = {
      id: Date.now().toString(),
      ...challengeData,
      points: parseInt(challengeData.points),
      total: parseInt(challengeData.total),
      progress: 0,
      status: 'active',
      created_at: new Date().toISOString()
    }

    setChallenges([newChallenge, ...challenges])
    setShowCreateChallengeModal(false)
    setChallengeData({
      title: '',
      description: '',
      category: 'productivity',
      points: '',
      deadline: '',
      total: '',
      participants: []
    })
  }

  const handleJoinChallenge = (challengeId) => {
    setChallenges(challenges.map(challenge =>
      challenge.id === challengeId
        ? {
            ...challenge,
            participants: [...challenge.participants, user?.id]
          }
        : challenge
    ))
  }

  const handleCompleteChallenge = (challengeId) => {
    setChallenges(challenges.map(challenge =>
      challenge.id === challengeId
        ? {
            ...challenge,
            status: 'completed',
            progress: challenge.total
          }
        : challenge
    ))
  }

  const getBadgeIcon = (badgeId) => {
    const iconMap = {
      'code_master': Code,
      'project_leader': Crown,
      'team_player': Users,
      'bug_hunter': Shield,
      'mentor': Heart,
      'innovator': Rocket,
      'quality_guru': Star,
      'fast_learner': Zap,
      'coffee_lover': Coffee,
      'early_bird': Trophy
    }
    return iconMap[badgeId] || Award
  }

  const openBadgeModal = (badge) => {
    setSelectedBadge(badge)
    setShowBadgeModal(true)
  }

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gamificação</h1>
          <p className="text-muted-foreground">
            Engaje sua equipe com desafios e recompensas
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Gift className="w-4 h-4" />
            Recompensas
          </Button>
          
          <Button onClick={() => setShowCreateChallengeModal(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Criar Desafio
          </Button>
        </div>
      </div>

      {/* Stats do Usuário */}
      {userStats && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-2xl font-bold">
                    {user?.full_name?.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Crown className="w-4 h-4 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{user?.full_name}</h2>
                  <Badge className={`${getUserLevel(userStats.total_points).bg} ${getUserLevel(userStats.total_points).color}`}>
                    {getUserLevel(userStats.total_points).name}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-6 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total de Pontos</p>
                    <p className="text-2xl font-bold text-blue-600">{userStats.total_points}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Este Mês</p>
                    <p className="text-2xl font-bold text-green-600">{userStats.monthly_points}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Badges</p>
                    <p className="text-2xl font-bold text-purple-600">{userStats.badges.length}</p>
                  </div>
                </div>
                
                {/* Progresso para próximo nível */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progresso para {getNextLevel(userStats.total_points)?.name || 'Max Level'}</span>
                    <span>{Math.round(getProgressToNextLevel(userStats.total_points))}%</span>
                  </div>
                  <Progress value={getProgressToNextLevel(userStats.total_points)} className="h-3" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs Principais */}
      <Tabs defaultValue="ranking" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="ranking">Ranking</TabsTrigger>
          <TabsTrigger value="challenges">Desafios</TabsTrigger>
          <TabsTrigger value="badges">Conquistas</TabsTrigger>
          <TabsTrigger value="rewards">Recompensas</TabsTrigger>
        </TabsList>
        
        {/* Tab Ranking */}
        <TabsContent value="ranking">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Ranking da Equipe
              </CardTitle>
              <CardDescription>
                Classificação baseada em pontos acumulados este mês
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((employee, index) => {
                  const level = getUserLevel(employee.total_points)
                  const isCurrentUser = employee.employee_id === user?.id
                  
                  return (
                    <motion.div
                      key={employee.employee_id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex items-center gap-4 p-4 rounded-lg border ${
                        isCurrentUser ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/20' : 'hover:bg-muted/50'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          index === 0 ? 'bg-yellow-500 text-white' :
                          index === 1 ? 'bg-gray-300 text-gray-700' :
                          index === 2 ? 'bg-amber-600 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </div>
                        
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                            {employee.employee_name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{employee.employee_name}</h3>
                          {isCurrentUser && <Badge variant="secondary">Você</Badge>}
                          <Badge className={`${level.bg} ${level.color}`}>
                            {level.name}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {employee.total_points} pontos
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            +{employee.monthly_points} este mês
                          </span>
                          <span className="flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            {employee.badges.length} badges
                          </span>
                        </div>
                      </div>

                      {index < 3 && (
                        <div className="text-right">
                          {index === 0 && <Trophy className="w-6 h-6 text-yellow-500" />}
                          {index === 1 && <Medal className="w-6 h-6 text-gray-400" />}
                          {index === 2 && <Medal className="w-6 h-6 text-amber-600" />}
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Desafios */}
        <TabsContent value="challenges">
          <div className="grid gap-6 md:grid-cols-2">
            {challenges.map((challenge, index) => {
              const category = badgeCategories[challenge.category]
              const CategoryIcon = category.icon
              const isParticipating = challenge.participants.includes(user?.id)
              const progressPercent = (challenge.progress / challenge.total) * 100
              
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg ${category.bg} flex items-center justify-center`}>
                            <CategoryIcon className={`w-5 h-5 ${category.color}`} />
                          </div>
                          
                          <div>
                            <CardTitle className="text-lg">{challenge.title}</CardTitle>
                            <Badge className={`${category.bg} ${category.color} mt-1`}>
                              {category.name}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-yellow-600">
                            <Star className="w-4 h-4" />
                            <span className="font-bold">{challenge.points}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{challenge.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progresso</span>
                          <span>{challenge.progress}/{challenge.total}</span>
                        </div>
                        <Progress value={progressPercent} className="h-2" />
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(challenge.deadline).toLocaleDateString('pt-BR')}
                        </span>
                        
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {challenge.participants.length} participantes
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        {!isParticipating ? (
                          <Button 
                            size="sm" 
                            onClick={() => handleJoinChallenge(challenge.id)}
                            className="flex-1"
                          >
                            Participar
                          </Button>
                        ) : (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="flex-1"
                              disabled
                            >
                              Participando
                            </Button>
                            
                            {challenge.status === 'active' && progressPercent < 100 && (
                              <Button
                                size="sm"
                                onClick={() => handleCompleteChallenge(challenge.id)}
                                className="gap-1"
                              >
                                <CheckCircle className="w-3 h-3" />
                                Concluir
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </TabsContent>

        {/* Tab Badges/Conquistas */}
        <TabsContent value="badges">
          <div className="space-y-6">
            
            {/* Minhas Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Minhas Conquistas</CardTitle>
                <CardDescription>
                  Badges conquistadas através dos seus esforços
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userStats && userStats.badges.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {userStats.badges.map((badgeId, index) => {
                      const badge = mockData.gamification.achievements.find(a => a.id === badgeId)
                      if (!badge) return null
                      
                      const BadgeIcon = getBadgeIcon(badge.id)
                      
                      return (
                        <motion.div
                          key={badgeId}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="cursor-pointer"
                          onClick={() => openBadgeModal(badge)}
                        >
                          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                              <BadgeIcon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="font-semibold mb-1">{badge.name}</h3>
                            <p className="text-xs text-muted-foreground">{badge.description}</p>
                            <div className="flex items-center justify-center gap-1 mt-2 text-yellow-600">
                              <Star className="w-3 h-3" />
                              <span className="text-xs font-medium">{badge.points} pts</span>
                            </div>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Nenhuma conquista ainda</h3>
                    <p className="text-muted-foreground">
                      Participe de desafios para ganhar suas primeiras badges!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Todas as Badges Disponíveis */}
            <Card>
              <CardHeader>
                <CardTitle>Todas as Conquistas</CardTitle>
                <CardDescription>
                  Badges disponíveis para conquistar
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {mockData.gamification.achievements.map((badge, index) => {
                    const BadgeIcon = getBadgeIcon(badge.id)
                    const isEarned = userStats?.badges.includes(badge.id)
                    
                    return (
                      <motion.div
                        key={badge.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="cursor-pointer"
                        onClick={() => openBadgeModal(badge)}
                      >
                        <Card className={`text-center p-6 hover:shadow-lg transition-all ${
                          isEarned ? 'bg-yellow-50 border-yellow-200' : 'opacity-60 hover:opacity-80'
                        }`}>
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                            isEarned 
                              ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                              : 'bg-gray-200'
                          }`}>
                            <BadgeIcon className={`w-8 h-8 ${isEarned ? 'text-white' : 'text-gray-500'}`} />
                          </div>
                          
                          <h3 className="font-semibold mb-1">{badge.name}</h3>
                          <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                          
                          <div className="flex items-center justify-center gap-1 text-yellow-600">
                            <Star className="w-3 h-3" />
                            <span className="text-xs font-medium">{badge.points} pts</span>
                          </div>
                          
                          {isEarned && (
                            <Badge className="mt-2 bg-green-100 text-green-800">
                              Conquistada!
                            </Badge>
                          )}
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab Recompensas */}
        <TabsContent value="rewards">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-purple-500" />
                Loja de Recompensas
              </CardTitle>
              <CardDescription>
                Troque seus pontos por recompensas especiais
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Gift className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Em Breve!</h3>
                <p className="text-muted-foreground">
                  Sistema de recompensas em desenvolvimento. <br />
                  Continue acumulando pontos!
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal Criar Desafio */}
      <Dialog open={showCreateChallengeModal} onOpenChange={setShowCreateChallengeModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Criar Novo Desafio</DialogTitle>
            <DialogDescription>
              Crie um desafio para engajar a equipe
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título do Desafio</Label>
              <Input
                id="title"
                value={challengeData.title}
                onChange={(e) => setChallengeData({...challengeData, title: e.target.value})}
                placeholder="Ex: Sprint Master Challenge"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={challengeData.description}
                onChange={(e) => setChallengeData({...challengeData, description: e.target.value})}
                placeholder="Descreva o que deve ser feito para completar o desafio"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <select 
                  id="category"
                  value={challengeData.category}
                  onChange={(e) => setChallengeData({...challengeData, category: e.target.value})}
                  className="w-full p-2 border rounded-md"
                >
                  {Object.entries(badgeCategories).map(([key, category]) => (
                    <option key={key} value={key}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="points">Pontos de Recompensa</Label>
                <Input
                  id="points"
                  type="number"
                  value={challengeData.points}
                  onChange={(e) => setChallengeData({...challengeData, points: e.target.value})}
                  placeholder="150"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="total">Meta (Quantidade)</Label>
                <Input
                  id="total"
                  type="number"
                  value={challengeData.total}
                  onChange={(e) => setChallengeData({...challengeData, total: e.target.value})}
                  placeholder="5"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="deadline">Prazo</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={challengeData.deadline}
                  onChange={(e) => setChallengeData({...challengeData, deadline: e.target.value})}
                />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateChallengeModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateChallenge}>
              Criar Desafio
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Badge Details */}
      <Dialog open={showBadgeModal} onOpenChange={setShowBadgeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes da Conquista</DialogTitle>
          </DialogHeader>
          
          {selectedBadge && (
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto">
                {React.createElement(getBadgeIcon(selectedBadge.id), {
                  className: 'w-12 h-12 text-white'
                })}
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-2">{selectedBadge.name}</h2>
                <p className="text-muted-foreground mb-4">{selectedBadge.description}</p>
                
                <div className="flex items-center justify-center gap-2 text-yellow-600">
                  <Star className="w-5 h-5" />
                  <span className="font-bold text-lg">{selectedBadge.points} pontos</span>
                </div>
              </div>
              
              {userStats?.badges.includes(selectedBadge.id) && (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Conquistada!
                </Badge>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
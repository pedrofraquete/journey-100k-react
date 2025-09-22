# 🚀 Journey 100k - Sistema de Gestão Empresarial (React)

<div align="center">
  <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
</div>

## 📋 Sobre o Projeto

O **Journey 100k** é um sistema completo de gestão empresarial desenvolvido em React, oferecendo uma plataforma moderna e intuitiva para controle de projetos, equipe, finanças e muito mais.

### ✨ Características Principais

- 🎨 **Interface Moderna**: Design profissional com Tailwind CSS e shadcn/ui
- ⚡ **Performance Superior**: Construído com Vite e React 18
- 🔐 **Autenticação Segura**: Integração completa com Supabase
- 📊 **Dashboard Rico**: Gráficos interativos com Recharts
- 🧭 **Navegação Intuitiva**: Sistema de roteamento com React Router
- 📱 **Responsivo**: Design mobile-first
- 🌙 **Tema Claro/Escuro**: Suporte completo a temas
- 🔒 **Controle de Acesso**: Sistema de permissões por roles

## 🏗️ Módulos Implementados

| Módulo | Descrição | Status |
|--------|-----------|--------|
| 🏠 **Dashboard** | Visão geral e métricas | ✅ Completo |
| 👥 **Funcionários** | Gestão de equipe | 🚧 Em desenvolvimento |
| 📁 **Projetos** | Gerenciamento de projetos | 🚧 Em desenvolvimento |
| 💰 **Financeiro** | Controle financeiro | 🚧 Em desenvolvimento |
| 💬 **Chat** | Comunicação interna | 🚧 Em desenvolvimento |
| ⏰ **Ponto Digital** | Controle de ponto | 🚧 Em desenvolvimento |
| 📄 **Documentos** | Gestão de arquivos | 🚧 Em desenvolvimento |
| 📊 **Relatórios** | Analytics e reports | 🚧 Em desenvolvimento |
| 🏆 **Gamificação** | Engajamento da equipe | 🚧 Em desenvolvimento |
| ⚙️ **Configurações** | Administração | 🚧 Em desenvolvimento |

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca principal
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **Tailwind CSS** - Framework CSS
- **shadcn/ui** - Componentes UI
- **Lucide React** - Ícones
- **Recharts** - Gráficos
- **Framer Motion** - Animações

### Backend & Database
- **Supabase** - Backend as a Service
- **PostgreSQL** - Banco de dados
- **Row Level Security** - Segurança

### Desenvolvimento
- **ESLint** - Linting
- **PostCSS** - Processamento CSS
- **Autoprefixer** - Prefixos CSS

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- pnpm (recomendado) ou npm

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/pedrofraquete/journey-100k-react.git
cd journey-100k-react

# 2. Instale as dependências
pnpm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Supabase

# 4. Inicie o servidor de desenvolvimento
pnpm run dev

# 5. Acesse a aplicação
# http://localhost:5173
```

### Credenciais de Demonstração
- **Usuário**: `admin`
- **Senha**: `admin`

## ⚙️ Configuração do Supabase

### 1. Criar Projeto
1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Anote a URL e a chave anônima

### 2. Configurar Variáveis
```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 3. Executar Schema
Execute o schema SQL disponível no projeto original para criar as tabelas necessárias.

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes shadcn/ui
│   ├── Header.jsx      # Cabeçalho da aplicação
│   ├── Sidebar.jsx     # Menu lateral
│   ├── Layout.jsx      # Layout principal
│   └── ProtectedRoute.jsx # Proteção de rotas
├── contexts/           # Contextos React
│   └── AuthContext.jsx # Contexto de autenticação
├── hooks/              # Hooks customizados
├── lib/                # Utilitários e configurações
│   ├── supabase.js     # Configuração Supabase
│   └── utils.js        # Funções utilitárias
├── pages/              # Páginas da aplicação
│   ├── Login.jsx       # Página de login
│   └── Dashboard.jsx   # Dashboard principal
├── App.jsx             # Componente principal
└── main.jsx            # Ponto de entrada
```

## 🎨 Design System

### Cores Principais
- **Primária**: Azul (#3b82f6)
- **Secundária**: Roxo (#8b5cf6)
- **Sucesso**: Verde (#10b981)
- **Erro**: Vermelho (#ef4444)
- **Aviso**: Amarelo (#f59e0b)

### Componentes
- Baseados no **shadcn/ui**
- Totalmente customizáveis
- Suporte a temas claro/escuro
- Acessibilidade (a11y) integrada

## 🔐 Sistema de Autenticação

### Roles Disponíveis
- **super_admin**: Acesso total
- **admin**: Acesso administrativo
- **manager**: Acesso gerencial
- **employee**: Acesso básico

### Proteção de Rotas
```jsx
<ProtectedRoute requiredRoles={['admin', 'manager']}>
  <ComponenteProtegido />
</ProtectedRoute>
```

## 📊 Métricas e Analytics

### Dashboard Inclui
- 📈 Receita total e crescimento
- 📁 Status dos projetos
- 👥 Informações da equipe
- ✅ Taxa de conclusão de tarefas
- 📊 Gráficos interativos
- 💰 Transações recentes

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Configurar variáveis de ambiente no painel
```

### Netlify
```bash
# 1. Build
pnpm run build

# 2. Deploy pasta dist/
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença **Proprietária** - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Desenvolvido por

**Pedro Fraquete** - Soluzione Giusta
- 🌐 Website: [soluzionegiusta.com](https://soluzionegiusta.com)
- 📧 Email: pedro@soluzionegiusta.com

---

<div align="center">
  <p>Feito com ❤️ e muito ☕ pela equipe Soluzione Giusta</p>
  <p>© 2025 Journey 100k - Todos os direitos reservados</p>
</div>

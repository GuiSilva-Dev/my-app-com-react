# FitLife Pro - Aplicativo de Fitness

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

## 📱 Visão Geral

**FitLife Pro** é um aplicativo mobile de fitness desenvolvido com Expo e React Native. A plataforma permite que os usuários acompanhem seus treinos, gerenciem exercícios e visualizem seu progresso de forma intuitiva.

---

## 🏗️ Arquitetura do Projeto

O projeto é dividido em dois componentes principais:

```
App FitLife Pro/
├── Back-end/          # Servidor Express (TypeScript)
└── my-app/            # App Mobile Expo (React Native + TypeScript)
```

---

## 🎯 Funcionalidades

### Frontend (my-app)
- ✅ **Autenticação**: Sistema de signup e login
- ✅ **Gerenciamento de Exercícios**: Visualizar e gerenciar exercícios
- ✅ **Plano de Treino**: Ver exercícios programados para hoje
- ✅ **Perfil do Usuário**: Gerenciar dados pessoais
- ✅ **Histórico de Treinos**: Acompanhar progresso
- ✅ **Interface Responsiva**: Suporte para múltiplas plataformas (iOS, Android, Web)

### Backend (Back-end)
- ✅ **API REST**: Endpoints para gerenciar dados
- ✅ **CORS Habilitado**: Suporte para requisições cross-origin
- ✅ **TypeScript**: Type-safe development
- ✅ **Express**: Framework web moderno

---

## 📋 Estrutura de Pastas

### Frontend (my-app/src/)

```
src/
├── app/                      # Rotas principais
│   ├── _layout.tsx          # Layout raiz
│   ├── index.tsx            # Tela inicial
│   ├── signup.tsx           # Tela de cadastro
│   └── (tabs)/              # Navegação com abas
│       ├── _layout.tsx      # Layout das abas
│       ├── index.tsx        # Home
│       ├── profile.tsx      # Perfil
│       ├── schedule.tsx     # Cronograma
│       └── workout.tsx      # Treino
│
├── components/              # Componentes reutilizáveis
│   ├── button.tsx          # Componente botão
│   ├── input.tsx           # Componente input
│   └── detail-screen.tsx   # Tela de detalhes
│
└── exercises/              # Módulo de exercícios
    ├── constants.tsx       # Constantes do módulo
    ├── exercisesScreen.tsx # Tela de exercícios
    ├── exercisesDetails.tsx# Detalhes do exercício
    ├── Library.tsx         # Biblioteca de exercícios
    ├── TodayWorkoutView.tsx# Visualização de treino de hoje
    ├── components/
    │   └── exercises.tsx   # Componente de exercício
    └── hooks/
        ├── useExercises.tsx# Hook para gerenciar exercícios
        └── toast.tsx       # Hook para notificações
```

### Backend (Back-end/)

```
Back-end/
├── server.ts               # Arquivo principal do servidor
├── package.json            # Dependências do projeto
├── tsconfig.json           # Configuração TypeScript
└── history.json            # Histórico de dados (opcional)
```

---

## 🚀 Como Começar

### Pré-requisitos

- **Node.js** (v16 ou superior)
- **npm** ou **yarn**
- **Expo CLI** (instalado globalmente)
- **TypeScript** (v5.9+)

### Instalação

#### 1. Clone ou abra o repositório
```bash
cd "App FitLife Pro"
```

#### 2. Instale as dependências do Backend
```bash
cd Back-end
npm install
```

#### 3. Instale as dependências do Frontend
```bash
cd ../my-app
npm install
```

---

## 💻 Executando o Projeto

### Backend

Para iniciar o servidor Express:

```bash
cd Back-end
npm run dev
```

O servidor será iniciado em `http://localhost:3000` (porta padrão, ajuste conforme necessário).

### Frontend

Para iniciar o app Expo:

```bash
cd my-app
npm start
```

Após iniciar, você pode escolher:
- **Android**: Pressione `a`
- **iOS**: Pressione `i`
- **Web**: Pressione `w`

---

## 📦 Dependências Principais

### Frontend (my-app)

| Dependência | Versão | Descrição |
|------------|--------|-----------|
| `expo` | ~54.0.33 | Framework React Native |
| `react-native` | 0.81.5 | Framework mobile |
| `expo-router` | ~6.0.23 | Roteamento e navegação |
| `axios` | ^1.16.0 | Cliente HTTP |
| `react-navigation` | ^7.1.8 | Navegação entre telas |
| `lucide-react-native` | ^1.14.0 | Biblioteca de ícones |
| `expo-linear-gradient` | ~15.0.8 | Gradientes lineares |

### Backend (Back-end)

| Dependência | Versão | Descrição |
|------------|--------|-----------|
| `express` | ^5.2.1 | Framework web |
| `cors` | ^2.8.6 | Middleware CORS |
| `axios` | ^1.16.0 | Cliente HTTP |
| `ts-node` | ^10.9.2 | Execução de TypeScript |

---

## 🔧 Scripts Disponíveis

### Frontend (my-app)

```bash
npm start       # Inicia o Expo Dev Client
npm run android # Compila para Android
npm run ios     # Compila para iOS
npm run web     # Compila para Web
```

### Backend (Back-end)

```bash
npm run dev     # Inicia o servidor em modo desenvolvimento
npm test        # Executa testes (não configurado ainda)
```

---

## 📝 Configuração

### app.json (Frontend)

- **Nome**: FitPro
- **Slug**: fitpro
- **Versão**: 1.0.0
- **Orientação**: Portrait
- **ícone**: `./assets/images/icone.png`

### tsconfig.json (Ambos)

- **Target**: ES2020 ou ES2023
- **Module**: CommonJS
- **Strict**: Habilitado
- **esModuleInterop**: Habilitado

---

## 🎨 Componentes Principais

### Componentes Reutilizáveis

1. **Button** (`components/button.tsx`)
   - Botão personalizado com estilos padrão

2. **Input** (`components/input.tsx`)
   - Campo de entrada com validação

3. **DetailScreen** (`components/detail-screen.tsx`)
   - Tela genérica para detalhes de itens

### Módulo de Exercícios

- **ExercisesScreen**: Exibe lista de exercícios disponíveis
- **ExercisesDetails**: Mostra detalhes de um exercício específico
- **Library**: Biblioteca completa de exercícios
- **TodayWorkoutView**: Treino programado para hoje
- **useExercises**: Hook para gerenciar estado de exercícios
- **toast**: Hook para notificações

---

## 🔐 Autenticação

O app possui um sistema de autenticação com:
- **Signup** (`app/signup.tsx`): Criação de nova conta
- **Login** (`app/index.tsx`): Acesso à conta existente

---

## 📱 Navegação

A navegação é feita através do **Expo Router** com estrutura em abas:

- **Home**: Dashboard principal
- **Schedule**: Cronograma de treinos
- **Workout**: Visualização de treinos
- **Profile**: Perfil do usuário

---

## 🛠️ Desenvolvimento

### TypeScript

O projeto utiliza TypeScript para maior segurança de tipos:

- Frontend: `tsconfig.json` na raiz de my-app
- Backend: `tsconfig.json` na raiz de Back-end

### Linting e Formatação

Verifique se há erros de TypeScript:

```bash
cd my-app
npx tsc --noEmit
```

---

## 📊 Estado e Hooks

### useExercises Hook

Gerencia o estado global de exercícios:
- Carregamento de exercícios
- Filtros e buscas
- Seleção de exercício atual

### toast Hook

Gerencia notificações na aplicação

---

## 🌐 API Endpoints (Backend)

O backend fornece endpoints para:
- Gerenciar usuários
- Gerenciar exercícios
- Gerenciar treinos
- Histórico de atividades

**Porta padrão**: 3000 (ajustável)

---

## 📚 Assets

Os assets estão localizados em:
- **Frontend**: `my-app/assets/images/`
- Ícone principal: `icone.png`

---

## ⚙️ Configurações Importantes

### CORS (Backend)

O CORS está habilitado para aceitar requisições do frontend:

```javascript
const cors = require('cors');
app.use(cors());
```

### Axios (Frontend e Backend)

Configurado para requisições HTTP:
- Frontend: Comunicação com backend
- Backend: Requisições externas (se necessário)

---

## 🐛 Troubleshooting

### Backend não inicia

```bash
# Verifique se a porta está disponível
# Ou mude a porta no servidor.ts
```

### App não conecta ao backend

- Verifique se o backend está rodando
- Confirme o IP e porta corretos
- Verifique as configurações de CORS

### Erros de TypeScript

```bash
npm run check-types  # ou npx tsc --noEmit
```

---

## 📞 Suporte

Para problemas ou dúvidas, verifique:
1. Console de erros do Expo (`npm start` mostra logs)
2. Network tab do Chrome DevTools
3. Logs do servidor backend

---

## 📄 Licença

MIT/ISC - Veja `package.json` para mais detalhes

---

## 🎉 Status do Projeto

- ✅ Estrutura base pronta
- ✅ Frontend e Backend configurados
- ✅ Navegação implementada
- ⏳ Em desenvolvimento

---

**Última atualização**: 2026-07-11

Para começar, execute:
```bash
cd Back-end && npm run dev
# Em outro terminal:
cd my-app && npm start
```

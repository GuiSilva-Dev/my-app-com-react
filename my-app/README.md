# 📱 FitLife Pro - Frontend

App mobile desenvolvido com **Expo**, **React Native** e **TypeScript**.

## 📋 Visão Geral

Aplicativo de fitness multiplataforma que permite:
- Visualizar e gerenciar exercícios
- Acompanhar treinos diários
- Gerenciar perfil de usuário
- Histórico de atividades
- Planejamento de cronograma

## 📁 Estrutura

```
my-app/
├── app/                    # Rotas (Expo Router)
├── src/                    # Código fonte
│   ├── app/               # Telas principais
│   ├── components/        # Componentes reutilizáveis
│   └── exercises/         # Módulo de exercícios
├── assets/                # Imagens e recursos
├── app.json              # Configuração Expo
├── package.json          # Dependências
├── tsconfig.json         # Configuração TypeScript
├── expo-env.d.ts         # Tipos Expo
└── README.md            # Esta documentação
```

## 📦 Dependências

### Runtime

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `expo` | ~54.0.33 | Framework React Native |
| `react-native` | 0.81.5 | Framework mobile |
| `react` | 19.1.0 | Biblioteca UI |
| `expo-router` | ~6.0.23 | Roteamento e navegação |
| `axios` | ^1.16.0 | Cliente HTTP |
| `react-navigation` | ^7.1.8 | Navegação |
| `lucide-react-native` | ^1.14.0 | Ícones |
| `expo-linear-gradient` | ~15.0.8 | Gradientes |

### Desenvolvimento

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `typescript` | ~5.9.2 | Suporte a TypeScript |
| `@types/react` | ~19.1.0 | Tipos React |

## 🚀 Como Iniciar

### 1. Instalação

```bash
npm install
```

### 2. Iniciar Expo

```bash
npm start
```

### 3. Escolher Plataforma

- **Android**: Pressione `a`
- **iOS**: Pressione `i`
- **Web**: Pressione `w`

## 📱 Plataformas Suportadas

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Web
```bash
npm run web
```

## 🎯 Estrutura de Pastas

### `/app` - Rotas Principais

- `_layout.tsx` - Layout raiz
- `index.tsx` - Home/Login
- `signup.tsx` - Cadastro

### `/src/app/(tabs)` - Navegação com Abas

- `_layout.tsx` - Container de abas
- `index.tsx` - Home/Dashboard
- `profile.tsx` - Perfil do usuário
- `schedule.tsx` - Cronograma
- `workout.tsx` - Tela de treino

### `/src/components` - Componentes Reutilizáveis

- `button.tsx` - Botão personalizado
- `input.tsx` - Campo de entrada
- `detail-screen.tsx` - Tela genérica de detalhes

### `/src/exercises` - Módulo de Exercícios

- `exercisesScreen.tsx` - Lista de exercícios
- `exercisesDetails.tsx` - Detalhes do exercício
- `Library.tsx` - Biblioteca completa
- `TodayWorkoutView.tsx` - Treino do dia
- `constants.tsx` - Constantes do módulo
- `/components/exercises.tsx` - Componente de exercício
- `/hooks/useExercises.tsx` - Hook de estado
- `/hooks/toast.tsx` - Notificações

### `/assets` - Recursos

- `images/icone.png` - Ícone da app
- Demais imagens e assets

## ⚙️ Configuração

### app.json

Configurações do Expo:

```json
{
  "expo": {
    "name": "FitPro",
    "slug": "fitpro",
    "version": "1.0.0",
    "orientation": "portrait",
    "scheme": "fitpro",
    "icon": "./assets/images/icone.png"
  }
}
```

### tsconfig.json

TypeScript configurado com strict mode:
- `strict: true`
- `esModuleInterop: true`
- `skipLibCheck: true`

## 🔌 Conexão com Backend

### Configuração de API

Arquivo de configuração (ex: `src/config/api.ts`):

```typescript
import axios from 'axios';

const API_URL = 'http://localhost:3000'; // Backend

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export default api;
```

### Exemplo de Requisição

```typescript
import api from '@/config/api';

const fetchExercises = async () => {
  const response = await api.get('/api/exercises');
  return response.data;
};
```

## 🧭 Navegação

### Estrutura Expo Router

```
/                    # Tela inicial
/signup              # Cadastro
/(tabs)              # Abas protegidas
  /                  # Home
  /profile           # Perfil
  /schedule          # Cronograma
  /workout           # Treino
/exercises           # Exercícios
```

### Navegando

```typescript
import { useRouter } from 'expo-router';

export default function MyComponent() {
  const router = useRouter();
  
  return (
    <Button onPress={() => router.push('/profile')} />
  );
}
```

## 🎨 Componentes

### Button

```tsx
import { Button } from '@/components/button';

<Button 
  title="Clique aqui"
  onPress={() => handlePress()}
/>
```

### Input

```tsx
import { Input } from '@/components/input';

<Input
  placeholder="Digite seu nome"
  value={name}
  onChangeText={setName}
/>
```

### DetailScreen

```tsx
import { DetailScreen } from '@/components/detail-screen';

<DetailScreen
  title="Detalhes do Exercício"
  data={exerciseData}
/>
```

## 🪝 Hooks Personalizados

### useExercises

Gerencia estado de exercícios:

```typescript
import { useExercises } from '@/exercises/hooks/useExercises';

const { 
  exercises, 
  loading, 
  error, 
  getExercise 
} = useExercises();
```

### toast

Notificações:

```typescript
import { useToast } from '@/exercises/hooks/toast';

const { showToast } = useToast();
showToast('Exercício adicionado!', 'success');
```

## 🎬 Começar um Novo Desenvolvedor

1. **Clone/Abra o projeto**
   ```bash
   cd my-app
   npm install
   ```

2. **Inicie o Expo**
   ```bash
   npm start
   ```

3. **Scan QR Code** com Expo Go ou emulador

4. **Faça alterações** e veja mudanças ao vivo

## 🐛 Troubleshooting

### App não inicia

```bash
# Limpe cache
npx expo start --clear

# Ou reinstale dependências
rm -rf node_modules
npm install
```

### Erros de TypeScript

```bash
# Verifique tipos
npx tsc --noEmit

# Veja erros registrados
cat ts_errors.txt
```

### Não conecta ao backend

- Verifique se backend está rodando (`npm run dev` em `Back-end/`)
- Confirme IP/Porta corretos
- Verifique configuração de CORS no backend

### Problemas de Metro Bundler

```bash
npx expo start --clear
```

## 📚 Recursos Úteis

- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/routing/introduction/)
- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/)

## 📱 Testando em Diferentes Dispositivos

### Android Emulator

```bash
npm run android
```

### iOS Simulator (Mac)

```bash
npm run ios
```

### Física com Expo Go

1. Instale [Expo Go](https://expo.dev/client)
2. Escaneie QR code de `npm start`

## 🚀 Build para Produção

### Android APK

```bash
npx eas build --platform android
```

### iOS IPA

```bash
npx eas build --platform ios
```

> Requer conta Expo CLI

## 🔐 Segurança

- [ ] Validar todos os inputs
- [ ] Armazenar tokens com segurança (AsyncStorage)
- [ ] Usar HTTPS em produção
- [ ] Implementar refresh token
- [ ] Sanitizar dados exibidos

## 📊 Performance

- Lazy load componentes com `React.lazy()`
- Otimize imagens
- Use `useMemo` e `useCallback`
- FlatList para listas grandes

## 📝 Convenções de Código

- **Componentes**: PascalCase (`MyComponent.tsx`)
- **Hooks**: camelCase (`useMyHook.ts`)
- **Pastas**: lowercase (`src/components/`)
- **Estilos**: StyleSheet do React Native

## 🎯 Próximas Etapas

- [ ] Integrar com banco de dados real
- [ ] Implementar autenticação JWT
- [ ] Adicionar testes (Jest)
- [ ] Implementar analytics
- [ ] Dark mode
- [ ] Offline mode com AsyncStorage

---

**Última atualização**: 2026-07-11

Para começar rapidamente:
```bash
npm install && npm start
```

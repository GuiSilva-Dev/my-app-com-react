# 📱 /src/app - Rotas e Telas Principais

Contém as rotas e telas principais da aplicação usando **Expo Router**.

## 📋 Visão Geral

Este diretório define a navegação e telas raiz do aplicativo:

- Autenticação (Login/Signup)
- Navegação com abas (após autenticação)

## 📁 Estrutura

```
app/
├── _layout.tsx              # Layout raiz
├── index.tsx               # Tela inicial / Login
├── signup.tsx              # Tela de cadastro
└── (tabs)/                 # Grupo de navegação com abas
    ├── _layout.tsx         # Container de abas
    ├── index.tsx           # Home / Dashboard
    ├── profile.tsx         # Perfil do usuário
    ├── schedule.tsx        # Cronograma
    └── workout.tsx         # Tela de treino
```

## 🔄 Fluxo de Navegação

```
/ (index.tsx - Login)
  ↓
  ├→ /signup (signup.tsx - Cadastro)
  │  ↓
  └→ /(tabs) (Autenticado)
     ├→ / (Home)
     ├→ /profile (Perfil)
     ├→ /schedule (Cronograma)
     └→ /workout (Treino)
```

## 📄 Arquivos

### `_layout.tsx` - Layout Raiz

Define o layout global e configuração de navegação:

```tsx
import { Stack } from 'expo-router/stack';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
```

**Responsabilidades:**
- Envolver toda a app
- Definir providers globais (contexts, themes)
- Configuração de rotas
- Temas e estilos globais

### `index.tsx` - Tela Inicial / Login

Tela de autenticação inicial:

```tsx
import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Validar e fazer login
    router.replace('/(tabs)');
  };

  return (
    <View>
      <TextInput 
        placeholder="Email" 
        value={email}
        onChangeText={setEmail}
      />
      <TextInput 
        placeholder="Senha" 
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Login" onPress={handleLogin} />
      <Button 
        title="Cadastrar" 
        onPress={() => router.push('/signup')}
      />
    </View>
  );
}
```

**Responsabilidades:**
- Captura credenciais
- Valida entrada
- Autentica usuário
- Navega para /(tabs) após sucesso

### `signup.tsx` - Tela de Cadastro

Permite novo usuário criar conta:

```tsx
import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function SignupScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSignup = () => {
    // Criar conta
    router.replace('/(tabs)');
  };

  return (
    <View>
      <TextInput 
        placeholder="Nome" 
        value={name}
        onChangeText={setName}
      />
      <TextInput 
        placeholder="Email" 
        value={email}
        onChangeText={setEmail}
      />
      <TextInput 
        placeholder="Senha" 
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Cadastrar" onPress={handleSignup} />
      <Button 
        title="Voltar" 
        onPress={() => router.back()}
      />
    </View>
  );
}
```

### `(tabs)/_layout.tsx` - Container de Abas

Define a navegação com abas para seções autenticadas:

```tsx
import { Tabs } from 'expo-router/tabs';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: 'Cronograma',
          tabBarIcon: ({ color }) => (
            <Ionicons name="calendar" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="workout"
        options={{
          title: 'Treino',
          tabBarIcon: ({ color }) => (
            <Ionicons name="dumbbell" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

### `(tabs)/index.tsx` - Home / Dashboard

Tela principal após login:

```tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useExercises } from '@/exercises/hooks/useExercises';

export default function HomeScreen() {
  const { exercises } = useExercises();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao FitLife Pro!</Text>
      <Text style={styles.subtitle}>Exercícios de Hoje:</Text>
      <FlatList
        data={exercises}
        renderItem={({ item }) => (
          <Text>{item.name}</Text>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginTop: 16,
  },
});
```

**Responsabilidades:**
- Dashboard principal
- Resumo de atividades
- Links para outras seções

### `(tabs)/profile.tsx` - Perfil do Usuário

Gerencia informações do perfil:

```tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function ProfileScreen() {
  const [name, setName] = useState('João');
  const [email, setEmail] = useState('joao@example.com');

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Meu Perfil</Text>
      <TextInput 
        placeholder="Nome" 
        value={name}
        onChangeText={setName}
        style={{ borderBottomWidth: 1, marginTop: 16 }}
      />
      <TextInput 
        placeholder="Email" 
        value={email}
        onChangeText={setEmail}
        style={{ borderBottomWidth: 1, marginTop: 16 }}
      />
      <Button title="Salvar" onPress={() => {}} />
    </View>
  );
}
```

### `(tabs)/schedule.tsx` - Cronograma

Visualiza cronograma de treinos:

```tsx
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function ScheduleScreen() {
  const schedule = [
    { day: 'Segunda', exercise: 'Peito e Tríceps' },
    { day: 'Terça', exercise: 'Costas e Bíceps' },
    { day: 'Quarta', exercise: 'Perna' },
  ];

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Cronograma</Text>
      {schedule.map((item, idx) => (
        <View key={idx} style={{ marginTop: 16, padding: 12, backgroundColor: '#f0f0f0' }}>
          <Text style={{ fontWeight: 'bold' }}>{item.day}</Text>
          <Text>{item.exercise}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
```

### `(tabs)/workout.tsx` - Tela de Treino

Mostra treino detalhado do dia:

```tsx
import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { TodayWorkoutView } from '@/exercises/TodayWorkoutView';

export default function WorkoutScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Treino de Hoje</Text>
      <TodayWorkoutView />
    </View>
  );
}
```

## 🧭 Navegando Entre Telas

### Ir para uma Tela

```typescript
import { useRouter } from 'expo-router';

const router = useRouter();

// Navegar para tela
router.push('/profile');

// Navegar e substituir (não voltar)
router.replace('/(tabs)');

// Voltar
router.back();
```

### Links de Navegação

```tsx
import { Link } from 'expo-router';

<Link href="/profile">
  <Text>Ir para Perfil</Text>
</Link>
```

## 🔐 Proteção de Rotas

Implemente verificação de autenticação:

```tsx
// app/_layout.tsx

import { useEffect } from 'react';
import { useRouter, SplashScreen } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    // Verificar token armazenado
    checkAuthStatus();
  }, []);

  if (isLoading) return null;

  return (
    <Stack>
      {isSignedIn ? (
        <Stack.Screen name="(tabs)" />
      ) : (
        <Stack.Screen name="index" />
      )}
    </Stack>
  );
}
```

## 🎨 Personalizando Abas

```tsx
<Tabs.Screen
  name="workout"
  options={{
    title: 'Treino',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="barbell" color={color} size={size} />
    ),
    tabBarBadge: 3, // Mostrar notificação
    headerShown: true,
  }}
/>
```

## 📚 Recursos

- [Expo Router Docs](https://docs.expo.dev/routing/introduction/)
- [React Navigation](https://reactnavigation.org/)
- [Ionicons](https://ionic.io/ionicons)

## 🚀 Próximas Pastas

- [components/README.md](../components/README.md)
- [exercises/README.md](../exercises/README.md)

---

**Última atualização**: 2026-07-11

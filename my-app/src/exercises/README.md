# 💪 /src/exercises - Módulo de Exercícios

Módulo completo para gerenciar exercícios no aplicativo FitLife Pro.

## 📋 Visão Geral

Contém toda a lógica, componentes e hooks relacionados a exercícios:
- Visualização de exercícios
- Detalhes do exercício
- Biblioteca de exercícios
- Treino do dia
- Hooks de estado

## 📁 Estrutura

```
exercises/
├── exercisesScreen.tsx       # Tela principal de exercícios
├── exercisesDetails.tsx      # Detalhes de um exercício
├── Library.tsx               # Biblioteca completa
├── TodayWorkoutView.tsx      # Visualização do treino de hoje
├── constants.tsx             # Constantes e dados estáticos
├── powershell.tsx            # (Arquivo especial - revisar)
├── components/
│   └── exercises.tsx         # Componente de exercício
├── hooks/
│   ├── useExercises.tsx      # Hook para gerenciar exercícios
│   └── toast.tsx             # Hook para notificações
└── README.md                # Esta documentação
```

## 📄 Arquivos Principais

### `constants.tsx` - Constantes e Dados

Dados estáticos e constantes do módulo:

```tsx
// constants.tsx

export const EXERCISE_CATEGORIES = [
  'Peito',
  'Costas',
  'Ombro',
  'Braço',
  'Perna',
  'Core',
];

export const EXERCISES_DATA = [
  {
    id: '1',
    name: 'Supino',
    category: 'Peito',
    sets: 4,
    reps: 8,
    weight: '80kg',
    difficulty: 'Intermediário',
  },
  {
    id: '2',
    name: 'Rosca Direta',
    category: 'Braço',
    sets: 3,
    reps: 10,
    weight: '20kg',
    difficulty: 'Iniciante',
  },
  // ... mais exercícios
];
```

### `exercisesScreen.tsx` - Tela Principal

Lista todos os exercícios disponíveis:

```tsx
import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useExercises } from './hooks/useExercises';
import { ExerciseItem } from './components/exercises';

export default function ExercisesScreen() {
  const { exercises, loading } = useExercises();

  if (loading) return <Text>Carregando...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercícios Disponíveis</Text>
      <FlatList
        data={exercises}
        renderItem={({ item }) => <ExerciseItem exercise={item} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
});
```

### `exercisesDetails.tsx` - Detalhes do Exercício

Mostra detalhes completos de um exercício:

```tsx
import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function ExerciseDetailsScreen() {
  const route = useRoute();
  const { exerciseId } = route.params;

  // Buscar detalhes do exercício
  // const exercise = fetchExercise(exerciseId);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Detalhes do Exercício</Text>
      {/* Mostrar detalhes */}
      <Button title="Iniciar Exercício" onPress={() => {}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
});
```

### `Library.tsx` - Biblioteca de Exercícios

Biblioteca completa com filtros e busca:

```tsx
import React, { useState } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import { EXERCISES_DATA } from './constants';
import { ExerciseItem } from './components/exercises';

export default function LibraryScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filtered = EXERCISES_DATA.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategory || ex.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar exercício..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filtered}
        renderItem={({ item }) => <ExerciseItem exercise={item} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
});
```

### `TodayWorkoutView.tsx` - Treino de Hoje

Mostra o treino planejado para hoje:

```tsx
import React from 'react';
import { View, FlatList, Text, Button, StyleSheet } from 'react-native';
import { useExercises } from './hooks/useExercises';

export default function TodayWorkoutView() {
  const { getTodayExercises } = useExercises();
  const todayExercises = getTodayExercises();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Treino de Hoje</Text>
      {todayExercises.length === 0 ? (
        <Text>Nenhum exercício agendado para hoje</Text>
      ) : (
        <FlatList
          data={todayExercises}
          renderItem={({ item }) => (
            <View style={styles.exerciseItem}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text>{item.sets} séries x {item.reps} repetições</Text>
              <Button title="Marcar como feito" onPress={() => {}} />
            </View>
          )}
          keyExtractor={item => item.id}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  exerciseItem: { padding: 12, backgroundColor: '#f0f0f0', borderRadius: 8, marginBottom: 8 },
  exerciseName: { fontSize: 16, fontWeight: 'bold' },
});
```

---

## 🎨 Componentes

### `components/exercises.tsx` - Componente de Exercício

Componente reutilizável que exibe um exercício:

```tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

interface ExerciseItemProps {
  exercise: {
    id: string;
    name: string;
    category: string;
    sets: number;
    reps: number;
    difficulty: string;
  };
}

export const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/exercises/${exercise.id}`)}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{exercise.name}</Text>
        <Text style={[
          styles.difficulty,
          exercise.difficulty === 'Iniciante' && styles.easy,
          exercise.difficulty === 'Intermediário' && styles.medium,
          exercise.difficulty === 'Avançado' && styles.hard,
        ]}>
          {exercise.difficulty}
        </Text>
      </View>
      <Text style={styles.category}>{exercise.category}</Text>
      <Text style={styles.info}>
        {exercise.sets} séries × {exercise.reps} repetições
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  difficulty: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  easy: { backgroundColor: '#34C759', color: '#fff' },
  medium: { backgroundColor: '#FF9500', color: '#fff' },
  hard: { backgroundColor: '#FF3B30', color: '#fff' },
  category: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  info: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
```

---

## 🪝 Hooks

### `hooks/useExercises.tsx` - Hook de Exercícios

Hook que gerencia o estado de exercícios:

```tsx
import { useState, useEffect } from 'react';
import { EXERCISES_DATA } from '../constants';

interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: number;
  weight: string;
  difficulty: string;
}

export const useExercises = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        // Buscar do backend
        // const response = await api.get('/exercises');
        // setExercises(response.data);
        
        // Usar dados locais por enquanto
        setExercises(EXERCISES_DATA);
      } catch (err) {
        setError('Erro ao carregar exercícios');
      } finally {
        setLoading(false);
      }
    };

    fetchExercises();
  }, []);

  const getExercise = (id: string) => {
    return exercises.find(ex => ex.id === id);
  };

  const getTodayExercises = () => {
    // Implementar lógica para exercícios de hoje
    return exercises.slice(0, 3); // Exemplo
  };

  return {
    exercises,
    loading,
    error,
    getExercise,
    getTodayExercises,
  };
};
```

### `hooks/toast.tsx` - Hook de Notificações

Hook para gerenciar notificações/toasts:

```tsx
import { useState } from 'react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (
    message: string,
    type: 'success' | 'error' | 'info' | 'warning' = 'info',
    duration: number = 3000
  ) => {
    const id = Date.now().toString();
    const newToast = { id, message, type };

    setToasts(prev => [...prev, newToast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  };

  return { toasts, showToast };
};
```

---

## 🔄 Fluxo de Dados

```
UI (exercisesScreen.tsx)
     ↓
Hook (useExercises)
     ↓
API / Local Data (constants.tsx)
     ↓
Backend (se aplicável)
```

---

## 🚀 Exemplos de Uso

### Listar exercícios

```tsx
import { useExercises } from '@/exercises/hooks/useExercises';

export function MyComponent() {
  const { exercises, loading } = useExercises();

  if (loading) return <Text>Carregando...</Text>;

  return (
    <View>
      {exercises.map(ex => (
        <Text key={ex.id}>{ex.name}</Text>
      ))}
    </View>
  );
}
```

### Mostrar notificação

```tsx
import { useToast } from '@/exercises/hooks/toast';

export function MyComponent() {
  const { showToast } = useToast();

  return (
    <Button
      title="Completar"
      onPress={() => showToast('Exercício completo!', 'success')}
    />
  );
}
```

---

## 📊 Tipos TypeScript

Adicione em um arquivo `types.ts`:

```tsx
export interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: number;
  weight: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  description?: string;
  imageUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  day: string;
  exercises: Exercise[];
}

export interface UserProgress {
  exerciseId: string;
  date: string;
  completed: boolean;
  weight?: string;
  reps?: number;
}
```

---

## 🔧 Integração com Backend

Quando tiver backend, adapte o hook:

```tsx
const useExercises = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const response = await api.get('/api/exercises');
        setExercises(response.data);
      } catch (err) {
        console.error('Erro:', err);
      }
    };

    fetchExercises();
  }, []);

  return { exercises };
};
```

---

## 🎯 Funcionalidades Futuras

- [ ] Filtro por categoria
- [ ] Busca por nome
- [ ] Favoritação de exercícios
- [ ] Histórico de séries
- [ ] Progressão de peso
- [ ] Compartilhamento de treinos
- [ ] Integração com wearables

---

## 📚 Recursos

- [React Hooks](https://react.dev/reference/react)
- [React Native Components](https://reactnative.dev/)

---

**Última atualização**: 2026-07-11

# 📁 /src - Código Fonte

Código-fonte principal do aplicativo FitLife Pro.

## 📋 Estrutura

```
src/
├── app/          # Telas e rotas principais
├── components/   # Componentes reutilizáveis
└── exercises/    # Módulo de exercícios
```

## 📁 Diretórios

### `/app` - Rotas e Telas Principais

Contém as telas principais da aplicação:

- **`_layout.tsx`** - Layout raiz que envolve toda a app
- **`index.tsx`** - Tela inicial/login
- **`signup.tsx`** - Tela de cadastro
- **`(tabs)/`** - Navegação com abas (autenticada)

Leia [app/README.md](./app/README.md) para detalhes.

### `/components` - Componentes Reutilizáveis

Componentes compartilhados em toda a aplicação:

- **`button.tsx`** - Botão personalizado
- **`input.tsx`** - Campo de entrada
- **`detail-screen.tsx`** - Template de tela de detalhes

Leia [components/README.md](./components/README.md) para detalhes.

### `/exercises` - Módulo de Exercícios

Funcionalidades relacionadas a exercícios:

- Visualização de exercícios
- Detalhes do exercício
- Biblioteca de exercícios
- Treino do dia

Leia [exercises/README.md](./exercises/README.md) para detalhes.

## 🏗️ Padrão de Arquivo

### Componentes

```tsx
// components/MyComponent.tsx

import React from 'react';
import { View, Text } from 'react-native';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  onPress 
}) => {
  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
};
```

### Hooks

```tsx
// exercises/hooks/useMyHook.ts

import { useState } from 'react';

export const useMyHook = () => {
  const [state, setState] = useState(null);

  return { state, setState };
};
```

### Tipos

```tsx
// types/index.ts

export interface Exercise {
  id: string;
  name: string;
  description: string;
}
```

## 🔄 Fluxo de Dados

```
Tela (app/) 
  ↓
Hook (exercises/hooks/)
  ↓
API Call (axios)
  ↓
Backend
```

## 📝 Importações Relativas

Use path aliases (se configurado):

```tsx
// ❌ Evite
import Button from '../../../components/button';

// ✅ Prefira
import { Button } from '@/components/button';
```

Configure em `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 🎯 Boas Práticas

1. **Componentes Pequenos**: Crie componentes focados em uma tarefa
2. **Props Tipadas**: Sempre use TypeScript interfaces
3. **Hooks Reutilizáveis**: Extraia lógica em hooks
4. **Separação de Conceitos**: UI separada da lógica

## 🚀 Adicionar Novo Componente

1. Crie arquivo em `components/my-new-component.tsx`
2. Exporte como named export
3. Adicione types/interfaces
4. Documente com comentários

## 🧪 Testando Localmente

```bash
npm start
# Escaneie QR code
```

Alterações aparecem ao salvar!

## 📚 Estrutura de Exemplo

```tsx
// Exemplo completo de componente

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@/components/button';

interface ExerciseCardProps {
  exerciseName: string;
  sets: number;
  reps: number;
  onComplete?: () => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exerciseName,
  sets,
  reps,
  onComplete,
}) => {
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    onComplete?.();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{exerciseName}</Text>
      <Text style={styles.info}>{sets} séries x {reps} repetições</Text>
      <Button 
        title="Concluído" 
        onPress={handleComplete}
        disabled={completed}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginVertical: 8,
  },
});
```

## 🔗 Próximas Pastas

- [app/README.md](./app/README.md) - Telas principais
- [components/README.md](./components/README.md) - Componentes
- [exercises/README.md](./exercises/README.md) - Exercícios

---

**Última atualização**: 2026-07-11

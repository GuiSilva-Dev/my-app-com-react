# 🎨 /src/components - Componentes Reutilizáveis

Biblioteca de componentes compartilhados em toda a aplicação.

## 📋 Visão Geral

Componentes de UI genéricos e reutilizáveis que podem ser usados em múltiplas telas.

## 📁 Estrutura

```
components/
├── button.tsx           # Botão personalizado
├── input.tsx            # Campo de entrada
├── detail-screen.tsx    # Template de tela de detalhes
└── README.md           # Esta documentação
```

## 📄 Componentes

### `button.tsx` - Botão Personalizado

Componente botão reutilizável com estilos padrão.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `title` | `string` | Texto do botão |
| `onPress` | `() => void` | Callback ao pressionar |
| `disabled` | `boolean` | Desabilita botão |
| `variant` | `'primary' \| 'secondary'` | Estilo do botão |
| `size` | `'small' \| 'medium' \| 'large'` | Tamanho |

**Uso:**

```tsx
import { Button } from '@/components/button';

export default function MyScreen() {
  return (
    <Button
      title="Clique aqui"
      onPress={() => console.log('Pressionado!')}
      variant="primary"
      size="medium"
    />
  );
}
```

**Exemplo de Implementação:**

```tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
  size = 'medium',
}) => {
  const styles = getStyles(variant, size);

  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

function getStyles(variant: string, size: string) {
  return StyleSheet.create({
    button: {
      backgroundColor: variant === 'primary' ? '#007AFF' : '#E5E5EA',
      padding: size === 'small' ? 8 : size === 'large' ? 16 : 12,
      borderRadius: 8,
      alignItems: 'center',
    },
    text: {
      color: variant === 'primary' ? '#fff' : '#000',
      fontWeight: 'bold',
    },
    disabled: {
      opacity: 0.5,
    },
  });
}
```

---

### `input.tsx` - Campo de Entrada

Componente input reutilizável com validação.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `placeholder` | `string` | Texto de placeholder |
| `value` | `string` | Valor do input |
| `onChangeText` | `(text: string) => void` | Callback ao mudar texto |
| `secureTextEntry` | `boolean` | Ocultar texto (para senhas) |
| `keyboardType` | `'default' \| 'email-address' \| 'numeric'` | Tipo de teclado |
| `error` | `string` | Mensagem de erro |

**Uso:**

```tsx
import { Input } from '@/components/input';
import { useState } from 'react';

export default function MyScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (!text.includes('@')) {
      setError('Email inválido');
    } else {
      setError('');
    }
  };

  return (
    <Input
      placeholder="Digite seu email"
      value={email}
      onChangeText={handleEmailChange}
      keyboardType="email-address"
      error={error}
    />
  );
}
```

**Exemplo de Implementação:**

```tsx
import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';

interface InputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  error,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ff0000',
  },
  error: {
    color: '#ff0000',
    marginTop: 4,
    fontSize: 12,
  },
});
```

---

### `detail-screen.tsx` - Tela de Detalhes

Template genérico para tela de detalhes de um item.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `title` | `string` | Título da tela |
| `data` | `object` | Dados a exibir |
| `onEdit` | `() => void` | Callback para editar |
| `onDelete` | `() => void` | Callback para deletar |

**Uso:**

```tsx
import { DetailScreen } from '@/components/detail-screen';

export default function ExerciseDetail() {
  const exercise = {
    id: '1',
    name: 'Supino',
    sets: 4,
    reps: 8,
    weight: '80kg',
  };

  return (
    <DetailScreen
      title="Detalhes do Exercício"
      data={exercise}
      onEdit={() => console.log('Editar')}
      onDelete={() => console.log('Deletar')}
    />
  );
}
```

**Exemplo de Implementação:**

```tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from './button';

interface DetailScreenProps {
  title: string;
  data: Record<string, any>;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({
  title,
  data,
  onEdit,
  onDelete,
}) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.content}>
        {Object.entries(data).map(([key, value]) => (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>{key}:</Text>
            <Text style={styles.value}>{String(value)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttons}>
        {onEdit && (
          <Button title="Editar" onPress={onEdit} variant="primary" />
        )}
        {onDelete && (
          <Button title="Deletar" onPress={onDelete} variant="secondary" />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  content: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#000',
    marginTop: 4,
  },
  buttons: {
    gap: 8,
  },
});
```

---

## 🏗️ Padrão para Novo Componente

Para adicionar um novo componente:

1. **Crie o arquivo** com o nome em camelCase
2. **Defina as props** com interface TypeScript
3. **Implemente o componente** com boas práticas
4. **Exporte como named export**

Exemplo:

```tsx
// components/card.tsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CardProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
```

---

## 🎨 Estilos Globais

Para compartilhar cores e estilos:

```tsx
// components/theme.ts

export const Colors = {
  primary: '#007AFF',
  secondary: '#5AC8FA',
  danger: '#FF3B30',
  success: '#34C759',
  background: '#f9f9f9',
  text: '#000',
  textSecondary: '#666',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};
```

---

## 🚀 Convenções

- **Nomes**: PascalCase para componentes (`MyComponent`)
- **Props**: Sempre tipadas com TypeScript
- **Exports**: Named exports preferidos
- **Estilos**: StyleSheet do React Native
- **Comentários**: Documente props e comportamento

---

## 📚 Recursos

- [React Native Components](https://reactnative.dev/docs/components-and-apis)
- [TypeScript Interfaces](https://www.typescriptlang.org/docs/handbook/2/objects.html)

---

**Última atualização**: 2026-07-11

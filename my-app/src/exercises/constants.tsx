import {
  Dumbbell,
  Shield,
  Footprints,
  Mountain,
  Zap,
  Flame,
  Heart,
  Activity,
  LucideIcon
} from "lucide-react-native";

// Tipagem básica para a URL da API
export const API: string = process.env.EXPO_PUBLIC_API_URL || "http://192.168.0.93:5000/api";

// Mapeamento explícito informando que as chaves são strings e os valores são Ícones do Lucide
export const ICONS: Record<string, LucideIcon> = {
  Dumbbell,
  Shield,
  Footprints,
  Mountain,
  Zap,
  Flame,
  Heart,
  Activity
};

// Criamos um tipo específico para as dificuldades.
// Isso ajuda o TypeScript a avisar se você digitar "facil" em vez de "iniciante" em algum lugar.
export type Difficulty = "iniciante" | "intermediario" | "avancado";

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};

export const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  iniciante: "#34d399",
  intermediario: "#fbbf24",
  avancado: "#fb7185",
};

export const FALLBACK_IMG: string = "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400";
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { API } from "@/exercises/constants";

// --- Interfaces (Tipagens) ---

export interface Category {
  slug: string;
  icon: string;
  color: string;
  name: string;
  count: number;
}

export interface Exercise {
  id: string | number;
  image: string;
  name: string;
  category: string;
  difficulty: import("@/exercises/constants").Difficulty;
  muscles: string[];
  duration_min: number;
  calories: number;
  sets: number;
  reps: number;
}

// Tipagem básica para o treino. Adicione outros campos conforme a necessidade do seu backend.
export interface Workout {
  id?: string | number;
  date?: string;
  completedExercises?: (string | number)[];
  [key: string]: any; // Permite que o objeto receba outros dados que vierem da API
}

export interface FilterOptions {
  search: string;
  category: string;
  difficulty: string;
}

// --- Hooks ---

export function useExerciciosData() {
  // Passando o tipo de dado que os estados vão guardar
  const [categories, setCategories] = useState<Category[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [workout, setWorkout] = useState<Workout | null>(null);

  const refreshWorkout = useCallback(async () => {
    // Tipando o retorno do axios
    const wk = await axios.get<Workout>(`${API}/workout/today`);
    setWorkout(wk.data);
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const [cats, exs, wk] = await Promise.all([
          axios.get<Category[]>(`${API}/categories`),
          axios.get<Exercise[]>(`${API}/exercises`),
          axios.get<Workout>(`${API}/workout/today`),
        ]);

        if (!mounted) return;

        setCategories(cats.data);
        setExercises(exs.data);
        setWorkout(wk.data);
      } catch (err) {
        console.error("Erro ao buscar dados iniciais:", err);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Tipando o exId como string ou número, dependendo do que seu banco de dados usa
  const completeExercise = useCallback(async (exId: string | number, details?: { weight?: number; reps?: number }) => {
    await axios.post(`${API}/workout/complete/${exId}`, details || {});
    await refreshWorkout();
  }, [refreshWorkout]);

  return { categories, exercises, workout, completeExercise };
}

export interface HistoryEntry {
  date: string;
  exercise_id: string | number;
  exercise_name: string;
  category: string;
  weight: number;
  reps: number;
  sets: number;
}

export function useWorkoutHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const refresh = useCallback(async () => {
    const res = await axios.get<HistoryEntry[]>(`${API}/history`);
    setHistory(res.data);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { history, refresh };
}

export function useFilteredExercises(
  exercises: Exercise[],
  { search, category, difficulty }: FilterOptions
) {
  return useMemo(() => {
    return exercises.filter((ex) => {
      if (category !== "all" && ex.category !== category) return false;
      if (difficulty !== "all" && ex.difficulty !== difficulty) return false;
      if (search && !ex.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [exercises, search, category, difficulty]);
}

export function useExternalSearch() {
  const [results, setResults] = useState<Exercise[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const run = useCallback(async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await axios.get<{
        results: Exercise[];
        [key: string]: any;
      }>(`${API}/exercises/external?search=${encodeURIComponent(query)}`);

      setResults(res.data.results);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => setResults(null), []);
  return { results, loading, run, reset };
}
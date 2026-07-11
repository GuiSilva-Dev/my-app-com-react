import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { 
  Target, 
  Clock, 
  Flame as FlameIcon, 
  Dumbbell, 
  CheckCircle2, 
  Circle, 
  ChevronRight 
} from "lucide-react-native";

// --- Interfaces de Tipagem ---

export interface WorkoutEntry {
  exercise_id: string | number;
  exercise_name: string;
  completed: boolean;
  sets: number;
  reps: string | number;
}

export interface WorkoutData {
  title: string;
  focus: string;
  total_count: number;
  completed_count: number;
  total_minutes: number;
  total_calories: number;
  exercises: WorkoutEntry[];
}

interface WorkoutHeroProps {
  workout: WorkoutData;
}

interface WorkoutRowProps {
  entry: WorkoutEntry;
  index: number;
  onSelect: (id: string | number) => void;
  onComplete: (id: string | number) => void;
}

interface TodayWorkoutViewProps {
  workout: WorkoutData | null;
  onSelect: (id: string | number) => void;
  onComplete: (id: string | number) => void;
}

// --- Componentes ---

function WorkoutHero({ workout }: WorkoutHeroProps) {
  const progress = workout.total_count === 0 ? 0 : (workout.completed_count / workout.total_count) * 100;

  return (
    <View className="rounded-2xl p-4 bg-[#1E56FF] border border-[#1E56FF]/40 relative overflow-hidden">
      {/* Círculo decorativo de fundo */}
      <View className="absolute -top-8 -right-8 w-40 h-40 bg-white/10 rounded-full" />
      
      <View>
        <View className="flex-row items-center gap-2 mb-1">
          <Target size={14} color="rgba(255,255,255,0.8)" />
          <Text className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
            Treino de Hoje
          </Text>
        </View>

        <Text className="text-white font-extrabold text-lg leading-tight">{workout.title}</Text>
        <Text className="text-white/70 text-xs mt-0.5">Foco: {workout.focus}</Text>

        <View className="flex-row items-center gap-4 mt-3">
          <View className="flex-row items-center gap-1">
            <Clock size={12} color="white" />
            <Text className="text-white text-xs">{workout.total_minutes} min</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <FlameIcon size={12} color="white" />
            <Text className="text-white text-xs">{workout.total_calories} kcal</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Dumbbell size={12} color="white" />
            <Text className="text-white text-xs">{workout.total_count} exs</Text>
          </View>
        </View>

        <View className="mt-3">
          <View className="flex-row justify-between mb-1">
            <Text className="text-[10px] text-white/80 font-semibold">Progresso</Text>
            <Text className="text-[10px] text-white/80 font-semibold">
              {workout.completed_count}/{workout.total_count}
            </Text>
          </View>
          
          {/* Barra de Progresso */}
          <View className="h-1.5 rounded-full bg-white/20 overflow-hidden">
            <View 
              className="h-full bg-white rounded-full" 
              style={{ width: `${progress}%` }} 
            />
          </View>
        </View>
      </View>
    </View>
  );
}

function WorkoutRow({ entry, index, onSelect, onComplete }: WorkoutRowProps) {
  return (
    <View 
      className="flex-row items-center gap-3 rounded-xl bg-zinc-900 border border-zinc-800 p-3 mb-2"
    >
      <TouchableOpacity
        testID={`toggle-complete-${entry.exercise_id}`}
        onPress={() => onComplete(entry.exercise_id)}
        className="flex-shrink-0"
      >
        {entry.completed ? (
          <CheckCircle2 size={26} color="#1E56FF" fill="rgba(30,86,255,0.2)" />
        ) : (
          <Circle size={26} color="#3f3f46" />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => onSelect(entry.exercise_id)} 
        className="flex-1"
      >
        <Text 
          className={`font-semibold text-sm ${
            entry.completed ? "text-zinc-500 line-through" : "text-white"
          }`}
        >
          {index + 1}. {entry.exercise_name}
        </Text>
        <Text className="text-zinc-500 text-xs mt-0.5">
          {entry.sets} séries × {entry.reps}
        </Text>
      </TouchableOpacity>

      <ChevronRight size={16} color="#3f3f46" />
    </View>
  );
}

export default function TodayWorkoutView({ workout, onSelect, onComplete }: TodayWorkoutViewProps) {
  if (!workout) return null;

  return (
    <View className="flex-col gap-3">
      <WorkoutHero workout={workout} />
      
      <View className="mt-2">
        {workout.exercises.map((entry, i) => (
          <WorkoutRow
            key={entry.exercise_id.toString()}
            entry={entry}
            index={i}
            onSelect={onSelect}
            onComplete={onComplete}
          />
        ))}
      </View>
    </View>
  );
}
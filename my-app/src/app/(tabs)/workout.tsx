import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Dumbbell, Clock, Flame, CheckCircle2, Circle } from 'lucide-react-native';
import { useExerciciosData } from '@/exercises/hooks/useExercises';
import { StatBox } from '@/exercises/components/exercises';
import ExerciseDetail from '@/exercises/exercisesDetails';

export default function WorkoutScreen() {
  const { workout, exercises, completeExercise } = useExerciciosData();
  const [selectedExId, setSelectedExId] = useState<string | number | null>(null);
  const selectedExercise = exercises.find(ex => ex.id === selectedExId) || null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Treino de Hoje</Text>
          <Text style={styles.subtitle}>{workout?.title || 'Nenhum treino programado'}</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Stats */}
          <View style={styles.statsRow}>
            <StatBox label="Exercícios" value={workout?.total_count || 0} />
            <StatBox label="Kcal" value={workout?.total_calories || 0} />
            <StatBox label="Minutos" value={workout?.total_minutes || 0} />
          </View>

          {/* Progress */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Progresso</Text>
              <Text style={styles.progressCount}>
                {workout?.completed_count || 0}/{workout?.total_count || 0}
              </Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[
                styles.progressBarFill,
                { width: `${workout?.total_count ? ((workout.completed_count || 0) / workout.total_count * 100) : 0}%` }
              ]} />
            </View>
          </View>

          {/* Exercise List */}
          <Text style={styles.sectionTitle}>Exercícios</Text>
          {workout?.exercises?.map((entry: any, i: number) => (
            <TouchableOpacity
              key={entry.exercise_id}
              style={styles.exerciseRow}
              onPress={() => setSelectedExId(entry.exercise_id)}
            >
              {entry.completed ? (
                <CheckCircle2 size={24} color="#1E56FF" />
              ) : (
                <Circle size={24} color="#3f3f46" />
              )}
              <View style={styles.exerciseInfo}>
                <Text style={[styles.exerciseName, entry.completed && styles.exerciseCompleted]}>
                  {i + 1}. {entry.exercise_name}
                </Text>
                <Text style={styles.exerciseSets}>{entry.sets} séries × {entry.reps}</Text>
              </View>
            </TouchableOpacity>
          ))}

          {!workout?.exercises?.length && (
            <Text style={styles.emptyText}>Nenhum treino programado para hoje.</Text>
          )}
        </ScrollView>
      </View>

      <ExerciseDetail
        exercise={selectedExercise}
        onClose={() => setSelectedExId(null)}
        onComplete={async (id, details) => {
          await completeExercise(id, details);
          setSelectedExId(null);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000' },
  container: { flex: 1, backgroundColor: '#000000' },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#9ca3af', fontSize: 14, marginTop: 4 },
  scrollContent: { paddingBottom: 30 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 20 },
  progressCard: {
    marginHorizontal: 20, marginTop: 20, backgroundColor: '#1E56FF',
    borderRadius: 16, padding: 16,
  },
  progressHeader: {
    flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8,
  },
  progressTitle: { color: '#fff', fontSize: 14, fontWeight: '600' },
  progressCount: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '600' },
  progressBarBg: {
    height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden',
  },
  progressBarFill: { height: '100%', borderRadius: 3, backgroundColor: '#fff' },
  sectionTitle: {
    color: '#fff', fontSize: 18, fontWeight: 'bold',
    marginLeft: 20, marginTop: 30, marginBottom: 15,
  },
  exerciseRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 20, marginBottom: 12, backgroundColor: '#18181b',
    borderRadius: 12, borderWidth: 1, borderColor: '#27272a', padding: 14,
  },
  exerciseInfo: { flex: 1 },
  exerciseName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  exerciseCompleted: { color: '#71717a', textDecorationLine: 'line-through' },
  exerciseSets: { color: '#71717a', fontSize: 12, marginTop: 2 },
  emptyText: { color: '#9ca3af', textAlign: 'center', marginTop: 40 },
});

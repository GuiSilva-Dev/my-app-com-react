import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar as CalendarIcon, Clock } from 'lucide-react-native';
import { useExerciciosData } from '@/exercises/hooks/useExercises';
import { ExerciseCard } from '@/exercises/components/exercises';
import ExerciseDetail from '@/exercises/exercisesDetails';
import DetailScreen from '@/components/detail-screen';

const WEEK_DAYS = [
  { day: 'Seg', label: 'Treino A', subtitle: 'Peito e Tríceps', active: true, categories: ['peito', 'triceps'] },
  { day: 'Ter', label: 'Treino B', subtitle: 'Costas e Bíceps', active: false, categories: ['costas', 'biceps'] },
  { day: 'Qua', label: 'Descanso', subtitle: 'Recuperação', active: false, categories: [] as string[] },
  { day: 'Qui', label: 'Treino C', subtitle: 'Pernas', active: false, categories: ['pernas'] },
  { day: 'Sex', label: 'Treino D', subtitle: 'Ombros e Abdômen', active: false, categories: ['ombros', 'abdomen'] },
  { day: 'Sáb', label: 'Cardio', subtitle: 'HIIT 30min', active: false, categories: ['cardio'] },
  { day: 'Dom', label: 'Descanso', subtitle: 'Recuperação', active: false, categories: [] as string[] },
];

export default function ScheduleScreen() {
  const { exercises, completeExercise } = useExerciciosData();
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [selectedExId, setSelectedExId] = useState<string | number | null>(null);

  const selectedDay = selectedDayIndex !== null ? WEEK_DAYS[selectedDayIndex] : null;
  const dayExercises = selectedDay ? exercises.filter(ex => selectedDay.categories.includes(ex.category)) : [];
  const selectedExercise = exercises.find(ex => ex.id === selectedExId) || null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Agenda</Text>
          <Text style={styles.subtitle}>Seu plano semanal de treinos</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {WEEK_DAYS.map((item, i) => (
            <TouchableOpacity key={i} style={[styles.dayCard, item.active && styles.dayCardActive]} onPress={() => setSelectedDayIndex(i)}>
              <View style={[styles.dayBadge, item.active && styles.dayBadgeActive]}>
                <Text style={[styles.dayText, item.active && styles.dayTextActive]}>{item.day}</Text>
              </View>
              <View style={styles.dayInfo}>
                <Text style={[styles.dayLabel, item.active && styles.dayLabelActive]}>{item.label}</Text>
                <Text style={styles.daySubtitle}>{item.subtitle}</Text>
              </View>
              {item.active && (
                <View style={styles.todayBadge}>
                  <Text style={styles.todayText}>Hoje</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <DetailScreen
        visible={!!selectedDay}
        onClose={() => setSelectedDayIndex(null)}
        title={selectedDay?.label || ''}
        subtitle={selectedDay?.subtitle}
        accentColor="#1E56FF"
        icon={<CalendarIcon size={22} color="#1E56FF" />}
      >
        {selectedDay?.categories.length === 0 ? (
          <Text style={styles.emptyText}>Dia de descanso. Aproveite para recuperar!</Text>
        ) : dayExercises.length > 0 ? (
          dayExercises.map(ex => (
            <ExerciseCard key={ex.id} ex={ex} onClick={() => setSelectedExId(ex.id)} />
          ))
        ) : (
          <Text style={styles.emptyText}>Nenhum exercício encontrado para este treino.</Text>
        )}
      </DetailScreen>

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
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 30 },
  dayCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#18181b', borderRadius: 14, borderWidth: 1,
    borderColor: '#27272a', padding: 16, marginBottom: 10,
  },
  dayCardActive: {
    backgroundColor: 'rgba(30, 86, 255, 0.1)', borderColor: '#1E56FF',
  },
  dayBadge: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#27272a',
    alignItems: 'center', justifyContent: 'center',
  },
  dayBadgeActive: { backgroundColor: '#1E56FF' },
  dayText: { color: '#9ca3af', fontSize: 13, fontWeight: 'bold' },
  dayTextActive: { color: '#fff' },
  dayInfo: { flex: 1 },
  dayLabel: { color: '#fff', fontSize: 15, fontWeight: '600' },
  dayLabelActive: { color: '#4D7FFF' },
  daySubtitle: { color: '#71717a', fontSize: 12, marginTop: 2 },
  todayBadge: {
    backgroundColor: '#1E56FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8,
  },
  todayText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  emptyText: { color: '#9ca3af', textAlign: 'center', marginTop: 40 },
});

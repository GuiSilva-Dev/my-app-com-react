import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { Tab, Chip, CategoryCard, ExerciseCard, StatBox } from '@/exercises/components/exercises';
import { useExerciciosData, useFilteredExercises, useWorkoutHistory } from '@/exercises/hooks/useExercises';
import ExerciseDetail from '@/exercises/exercisesDetails';
import DetailScreen from '@/components/detail-screen';
import { ICONS } from '@/exercises/constants';
import { Search, Bell, Trophy, Flame, Dumbbell, X, ChevronRight } from 'lucide-react-native';

const NOTIFICATIONS = [
  { id: '1', icon: Trophy, color: '#fbbf24', title: 'Nova conquista!', message: 'Você desbloqueou "Primeira Semana".', time: 'Há 2 horas' },
  { id: '2', icon: Flame, color: '#f43f5e', title: 'Sequência em risco', message: 'Treine hoje para manter sua sequência de dias ativos.', time: 'Há 5 horas' },
  { id: '3', icon: Dumbbell, color: '#1E56FF', title: 'Treino de hoje pronto', message: 'Seu treino de Peito e Tríceps está te esperando.', time: 'Ontem' },
];

export default function HomeScreen() {
  const { categories, exercises, workout, completeExercise } = useExerciciosData();
  const { history, refresh: refreshHistory } = useWorkoutHistory();
  const [activeTab, setActiveTab] = useState('Treinos');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExId, setSelectedExId] = useState<string | number | null>(null);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [selectedHistoryCategorySlug, setSelectedHistoryCategorySlug] = useState<string | null>(null);

  const selectedExercise = exercises.find(ex => ex.id === selectedExId) || null;
  const selectedCategoryObj = categories.find(cat => cat.slug === selectedCategorySlug) || null;
  const CategoryIcon = selectedCategoryObj ? (ICONS[selectedCategoryObj.icon] || ICONS.Activity) : null;
  const categoryExercises = exercises.filter(ex => ex.category === selectedCategorySlug);
  const unreadCount = NOTIFICATIONS.filter(n => !readIds.has(n.id)).length;
  const selectedHistoryCategory = categories.find(cat => cat.slug === selectedHistoryCategorySlug) || null;
  const selectedHistoryEntries = history
    .filter(h => h.category === selectedHistoryCategorySlug) 
    .sort((a, b) => b.date.localeCompare(a.date));

  const filteredExercises = useFilteredExercises(exercises, {
    search: searchQuery,
    category: selectedCategory,
    difficulty: selectedDifficulty,
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, Atleta!</Text>
            <Text style={styles.subtitle}>Pronto para suar hoje?</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton} onPress={() => setActiveTab('Explorar')}>
              <Search size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={() => setNotificationsOpen(true)}>
              <Bell size={20} color="#fff" />
              {unreadCount > 0 && <View style={styles.notificationBadge} />}
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['Treinos', 'Explorar', 'Estatísticas'].map(tab => (
              <Tab
                key={tab}
                active={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </Tab>
            ))}
          </ScrollView>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {activeTab === 'Treinos' && (
            <>
              <View style={styles.statsRow}>
                <StatBox label="Treinos" value={workout?.completedExercises?.length || 0} />
                <StatBox label="Kcal" value={workout?.caloriesBurned || 0} />
                <StatBox label="Minutos" value={workout?.totalDuration || 0} />
              </View>

              <Text style={styles.sectionTitle}>Categorias</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                <View style={styles.categoriesRow}>
                  {categories.length > 0 ? (
                    categories.map(cat => (
                      <View key={cat.slug} style={{ marginRight: 16 }}>
                        <CategoryCard cat={cat} onClick={() => setSelectedCategorySlug(cat.slug)} />
                      </View>
                    ))
                  ) : (
                    <ActivityIndicator color="#1E56FF" />
                  )}
                </View>
              </ScrollView>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitleInline}>Recomendado para você</Text>
                <TouchableOpacity onPress={() => setActiveTab('Explorar')}>
                  <Text style={styles.seeAll}>Ver todos</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.exercisesList}>
                {exercises.length > 0 ? (
                  exercises.slice(0, 3).map(ex => (
                    <ExerciseCard key={ex.id} ex={ex} onClick={() => setSelectedExId(ex.id)} />
                  ))
                ) : (
                  <ActivityIndicator color="#1E56FF" />
                )}
              </View>
            </>
          )}

          {activeTab === 'Explorar' && (
            <>
              <View style={styles.searchBar}>
                <Search size={18} color="#71717a" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar exercício pelo nome..."
                  placeholderTextColor="#71717a"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  returnKeyType="search"
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <X size={18} color="#71717a" />
                  </TouchableOpacity>
                )}
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
                <Chip active={selectedCategory === 'all'} onClick={() => setSelectedCategory('all')}>Todas</Chip>
                {categories.map(cat => (
                  <Chip key={cat.slug} active={selectedCategory === cat.slug} onClick={() => setSelectedCategory(cat.slug)} color={cat.color}>
                    {cat.name}
                  </Chip>
                ))}
              </ScrollView>
              <View style={styles.exercisesList}>
                {filteredExercises.length > 0 ? (
                  filteredExercises.map(ex => (
                    <ExerciseCard key={ex.id} ex={ex} onClick={() => setSelectedExId(ex.id)} />
                  ))
                ) : (
                  <Text style={styles.emptyText}>Nenhum exercício encontrado.</Text>
                )}
              </View>
            </>
          )}

          {activeTab === 'Estatísticas' && (
            <View style={{ paddingTop: 10 }}>
              <Text style={styles.sectionTitle}>Suas Estatísticas</Text>
              <View style={styles.statsRow}>
                <StatBox label="Treinos" value={workout?.completedExercises?.length || 0} />
                <StatBox label="Kcal" value={workout?.caloriesBurned || 0} />
                <StatBox label="Minutos" value={workout?.totalDuration || 0} />
              </View>

              <Text style={styles.sectionTitle}>Por Grupo Muscular</Text>
              <View style={styles.muscleStatsList}>
                {categories.map(cat => {
                  const catExercises = exercises.filter(ex => ex.category === cat.slug);
                  const completedInCat = catExercises.filter(ex => workout?.completedExercises?.includes(ex.id)).length;
                  const CatIcon = ICONS[cat.icon] || ICONS.Activity;
                  const progress = catExercises.length > 0 ? (completedInCat / catExercises.length) * 100 : 0;

                  return (
                    <View key={cat.slug} style={styles.muscleStatRow}>
                      <View style={[styles.muscleStatIcon, { backgroundColor: `${cat.color}20`, borderColor: `${cat.color}55` }]}>
                        <CatIcon size={16} color={cat.color} />
                      </View>
                      <View style={styles.muscleStatInfo}>
                        <View style={styles.muscleStatHeader}>
                          <Text style={styles.muscleStatName}>{cat.name}</Text>
                          <Text style={styles.muscleStatCount}>{completedInCat}/{catExercises.length}</Text>
                        </View>
                        <View style={styles.muscleStatBarBg}>
                          <View style={[styles.muscleStatBarFill, { width: `${progress}%`, backgroundColor: cat.color }]} />
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>

              <Text style={styles.sectionTitle}>Evolução por Músculo</Text>
              <View style={styles.muscleStatsList}>
                {categories
                  .map(cat => ({
                    cat,
                    entries: history
                      .filter(h => h.category === cat.slug)
                      .sort((a, b) => a.date.localeCompare(b.date)),
                  }))
                  .filter(({ entries }) => entries.length > 0)
                  .map(({ cat, entries }) => {
                    const CatIcon = ICONS[cat.icon] || ICONS.Activity;
                    const maxWeight = Math.max(...entries.map(e => e.weight), 1);
                    const first = entries[0];
                    const last = entries[entries.length - 1];
                    const delta = last.weight - first.weight;

                    return (
                      <TouchableOpacity
                        key={cat.slug}
                        style={styles.evolutionCard}
                        onPress={() => setSelectedHistoryCategorySlug(cat.slug)}
                      >
                        <View style={styles.evolutionHeader}>
                          <View style={[styles.muscleStatIcon, { backgroundColor: `${cat.color}20`, borderColor: `${cat.color}55` }]}>
                            <CatIcon size={16} color={cat.color} />
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.muscleStatName}>{cat.name}</Text>
                            <Text style={styles.evolutionSubtitle}>
                              Último: {last.weight}kg × {last.reps} reps
                              {entries.length > 1 && delta !== 0 ? `  (${delta > 0 ? '+' : ''}${delta}kg desde o início)` : ''}
                            </Text>
                          </View>
                          <ChevronRight size={18} color="#4b5563" />
                        </View>
                        <View style={styles.sparklineRow}>
                          {entries.slice(-8).map((e, i) => (
                            <View key={i} style={styles.sparklineBarWrap}>
                              <View style={[
                                styles.sparklineBar,
                                { height: Math.max(6, (e.weight / maxWeight) * 48), backgroundColor: cat.color },
                              ]} />
                            </View>
                          ))}
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                {history.length === 0 && (
                  <Text style={styles.emptyText}>Registre o peso ao concluir exercícios para ver sua evolução aqui.</Text>
                )}
              </View>

              {!workout?.completedExercises?.length && (
                <Text style={styles.emptyText}>Continue treinando para ver mais estatísticas!</Text>
              )}
            </View>
          )}

        </ScrollView>
      </View>

      <ExerciseDetail
        exercise={selectedExercise}
        onClose={() => setSelectedExId(null)}
        onComplete={async (id, details) => {
          await completeExercise(id, details);
          await refreshHistory();
          setSelectedExId(null);
        }}
      />

      <DetailScreen
        visible={!!selectedCategoryObj}
        onClose={() => setSelectedCategorySlug(null)}
        title={selectedCategoryObj?.name || ''}
        subtitle={selectedCategoryObj ? `${selectedCategoryObj.count} exercícios` : undefined}
        accentColor={selectedCategoryObj?.color}
        icon={CategoryIcon && selectedCategoryObj ? <CategoryIcon size={22} color={selectedCategoryObj.color} /> : undefined}
      >
        {categoryExercises.length > 0 ? (
          categoryExercises.map(ex => (
            <ExerciseCard key={ex.id} ex={ex} onClick={() => setSelectedExId(ex.id)} />
          ))
        ) : (
          <Text style={styles.emptyText}>Nenhum exercício nesta categoria.</Text>
        )}
      </DetailScreen>

      <DetailScreen
        visible={!!selectedHistoryCategorySlug}
        onClose={() => setSelectedHistoryCategorySlug(null)}
        title={selectedHistoryCategory?.name || ''}
        subtitle={`${selectedHistoryEntries.length} registro${selectedHistoryEntries.length !== 1 ? 's' : ''}`}
        accentColor={selectedHistoryCategory?.color}
        icon={selectedHistoryCategory ? (() => {
          const CatIcon = ICONS[selectedHistoryCategory.icon] || ICONS.Activity;
          return <CatIcon size={22} color={selectedHistoryCategory.color} />;
        })() : undefined}
      >
        {selectedHistoryEntries.map((entry, i) => (
          <View key={i} style={styles.historyEntryRow}>
            <View style={styles.historyEntryLeft}>
              <Text style={styles.historyEntryExercise}>{entry.exercise_name}</Text>
              <Text style={styles.historyEntryDate}>{entry.date}</Text>
            </View>
            <Text style={styles.historyEntryStats}>{entry.weight}kg × {entry.reps}</Text>
          </View>
        ))}
      </DetailScreen>

      <DetailScreen
        visible={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        title="Notificações"
        subtitle={unreadCount > 0 ? `${unreadCount} não lida${unreadCount > 1 ? 's' : ''}` : 'Tudo em dia'}
        icon={<Bell size={22} color="#1E56FF" />}
      >
        {NOTIFICATIONS.map(n => {
          const isRead = readIds.has(n.id);
          return (
            <TouchableOpacity
              key={n.id}
              style={styles.notificationCard}
              onPress={() => setReadIds(prev => new Set(prev).add(n.id))}
            >
              <View style={[styles.notificationIcon, { backgroundColor: `${n.color}20`, borderColor: `${n.color}55` }]}>
                <n.icon size={18} color={n.color} />
              </View>
              <View style={styles.notificationInfo}>
                <View style={styles.notificationHeader}>
                  <Text style={styles.notificationTitle}>{n.title}</Text>
                  {!isRead && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.notificationMessage}>{n.message}</Text>
                <Text style={styles.notificationTime}>{n.time}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </DetailScreen>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000' },
  container: { flex: 1, backgroundColor: '#000000' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10,
  },
  greeting: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#9ca3af', fontSize: 14, marginTop: 4 },
  headerActions: { flexDirection: 'row', gap: 12 },
  iconButton: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#1f2937',
    justifyContent: 'center', alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute', top: 8, right: 8, width: 8, height: 8,
    borderRadius: 4, backgroundColor: '#f43f5e', borderWidth: 1, borderColor: '#000000',
  },
  notificationCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    backgroundColor: '#18181b', borderRadius: 14, borderWidth: 1,
    borderColor: '#27272a', padding: 14, marginBottom: 10,
  },
  notificationIcon: {
    width: 40, height: 40, borderRadius: 12, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  notificationInfo: { flex: 1 },
  notificationHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  notificationTitle: { color: '#fff', fontSize: 14, fontWeight: '600', flexShrink: 1 },
  unreadDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#1E56FF' },
  notificationMessage: { color: '#a1a1aa', fontSize: 12, marginTop: 3, lineHeight: 17 },
  notificationTime: { color: '#71717a', fontSize: 11, marginTop: 6 },
  tabsContainer: { marginTop: 10, borderBottomWidth: 1, borderBottomColor: '#27272a' },
  scrollContent: { paddingBottom: 30 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 20 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, marginTop: 30, marginBottom: 15,
  },
  sectionTitle: {
    color: '#fff', fontSize: 18, fontWeight: 'bold',
    marginLeft: 20, marginTop: 30, marginBottom: 15,
  },
  sectionTitleInline: {
    color: '#fff', fontSize: 18, fontWeight: 'bold',
  },
  seeAll: { color: '#1E56FF', fontSize: 14, fontWeight: '600' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#18181b', borderRadius: 12, borderWidth: 1,
    borderColor: '#27272a', paddingHorizontal: 14, height: 44,
    marginHorizontal: 20, marginTop: 20, marginBottom: 4,
  },
  searchInput: { flex: 1, color: '#fff', fontSize: 14, height: '100%' },
  muscleStatsList: { paddingHorizontal: 20, marginTop: 10 },
  muscleStatRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  muscleStatIcon: {
    width: 36, height: 36, borderRadius: 10, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  muscleStatInfo: { flex: 1 },
  muscleStatHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  muscleStatName: { color: '#fff', fontSize: 13, fontWeight: '600' },
  muscleStatCount: { color: '#71717a', fontSize: 12, fontWeight: '600' },
  muscleStatBarBg: { height: 6, borderRadius: 3, backgroundColor: '#27272a', overflow: 'hidden' },
  muscleStatBarFill: { height: '100%', borderRadius: 3 },
  evolutionCard: {
    backgroundColor: '#18181b', borderRadius: 14, borderWidth: 1,
    borderColor: '#27272a', padding: 14, marginBottom: 12,
  },
  evolutionHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  evolutionSubtitle: { color: '#9ca3af', fontSize: 12, marginTop: 2 },
  sparklineRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 48 },
  sparklineBarWrap: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: 48 },
  sparklineBar: { width: 8, borderRadius: 4 },
  historyEntryRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#27272a',
  },
  historyEntryLeft: { flex: 1 },
  historyEntryExercise: { color: '#fff', fontSize: 14, fontWeight: '600' },
  historyEntryDate: { color: '#71717a', fontSize: 12, marginTop: 2 },
  historyEntryStats: { color: '#4D7FFF', fontSize: 14, fontWeight: '700' },
  horizontalScroll: { paddingLeft: 20 },
  categoriesRow: { flexDirection: 'row', paddingRight: 20 },
  exercisesList: { paddingHorizontal: 20, marginTop: 10 },
  filtersScroll: { paddingHorizontal: 20, marginTop: 20, marginBottom: 10 },
  emptyText: { color: '#9ca3af', textAlign: 'center', marginTop: 40 },
});

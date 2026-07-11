import React, { useCallback, useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
// Componentes que já convertemos para TSX
import PhoneShell from "./powershell";
import { Tab, CategoryCard } from "./components/exercises";
import TodayWorkoutView from "./TodayWorkoutView";
import Library from "./Library";
import ExerciseDetail from "./exercisesDetails";
// Hooks que já convertemos para TS
import { useExerciciosData, useFilteredExercises, useExternalSearch } from "./hooks/useExercises";

// --- Interfaces ---

interface TabItem {
  id: string;
  label: string;
}

interface TabsBarProps {
  active: string;
  onChange: (id: string) => void;
}

interface CategoriesGridProps {
  categories: any[];
  onOpen: (slug: string) => void;
}

// --- Constantes ---

const TABS: TabItem[] = [
  { id: "today", label: "Treino de Hoje" },
  { id: "categories", label: "Categorias" },
  { id: "library", label: "Biblioteca" },
];

// --- Sub-componentes ---

function TabsBar({ active, onChange }: TabsBarProps) {
  return (
    <View style={styles.tabsBar}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.tabsInner}
      >
        {TABS.map((t) => (
          <Tab 
            key={t.id} 
            testId={`tab-${t.id}`} 
            active={active === t.id} 
            onClick={() => onChange(t.id)}
          >
            {t.label}
          </Tab>
        ))}
      </ScrollView>
    </View>
  );
}

function CategoriesGrid({ categories, onOpen }: CategoriesGridProps) {
  return (
    <View style={styles.grid}>
      {categories.map((c) => (
        <View key={c.id || c.slug} style={styles.gridItem}>
          <CategoryCard cat={c} onClick={() => onOpen(c.slug)} />
        </View>
      ))}
    </View>
  );
}

// --- Componente Principal ---

export default function ExerciciosScreen() {
  const { categories, exercises, workout, completeExercise } = useExerciciosData();

  const [activeTab, setActiveTab] = useState("today");
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");
  const [selectedDiff, setSelectedDiff] = useState("all");
  const [selectedExId, setSelectedExId] = useState<string | number | null>(null);

  const filtered = useFilteredExercises(exercises, { search, category: selectedCat, difficulty: selectedDiff });
  const external = useExternalSearch();
  
  // Encontra o exercício selecionado para o modal de detalhes
  const selectedEx = exercises.find((ex) => ex.id === selectedExId) || null;

  const handleComplete = useCallback(async (exId: string | number) => {
    await completeExercise(exId);
    setSelectedExId(null);
  }, [completeExercise]);

  const handleOpenCategory = useCallback((slug: string) => {
    setSelectedCat(slug);
    setActiveTab("library");
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearch("");
    external.reset();
  }, [external]);

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <PhoneShell>
        <TabsBar active={activeTab} onChange={setActiveTab} />
        
        <View style={styles.content}>
          {activeTab === "today" && (
            <TodayWorkoutView 
              workout={workout as any} 
              onSelect={setSelectedExId} 
              onComplete={completeExercise} 
            />
          )}

          {activeTab === "categories" && (
            <CategoriesGrid categories={categories} onOpen={handleOpenCategory} />
          )}

          {activeTab === "library" && (
            <Library
              categories={categories}
              results={filtered}
              search={search}
              selectedCat={selectedCat}
              selectedDiff={selectedDiff}
              onSearch={setSearch}
              onClearSearch={handleClearSearch}
              onSelectCat={setSelectedCat}
              onSelectDiff={setSelectedDiff}
              onSelectExercise={setSelectedExId}
              externalResults={external.results}
              externalLoading={external.loading}
              onSearchExternal={() => external.run(search)}
            />
          )}
        </View>
      </PhoneShell>

      {/* Modal de Detalhes do Exercício */}
      {selectedEx && (
        <ExerciseDetail
          exercise={selectedEx}
          onClose={() => setSelectedExId(null)}
          onComplete={handleComplete}
        />
      )}
    </View>
  );
}

// --- Estilos ---

const styles = StyleSheet.create({
  tabsBar: {
    backgroundColor: "rgba(0,0,0,0.95)",
    borderBottomWidth: 1,
    borderBottomColor: "#18181b",
  },
  tabsInner: {
    paddingHorizontal: 16,
    gap: 4,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  gridItem: {
    width: "48%", // Simula o grid-cols-2
  }
});
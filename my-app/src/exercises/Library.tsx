import React from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  ActivityIndicator 
} from "react-native";
import { Search, Filter, X } from "lucide-react-native";
import { Chip, ExerciseCard } from "./components/exercises";
import { FALLBACK_IMG } from "./constants";

// --- Interfaces ---

export interface Category {
  id?: string | number;
  slug: string;
  name: string;
  color?: string;
}

export interface Exercise {
  id: string | number;
  name: string;
  category: string;
  image: string;
  equipment?: string;
}

interface SearchBarProps {
  search: string;
  onSearch: (text: string) => void;
  onClear: () => void;
}

interface CategoryChipsProps {
  categories: Category[];
  selected: string;
  onSelect: (slug: string) => void;
}

interface ExternalResultsProps {
  results: Exercise[] | null;
}

interface LibraryProps {
  categories: Category[];
  results: any[]; // Substitua pelo seu tipo de exercício local
  search: string;
  selectedCat: string;
  selectedDiff: string;
  onSearch: (text: string) => void;
  onClearSearch: () => void;
  onSelectCat: (slug: string) => void;
  onSelectDiff: (diff: string) => void;
  onSelectExercise: (id: string | number) => void;
  externalResults: Exercise[] | null;
  externalLoading: boolean;
  onSearchExternal: () => void;
}

const DIFFICULTIES = [
  { value: "all", label: "Todos níveis" },
  { value: "iniciante", label: "Iniciante" },
  { value: "intermediario", label: "Intermediário" },
  { value: "avancado", label: "Avançado" },
];

// --- Sub-componentes ---

function SearchBar({ search, onSearch, onClear }: SearchBarProps) {
  return (
    <View className="flex-row gap-2">
      <View className="flex-1 flex-row items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 h-11">
        <Search size={16} color="#52525b" />
        <TextInput
          testID="search-input"
          value={search}
          onChangeText={onSearch}
          placeholder="Buscar exercício..."
          placeholderTextColor="#3f3f46"
          className="flex-1 text-white text-sm"
        />
        {search.length > 0 && (
          <TouchableOpacity testID="clear-search-btn" onPress={onClear}>
            <X size={14} color="#52525b" />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        testID="filter-btn"
        className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 items-center justify-center"
      >
        <Filter size={16} color="#a1a1aa" />
      </TouchableOpacity>
    </View>
  );
}

function CategoryChips({ categories, selected, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      className="flex-row gap-2 -mx-1 px-1"
    >
      <Chip 
        active={selected === "all"} 
        onClick={() => onSelect("all")}
      >
        Todas
      </Chip>
      {categories.map((c) => (
        <Chip 
          key={c.slug} 
          active={selected === c.slug} 
          onClick={() => onSelect(c.slug)}
          color={c.color}
        >
          {c.name}
        </Chip>
      ))}
    </ScrollView>
  );
}

export default function Library({
  categories,
  results,
  search,
  selectedCat,
  selectedDiff,
  onSearch,
  onClearSearch,
  onSelectCat,
  onSelectDiff,
  onSelectExercise,
  externalResults,
  externalLoading,
  onSearchExternal
}: LibraryProps) {
  return (
    <View className="flex-1 bg-black">
      <View className="p-4 gap-4">
        <SearchBar search={search} onSearch={onSearch} onClear={onClearSearch} />
        <CategoryChips categories={categories} selected={selectedCat} onSelect={onSelectCat} />
      </View>
      <ScrollView className="flex-1 px-4">
        {results && results.length > 0 ? (
          <View className="gap-4">
            {results.map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} onClick={() => onSelectExercise(ex.id)} />
            ))}
          </View>
        ) : (
          <View className="py-10 items-center justify-center">
            <Text className="text-zinc-500 text-center">Nenhum exercício encontrado</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
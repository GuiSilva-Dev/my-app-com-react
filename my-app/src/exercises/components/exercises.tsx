import React from "react";
import { TouchableOpacity, View, Text, Image, StyleSheet, StyleProp, ViewStyle, Dimensions } from "react-native";
import { Clock, Flame as FlameIcon, Play, ChevronRight, LucideIcon } from "lucide-react-native";
import { DIFFICULTY_COLOR, DIFFICULTY_LABEL, FALLBACK_IMG, ICONS, Difficulty } from "../constants";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get('window');

// --- Interfaces de Tipagem ---

export interface TabProps {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  testId?: string;
}

export interface ChipProps {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  color?: string;
  testId?: string;
}

export interface Category {
  slug: string;
  icon: string;
  color: string;
  name: string;
  count: number;
}

export interface CategoryCardProps {
  cat: Category;
  onClick?: () => void;
}

export interface Exercise {
  id: string | number;
  image: string;
  name: string;
  difficulty: Difficulty;
  muscles: string[];
  duration_min: number;
  calories: number;
  sets: number;
  reps: number;
}

export interface ExerciseCardProps {
  ex: Exercise;
  onClick?: () => void;
}

export interface StatBoxProps {
  label: string;
  value: string | number;
}

export interface NavBtnProps {
  icon: LucideIcon | React.ElementType;
  label: string;
  active?: boolean;
}

// --- Componentes ---

export function Tab({ active, children, onClick, testId }: TabProps) {
  return (
    <TouchableOpacity
      testID={testId}
      onPress={onClick}
      style={styles.tabContainer}
      activeOpacity={0.7}
    >
      <Text style={[styles.tabText, active ? styles.tabTextActive : styles.tabTextInactive]}>
        {children}
      </Text>
      {active && <View style={styles.tabIndicator} />}
    </TouchableOpacity>
  );
}

export function Chip({ active, children, onClick, color, testId }: ChipProps) {
  const dynamicStyle: StyleProp<ViewStyle> = active && color
    ? { backgroundColor: color, borderColor: color }
    : undefined;

  return (
    <TouchableOpacity
      testID={testId}
      onPress={onClick}
      style={[
        styles.chipContainer,
        active ? styles.chipContainerActive : styles.chipContainerInactive,
        dynamicStyle
      ]}
      activeOpacity={0.7}
    >
      <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

export function CategoryCard({ cat, onClick }: CategoryCardProps) {
  const Icon = (ICONS as Record<string, React.ElementType>)[cat.icon] || ICONS.Activity;

  return (
    <TouchableOpacity
      testID={`category-card-${cat.slug}`}
      onPress={onClick}
      style={[styles.categoryCardContainer, { overflow: 'hidden', borderColor: `${cat.color}30` }]}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={[`${cat.color}25`, 'rgba(24, 24, 27, 0.6)', 'rgba(24, 24, 27, 0.95)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={[styles.categoryIconBg, { borderColor: `${cat.color}60` }]}>
        <Icon size={20} color={cat.color} />
      </View>
      <Text style={styles.categoryName}>{cat.name}</Text>
      <Text style={[styles.categoryCount, { color: '#a1a1aa' }]}>{cat.count} exercícios</Text>
    </TouchableOpacity>
  );
}

export function ExerciseCard({ ex, onClick }: ExerciseCardProps) {
  const diffColor = DIFFICULTY_COLOR[ex.difficulty] || "#999999";

  return (
    <TouchableOpacity
      testID={`exercise-card-${ex.id}`}
      onPress={onClick}
      style={styles.exCardContainer}
      activeOpacity={0.8}
    >
      <View style={styles.exCardImageContainer}>
        <Image
          source={{ uri: ex.image || FALLBACK_IMG }}
          style={styles.exCardImage}
        />
        <View style={styles.exCardImageOverlay} />
        <View style={styles.exCardPlayBtn}>
          <Play size={10} color="#fff" fill="#fff" />
        </View>
      </View>

      <View style={styles.exCardContent}>
        <Text style={styles.exCardName} numberOfLines={1}>{ex.name}</Text>

        <View style={styles.exCardTags}>
          <View style={[styles.exCardTagBadge, { borderColor: diffColor, backgroundColor: `${diffColor}20` }]}>
            <Text style={[styles.exCardTagText, { color: diffColor }]}>
              {DIFFICULTY_LABEL[ex.difficulty] || ex.difficulty}
            </Text>
          </View>
          <Text style={styles.exCardMuscles}>• {ex.muscles?.[0]}</Text>
        </View>

        <View style={styles.exCardStats}>
          <View style={styles.exCardStatItem}>
            <Clock size={11} color="#9ca3af" />
            <Text style={styles.exCardStatText}>{ex.duration_min}min</Text>
          </View>
          <View style={styles.exCardStatItem}>
            <FlameIcon size={11} color="#9ca3af" />
            <Text style={styles.exCardStatText}>{ex.calories} kcal</Text>
          </View>
          <Text style={styles.exCardStatText}>{ex.sets}×{ex.reps}</Text>
        </View>
      </View>

      <ChevronRight size={18} color="#4b5563" />
    </TouchableOpacity>
  );
}

export function StatBox({ label, value }: StatBoxProps) {
  return (
    <View style={styles.statBoxContainer}>
      <Text style={styles.statBoxValue}>{value}</Text>
      <Text style={styles.statBoxLabel}>{label}</Text>
    </View>
  );
}

export function NavBtn({ icon: Icon, label, active }: NavBtnProps) {
  return (
    <TouchableOpacity
      testID={`nav-${label.toLowerCase()}`}
      style={styles.navBtnContainer}
      activeOpacity={0.7}
    >
      <Icon size={20} color={active ? "#4D7FFF" : "#4b5563"} />
      <Text style={[styles.navBtnLabel, { color: active ? "#4D7FFF" : "#4b5563" }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// --- Estilos ---

const styles = StyleSheet.create({
  // Tab
  tabContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  tabTextInactive: {
    color: '#71717a',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 8,
    right: 8,
    height: 2,
    backgroundColor: '#1E56FF',
    borderRadius: 2,
  },

  // Chip
  chipContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
  },
  chipContainerActive: {
    backgroundColor: '#1E56FF',
    borderColor: '#1E56FF',
  },
  chipContainerInactive: {
    backgroundColor: '#18181b',
    borderColor: '#27272a',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  chipTextInactive: {
    color: '#a1a1aa',
  },

  // CategoryCard
  categoryCardContainer: {
    backgroundColor: 'rgba(24, 24, 27, 0.8)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#27272a',
    padding: 16,
    width: (width - 48) / 2, // 2 columns with padding
    marginBottom: 16,
  },
  categoryIconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoryCount: {
    color: '#71717a',
    fontSize: 12,
    marginTop: 2,
  },

  // ExerciseCard
  exCardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(24, 24, 27, 0.8)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#27272a',
    padding: 12,
    marginBottom: 12,
  },
  exCardImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#27272a',
    overflow: 'hidden',
    position: 'relative',
    marginRight: 12,
  },
  exCardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  exCardImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  exCardPlayBtn: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#1E56FF',
    borderRadius: 10,
    padding: 4,
  },
  exCardContent: {
    flex: 1,
  },
  exCardName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  exCardTags: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  exCardTagBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 6,
  },
  exCardTagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  exCardMuscles: {
    fontSize: 10,
    color: '#71717a',
  },
  exCardStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  exCardStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  exCardStatText: {
    fontSize: 11,
    color: '#9ca3af',
    marginLeft: 4,
  },

  // StatBox
  statBoxContainer: {
    backgroundColor: '#18181b',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272a',
    paddingHorizontal: 8,
    paddingVertical: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statBoxValue: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
  },
  statBoxLabel: {
    color: '#71717a',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },

  // NavBtn
  navBtnContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBtnLabel: {
    fontSize: 9,
    fontWeight: '600',
    marginTop: 2,
  },
});
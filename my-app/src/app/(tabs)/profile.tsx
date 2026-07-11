import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { User, Award, TrendingUp, Target } from 'lucide-react-native';
import { StatBox } from '@/exercises/components/exercises';
import DetailScreen from '@/components/detail-screen';

const ACHIEVEMENTS = [
  { icon: Award, title: 'Primeira Semana', desc: '7 dias de treino seguidos', color: '#fbbf24' },
  { icon: TrendingUp, title: 'Em Evolução', desc: 'Complete 10 treinos', color: '#34d399' },
  { icon: Target, title: 'Foco Total', desc: 'Termine um treino sem pular exercícios', color: '#f43f5e' },
];

export default function ProfileScreen() {
  const [selectedAchievementIndex, setSelectedAchievementIndex] = useState<number | null>(null);
  const selectedAchievement = selectedAchievementIndex !== null ? ACHIEVEMENTS[selectedAchievementIndex] : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Avatar */}
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <User size={40} color="#4D7FFF" />
            </View>
            <Text style={styles.userName}>Atleta FitPro</Text>
            <Text style={styles.userLevel}>Nível Intermediário</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <StatBox label="Treinos" value={12} />
            <StatBox label="Kcal" value="4.2k" />
            <StatBox label="Dias" value={18} />
          </View>

          {/* Achievements */}
          <Text style={styles.sectionTitle}>Conquistas</Text>
          <View style={styles.achievementsList}>
            {ACHIEVEMENTS.map((ach, i) => (
              <TouchableOpacity key={i} style={styles.achievementCard} onPress={() => setSelectedAchievementIndex(i)}>
                <View style={[styles.achievementIcon, { backgroundColor: `${ach.color}20`, borderColor: `${ach.color}55` }]}>
                  <ach.icon size={20} color={ach.color} />
                </View>
                <View style={styles.achievementInfo}>
                  <Text style={styles.achievementTitle}>{ach.title}</Text>
                  <Text style={styles.achievementDesc}>{ach.desc}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <DetailScreen
        visible={!!selectedAchievement}
        onClose={() => setSelectedAchievementIndex(null)}
        title={selectedAchievement?.title || ''}
        accentColor={selectedAchievement?.color}
        icon={selectedAchievement ? <selectedAchievement.icon size={22} color={selectedAchievement.color} /> : undefined}
      >
        {selectedAchievement && (
          <>
            <Text style={styles.achievementDetailDesc}>{selectedAchievement.desc}</Text>
            <View style={[styles.unlockedBadge, { borderColor: `${selectedAchievement.color}55`, backgroundColor: `${selectedAchievement.color}20` }]}>
              <Text style={[styles.unlockedText, { color: selectedAchievement.color }]}>Conquistado</Text>
            </View>
          </>
        )}
      </DetailScreen>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000' },
  container: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { paddingBottom: 30 },
  avatarSection: { alignItems: 'center', paddingTop: 30, paddingBottom: 10 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#18181b',
    borderWidth: 2, borderColor: '#1E56FF', alignItems: 'center', justifyContent: 'center',
  },
  userName: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 14 },
  userLevel: { color: '#9ca3af', fontSize: 14, marginTop: 4 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: {
    color: '#fff', fontSize: 18, fontWeight: 'bold',
    marginLeft: 20, marginTop: 30, marginBottom: 15,
  },
  achievementsList: { paddingHorizontal: 20 },
  achievementCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#18181b', borderRadius: 14, borderWidth: 1,
    borderColor: '#27272a', padding: 16, marginBottom: 10,
  },
  achievementIcon: {
    width: 44, height: 44, borderRadius: 12, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  achievementInfo: { flex: 1 },
  achievementTitle: { color: '#fff', fontSize: 14, fontWeight: '600' },
  achievementDesc: { color: '#71717a', fontSize: 12, marginTop: 2 },
  achievementDetailDesc: { color: '#d4d4d8', fontSize: 15, lineHeight: 22 },
  unlockedBadge: {
    alignSelf: 'flex-start', marginTop: 20, paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 12, borderWidth: 1,
  },
  unlockedText: { fontSize: 12, fontWeight: '700' },
});

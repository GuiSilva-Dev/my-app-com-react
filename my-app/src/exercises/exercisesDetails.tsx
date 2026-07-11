import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Modal, StyleSheet } from "react-native";
import { X } from "lucide-react-native";
import { DIFFICULTY_COLOR, DIFFICULTY_LABEL, FALLBACK_IMG, Difficulty } from "./constants";
import { StatBox } from "./components/exercises";

export interface Exercise {
    id: string | number;
    name: string;
    image: string;
    difficulty: Difficulty;
    muscles: string[];
    duration_min: number;
    calories: number;
    sets: number;
    reps: number | string;
}

interface ExerciseDetailProps {
    exercise: Exercise | null;
    onClose: () => void;
    onComplete: (id: string | number, details?: { weight?: number; reps?: number }) => void;
}

export default function ExerciseDetail({ exercise, onClose, onComplete }: ExerciseDetailProps) {
    const [ completed, setCompleted ] = useState(false);
    const [ weightInput, setWeightInput ] = useState("");
    const [ repsInput, setRepsInput ] = useState("");

    useEffect(() => {
        setCompleted(false);
        setWeightInput("");
        setRepsInput("");
    }, [exercise?.id]);

    if (!exercise) return null;

    const diffColor = DIFFICULTY_COLOR[exercise.difficulty] || "#999999";

    return (
        <Modal visible={!!exercise} animationType="slide" transparent={false} onRequestClose={onClose}>
            <View style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.header}>
                        <Image source={{ uri: exercise.image || FALLBACK_IMG }} style={styles.headerImage} />
                        <View style={styles.headerOverlay} />

                        <TouchableOpacity testID="close-detail-btn" onPress={onClose} style={styles.closeBtn}>
                            <X size={18} color="#ffffff" />
                        </TouchableOpacity>

                        <View style={styles.headerInfo}>
                            <View style={[styles.diffBadge, { borderColor: diffColor, backgroundColor: `${diffColor}20` }]}>
                                <Text style={[styles.diffText, { color: diffColor }]}>
                                    {DIFFICULTY_LABEL[exercise.difficulty]}
                                </Text>
                            </View>
                            <Text style={styles.exerciseName}>{exercise.name}</Text>
                        </View>
                    </View>

                    <View style={styles.body}>
                        <View style={styles.statsRow}>
                            <StatBox label="Séries" value={exercise.sets} />
                            <StatBox label="Reps" value={exercise.reps} />
                            <StatBox label="Minutos" value={exercise.duration_min} />
                            <StatBox label="Kcal" value={exercise.calories} />
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Músculos Trabalhados</Text>
                            <View style={styles.musclesRow}>
                                {exercise.muscles?.map((m) => (
                                    <View key={m} style={styles.muscleTag}>
                                        <Text style={styles.muscleTagText}>{m}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {!completed && (
                            <View style={styles.inputRow}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.inputLabel}>Peso (kg)</Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numeric"
                                        placeholder="0"
                                        placeholderTextColor="#52525b"
                                        value={weightInput}
                                        onChangeText={setWeightInput}
                                    />
                                </View>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.inputLabel}>Repetições</Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numeric"
                                        placeholder={String(exercise.reps)}
                                        placeholderTextColor="#52525b"
                                        value={repsInput}
                                        onChangeText={setRepsInput}
                                    />
                                </View>
                            </View>
                        )}

                        <TouchableOpacity style={styles.completeBtn} onPress={() => {
                            setCompleted(true);
                            onComplete(exercise.id, {
                                weight: Number(weightInput) || 0,
                                reps: Number(repsInput) || Number(exercise.reps) || 0,
                            });
                        }}>
                            <Text style={styles.completeBtnText}>{completed ? "Exercício Concluído" : "Concluir Exercício"}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000000" },
    header: { height: 220, width: "100%" },
    headerImage: { width: "100%", height: "100%", resizeMode: "cover" },
    headerOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.4)" },
    closeBtn: {
        position: "absolute",
        top: 16,
        right: 16,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "rgba(0,0,0,0.6)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
        alignItems: "center",
        justifyContent: "center",
    },
    headerInfo: { position: "absolute", bottom: 16, left: 16, right: 16 },
    diffBadge: {
        alignSelf: "flex-start",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 6,
    },
    diffText: { fontSize: 10, fontWeight: "600" },
    exerciseName: { color: "#ffffff", fontSize: 22, fontWeight: "800" },
    body: { padding: 16, gap: 24 },
    statsRow: { flexDirection: "row" },
    section: {},
    sectionTitle: {
        color: "#71717a",
        fontSize: 12,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 8,
    },
    musclesRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
    muscleTag: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: "rgba(30,86,255,0.15)",
        borderWidth: 1,
        borderColor: "rgba(30,86,255,0.3)",
    },
    muscleTagText: { color: "#4D7FFF", fontSize: 12, fontWeight: "600" },
    inputRow: { flexDirection: "row", gap: 12 },
    inputGroup: { flex: 1 },
    inputLabel: {
        color: "#71717a",
        fontSize: 12,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 6,
    },
    input: {
        backgroundColor: "#18181b",
        borderWidth: 1,
        borderColor: "#27272a",
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 44,
        color: "#ffffff",
        fontSize: 16,
    },
    completeBtn: {
        marginTop: 8,
        backgroundColor: "#1E56FF",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
    },
    completeBtnText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});

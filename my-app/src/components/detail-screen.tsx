import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet } from "react-native";
import { X } from "lucide-react-native";

interface DetailScreenProps {
    visible: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    accentColor?: string;
    children?: React.ReactNode;
}

export default function DetailScreen({
    visible,
    onClose,
    title,
    subtitle,
    icon,
    accentColor = "#1E56FF",
    children,
}: DetailScreenProps) {
    return (
        <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
            <View style={styles.container}>
                <View style={[styles.header, { borderBottomColor: `${accentColor}40` }]}>
                    <View style={styles.headerTop}>
                        {icon ? (
                            <View style={[styles.iconBg, { backgroundColor: `${accentColor}20`, borderColor: `${accentColor}55` }]}>
                                {icon}
                            </View>
                        ) : <View />}
                        <TouchableOpacity testID="close-detail-btn" onPress={onClose} style={styles.closeBtn}>
                            <X size={18} color="#ffffff" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.title}>{title}</Text>
                    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
                    {children}
                </ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000000" },
    header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 20, borderBottomWidth: 1 },
    headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    iconBg: {
        width: 48, height: 48, borderRadius: 14, borderWidth: 1,
        alignItems: "center", justifyContent: "center",
    },
    closeBtn: {
        width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.08)",
        alignItems: "center", justifyContent: "center",
    },
    title: { color: "#ffffff", fontSize: 22, fontWeight: "800", marginTop: 16 },
    subtitle: { color: "#9ca3af", fontSize: 14, marginTop: 4 },
    body: { padding: 20, paddingBottom: 40 },
});

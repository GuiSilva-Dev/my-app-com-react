import { Tabs } from "expo-router";
import { Home, Dumbbell, Calendar, User, LucideIcon } from "lucide-react-native";
import { View, StyleSheet } from "react-native";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: "#4D7FFF",
                tabBarInactiveTintColor: "#4b5563",
                tabBarLabelStyle: styles.tabLabel,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Início",
                    tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="workout"
                options={{
                    title: "Treino",
                    tabBarIcon: ({ color, size }) => <Dumbbell size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="schedule"
                options={{
                    title: "Agenda",
                    tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: "#09090b",
        borderTopColor: "#27272a",
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 8,
        height: 65,
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: "600",
    },
});

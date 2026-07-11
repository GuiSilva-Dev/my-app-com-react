import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="signup" options={{
                headerShown: true,
                headerStyle: { backgroundColor: "#000000" },
                headerTintColor: "#fff",
                headerTitle: "Voltar",
            }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
    );
}

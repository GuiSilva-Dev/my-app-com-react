import { Text, View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform, Alert } from "react-native";
import Input from "@/components/input";
import { Button } from "@/components/button";
import { Link, useRouter } from "expo-router";///rotas
import { useState } from "react";

export default function App() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    

    function handleLogin() {
        //Alert.alert("Login", "Realizado com sucesso");
        if (!email.trim() || !password.trim()) {
            Alert.alert("Login", "Email ou senha incorretos");
        } else {
            Alert.alert("Bem-vindo", `Login com ${email}`, [
                {
                    text: "OK",
                    onPress: () => router.replace("/(tabs)" as any)
                }
            ]);
        }

        console.log(email, password);

    }

    return (
        //Componente pai
        <KeyboardAvoidingView style={{ flexGrow: 1, backgroundColor: "#000000" }} behavior={Platform.select({ ios: "padding", android: "height" })}>
            <ScrollView contentContainerStyle={{ flex: 1 }} style={{ backgroundColor: "#000000" }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/Tela-de-login.png")}
                        style={styles.illustration} />

                    <Text style={styles.title}>Entrar no <Text style={styles.titleSpan}>FitPro</Text></Text>
                    <Text style={styles.subtitle}>Acesse sua conta com email e senha</Text>
                    <View style={styles.form}>
                        <Input placeholder="Email"
                            keyboardType="email-address"
                            onChangeText={setEmail}
                        />
                        <Input placeholder="Senha" secureTextEntry onChangeText={setPassword} />
                        <Button label="Entrar" onPress={handleLogin} />
                    </View>
                    <View>
                        <Text style={styles.footer}>Não tem uma conta?{"   "}
                            <Link href="/signup" style={styles.link}>Cadastre-se</Link>
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 0,
        backgroundColor: "#000000ff"

    },
    illustration: {
        width: "150%",
        height: "40%",
        resizeMode: "contain",
        marginTop: 20,
        marginBottom: 20,
        alignSelf: "center",
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#ffffffff",
        textAlign: "center",
        marginTop: 32,
    },
    titleSpan: {
        color: "#2264fdff",
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 16,
        color: "#ffffffff",
        textAlign: "center",
        marginTop: 16,
        fontWeight: "500",
    },
    form: {
        marginTop: 20,
        width: "80%",
        alignSelf: "center",
    },
    footer: {
        marginTop: 25,
        fontSize: 16,
        color: "#ffffffff",
        textAlign: "center",
        fontWeight: "500",
    },
    link: {
        color: "#2264fdff",
        fontWeight: "bold",
    }

});
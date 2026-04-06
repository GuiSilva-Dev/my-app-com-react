import { Text, View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform, Alert } from "react-native";
import Input from "@/components/input";
import { Button } from "@/components/button";
import { Link } from "expo-router";///rotas
import { useState } from "react";

export default function App() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin() {
        //Alert.alert("Login", "Realizado com sucesso");
        if (!email.trim() || !password.trim()) {
            Alert.alert("Login", "Email ou senha incorretos");
        } else {
            Alert.alert("Bem-vindo", `Login com ${email}`);
        }

        console.log(email, password);
    }

    return (
        //Componente pai
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: "padding", android: "height" })}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/img1.png")}
                        style={styles.illustration} />

                    <Text style={styles.title}>Entrar no FitLife Pro</Text>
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
        padding: 32,
        backgroundColor: "#fdfdfd"
    },
    illustration: {
        width: "100%",
        height: 330,
        resizeMode: "contain",
        marginTop: 62,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#000",
        textAlign: "center",
        marginTop: 32,
    },
    subtitle: {
        fontSize: 16,
        color: "#000",
        textAlign: "center",
        marginTop: 16,
        fontWeight: 500,
    },
    form: {
        marginTop: 20,
    },
    footer: {
        marginTop: 25,
        fontSize: 16,
        color: "#000",
        textAlign: "center",
        fontWeight: 500,
    },
    link: {
        color: "#0542d1ff",
        fontWeight: "bold",
    }

});
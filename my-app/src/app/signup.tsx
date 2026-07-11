import { Text, View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform, Alert, useWindowDimensions } from "react-native";
import Input from "@/components/input";
import { Button } from "@/components/button";
import { Link } from "expo-router";
import { useState } from "react";

const CONTAINER_PADDING = 32;

export default function Signup() {
    const { width } = useWindowDimensions();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleSignup() {
        if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
            Alert.alert("Cadastro", "Preencha todos os campos");
        } else if (password !== confirmPassword) {
            Alert.alert("Cadastro", "As senhas não coincidem");
        } else {
            Alert.alert("Cadastro", "Cadastrado com sucesso");
        }
    }

    return (
        //Componente pai
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#000000" }} behavior={Platform.select({ ios: "padding", android: "height" })}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: "#000000" }} style={{ backgroundColor: "#000000" }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/Tela-de-cadastro.png")}
                        style={[styles.illustration, { width, marginLeft: -CONTAINER_PADDING }]} />

                    <Text style={styles.title}>Cadastro</Text>
                    <Text style={styles.subtitle}>Crie sua conta com email e senha</Text>
                    <View style={styles.form}>
                        <Input placeholder="Nome completo" onChangeText={setName} />
                        <Input placeholder="Email" keyboardType="email-address" onChangeText={setEmail} />
                        <Input placeholder="Senha" secureTextEntry onChangeText={setPassword} />
                        <Input placeholder="Confirmar senha" secureTextEntry onChangeText={setConfirmPassword} />
                        <Button label="Cadastrar" onPress={handleSignup} />
                    </View>
                    <View>
                        <Text style={styles.footer}>Já tem uma conta?{"   "}
                            <Link href="/" style={styles.link}>Entrar</Link>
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
        backgroundColor: "#000000",
        padding: CONTAINER_PADDING,
        paddingBottom: 40,
    },
    illustration: {
        height: 240,
        resizeMode: "cover",
        marginTop: 0,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#2264fdff",
        textAlign: "center",
        marginTop: 0,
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
    },
    footer: {
        marginTop: 25,
        fontSize: 16,
        color: "#ffffffff",
        textAlign: "center",
        fontWeight: "500",
    },
    link: {
        color: "#0542d1ff",
        fontWeight: "bold",
    }

});
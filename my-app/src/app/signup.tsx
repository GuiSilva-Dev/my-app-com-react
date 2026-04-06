import { Text, View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import Input from "@/components/input";
import { Button } from "@/components/button";
import { Link } from "expo-router";

export default function Signup() {
    return (
        //Componente pai
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: "padding", android: "height" })}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/img2.png")}
                        style={styles.illustration} />

                    <Text style={styles.title}>Cadastrar</Text>
                    <Text style={styles.subtitle}>Crie sua conta com email e senha</Text>
                    <View style={styles.form}>
                        <Input placeholder="Nome completo" />
                        <Input placeholder="Email" keyboardType="email-address" />
                        <Input placeholder="Senha" secureTextEntry />
                        <Input placeholder="Confirmar senha" secureTextEntry />
                        <Button label="Cadastrar" />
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
        padding: 32,
        backgroundColor: "#fdfdfd"
    },
    illustration: {
        width: "100%",
        height: 330,
        resizeMode: "contain",
        marginTop: 0,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#000",
        textAlign: "center",
        marginTop: 0,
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
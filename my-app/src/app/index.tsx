import { Text, View, StyleSheet, Image } from "react-native";
import Input from "@/components/input";

export default function App() {
    return (
        //Componente pai
        <View style={styles.container}>
            <Image
                source={require("@/assets/img1.png")}
                style={styles.illustration} />

            <Text style={styles.title}>Entrar no FitLife Pro</Text>
            <Text style={styles.subtitle}>Acesse sua conta com email e senha</Text>
            <View>
                <Input placeholder="Email"/>
                <Input placeholder="Senha"/>
            </View>
        </View>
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
    }
});
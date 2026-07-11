// Importações do React Native e ícones
import { TextInput, StyleSheet, TextInputProps, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

// Componente de Input reutilizável com suporte ao botão de olhinho
export default function Input({ placeholder, secureTextEntry, ...rest }: TextInputProps) {

    // Estado que controla se a senha está visível ou oculta
    // Começa como true (senha oculta) quando secureTextEntry é passado
        const [isPasswordHidden, setIsPasswordHidden] = useState(true);

        return (
            // View container que envolve o input e o botão do olhinho
            <View style={styles.container}>
                <TextInput
                    placeholder={placeholder}
                    style={styles.input}
                    // Se secureTextEntry foi passado, usa o estado para controlar visibilidade
                    // Se não foi passado (input normal), não esconde nada
                    secureTextEntry={secureTextEntry ? isPasswordHidden : false}
                    {...rest}
                />

                {/* Só mostra o botão de olhinho se for um campo de senha */}
                {secureTextEntry && (
                    <TouchableOpacity
                        style={styles.eyeButton}
                        // Ao pressionar, inverte o estado: visível <-> oculta
                        onPress={() => setIsPasswordHidden(!isPasswordHidden)}
                    >
                        {/* Troca o ícone: olho aberto (visível) ou olho fechado (oculta) */}
                        <Ionicons
                            name={isPasswordHidden ? "eye-off" : "eye"}
                            size={22}
                            color="#999"
                        />
                    </TouchableOpacity>
                )}
            </View>
        );
}

const styles = StyleSheet.create({
    // Container que posiciona o input e o botão lado a lado
    container: {
        width: "100%",
        flexDirection: "row",       // Coloca input e botão na mesma linha
        alignItems: "center",       // Centraliza verticalmente
        backgroundColor: "#fff",
        borderRadius: 10,
        marginTop: 16,
        borderWidth: 1,
        borderColor: "#000",
        height: 50,
    },
    // O input ocupa todo o espaço disponível (menos o botão)
    input: {
        flex: 1,                    // Preenche o espaço restante
        height: 50,
        paddingHorizontal: 16,
        fontSize: 16,
        color: "#000",
    },
    // Botão do olhinho posicionado à direita dentro do input
    eyeButton: {
        paddingHorizontal: 12,      // Espaçamento interno para área de toque
        justifyContent: "center",
        alignItems: "center",
        height: "100%",             // Ocupa toda a altura do input
    }
});
import { TextInput, StyleSheet, TextInputProps } from "react-native";

export default function Input({placeholder,...rest}: TextInputProps) {
    return (
        <TextInput
            placeholder={placeholder}
            style={styles.input}
            {...rest}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        width: "100%",
        height: 50,
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 16,
        fontSize: 16,
        color: "#000",
        marginTop: 16,
        borderWidth: 1,
        borderColor: "#000",
    }
});
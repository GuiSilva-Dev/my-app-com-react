import { TextInput, StyleSheet, TextInputProps } from "react-native";

export default function Input(props: TextInputProps) {
    return (
        <TextInput
            placeholder={props.placeholder}
            style={styles.input}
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
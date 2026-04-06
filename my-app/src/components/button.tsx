import { Text, TouchableOpacity, StyleSheet, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
    label: string;
}

export function Button({ label, ...rest }: ButtonProps) {
    return (
        <TouchableOpacity
            style={styles.container}
            {...rest} activeOpacity={0.8}
        >
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    container: {
        width: "100%",
        height: 50,
        backgroundColor: "#0542d1ff",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 16,
    },
    label: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    }
});
import React from "react";
import { View, Text, TextInput, StyleSheet, TextInputProps } from "react-native";
import { theme } from "../../constants/theme";

export function Input({
    label,
    hint,
    ...props
}: TextInputProps & { label: string; hint?: string }) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                placeholderTextColor={theme.colors.textMuted}
                style={styles.input}
                {...props}
            />
            {hint ? <Text style={styles.hint}>{hint}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { marginBottom: theme.space(4) },
    label: {
        color: theme.colors.textSecondary,
        fontFamily: theme.font.medium,
        fontSize: 12,
        marginBottom: theme.space(2),
        letterSpacing: 0.3,
    },
    input: {
        height: 48,
        backgroundColor: theme.colors.bgElevated,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.md,
        paddingHorizontal: theme.space(4),
        color: theme.colors.text,
        fontFamily: theme.font.regular,
        fontSize: 15,
    },
    hint: {
        marginTop: theme.space(1.5),
        color: theme.colors.textMuted,
        fontFamily: theme.font.regular,
        fontSize: 12,
    },
});
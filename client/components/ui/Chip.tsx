import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "../../constants/theme";

export function Chip({
    label,
    tone = "blue",
}: {
    label: string;
    tone?: "blue" | "green" | "neutral";
}) {
    const tones = {
        blue: {
            bg: theme.colors.primaryMuted,
            color: theme.colors.primary,
        },
        green: {
            bg: theme.colors.accentMuted,
            color: theme.colors.accent,
        },
        neutral: {
            bg: "rgba(148,163,184,0.12)",
            color: theme.colors.textSecondary,
        },
    }[tone];

    return (
        <View style={[styles.chip, { backgroundColor: tones.bg }]}>
            <Text style={[styles.text, { color: tones.color }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    chip: {
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: theme.radius.full,
    },
    text: {
        fontFamily: theme.font.semibold,
        fontSize: 11,
        letterSpacing: 0.6,
    },
});
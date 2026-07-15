import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { theme } from "../../constants/theme";

export function Card({
    children,
    style,
    elevated = false,
}: {
    children: React.ReactNode;
    style?: ViewStyle;
    elevated?: boolean;
}) {
    return (
        <View style={[styles.card, elevated && styles.elevated, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.space(5),
    },
    elevated: {
        backgroundColor: theme.colors.bgElevated,
        ...theme.shadow.card,
    },
});
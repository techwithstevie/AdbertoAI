import React from "react";
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
    title,
    onPress,
    loading,
    disabled,
    variant = "primary",
    style,
}: {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: Variant;
    style?: ViewStyle;
}) {
    const isPrimary = variant === "primary";
    const isSecondary = variant === "secondary";

    if (isPrimary) {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={disabled || loading}
                activeOpacity={0.88}
                style={[{ opacity: disabled || loading ? 0.55 : 1 }, style]}
            >
                <LinearGradient
                    colors={["#2563EB", "#3B82F6"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.primary}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.primaryText}>{title}</Text>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.85}
            style={[
                styles.base,
                isSecondary && styles.secondary,
                variant === "ghost" && styles.ghost,
                { opacity: disabled || loading ? 0.55 : 1 },
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.primary} />
            ) : (
                <Text
                    style={[
                        styles.secondaryText,
                        variant === "ghost" && { color: theme.colors.textSecondary },
                    ]}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    primary: {
        height: 52,
        borderRadius: theme.radius.md,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryText: {
        color: "#fff",
        fontFamily: theme.font.semibold,
        fontSize: 15,
        letterSpacing: 0.2,
    },
    base: {
        height: 52,
        borderRadius: theme.radius.md,
        alignItems: "center",
        justifyContent: "center",
    },
    secondary: {
        backgroundColor: theme.colors.primaryMuted,
        borderWidth: 1,
        borderColor: "rgba(59,130,246,0.25)",
    },
    ghost: {
        backgroundColor: "transparent",
    },
    secondaryText: {
        color: theme.colors.primary,
        fontFamily: theme.font.semibold,
        fontSize: 15,
    },
});
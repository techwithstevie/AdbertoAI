import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { theme } from "../constants/theme";
import { AdResponse } from "../services/api";

export default function AdCard({
    ad,
    streamingText,
}: {
    ad?: AdResponse;
    streamingText?: string;
}) {
    const opacity = useSharedValue(0);
    const y = useSharedValue(10);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 350 });
        y.value = withTiming(0, { duration: 350 });
    }, [ad, streamingText]);

    const anim = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: y.value }],
    }));

    return (
        <Animated.View style={anim}>
            <Card elevated>
                <View style={styles.header}>
                    <Chip label="DRAFT OUTPUT" tone="blue" />
                    <TouchableOpacity style={styles.iconBtn}>
                        <Ionicons name="copy-outline" size={18} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                {streamingText !== undefined ? (
                    <Text style={styles.body}>{streamingText || " "}</Text>
                ) : ad ? (
                    <>
                        <Text style={styles.headline}>{ad.headline}</Text>
                        <Text style={styles.body}>{ad.body}</Text>
                        <View style={styles.divider} />
                        <Text style={styles.disclaimerLabel}>DISCLAIMER</Text>
                        <Text style={styles.disclaimer}>{ad.disclaimer}</Text>
                        {ad.sources?.length > 0 && (
                            <Text style={styles.sources}>
                                Sources: {ad.sources.join(" · ")}
                            </Text>
                        )}
                    </>
                ) : null}
            </Card>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: theme.space(4),
    },
    iconBtn: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.colors.bgElevated,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    headline: {
        color: theme.colors.text,
        fontFamily: theme.font.bold,
        fontSize: 20,
        lineHeight: 26,
        marginBottom: theme.space(3),
    },
    body: {
        color: theme.colors.textSecondary,
        fontFamily: theme.font.regular,
        fontSize: 15,
        lineHeight: 23,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: theme.space(4),
    },
    disclaimerLabel: {
        color: theme.colors.textMuted,
        fontFamily: theme.font.semibold,
        fontSize: 10,
        letterSpacing: 0.8,
        marginBottom: 6,
    },
    disclaimer: {
        color: theme.colors.textMuted,
        fontFamily: theme.font.regular,
        fontSize: 12,
        lineHeight: 18,
        fontStyle: "italic",
    },
    sources: {
        marginTop: theme.space(3),
        color: theme.colors.textMuted,
        fontFamily: theme.font.regular,
        fontSize: 11,
    },
});
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import GenerateForm from "../../components/GenerateForm";
import AdCard from "../../components/AdCard";
import { Chip } from "../../components/ui/Chip";
import { useStreamingAd } from "../../hooks/useStreamingAd";
import { theme } from "../../constants/theme";

export default function HomeScreen() {
    const { text, streaming, error, run } = useStreamingAd();

    return (
        <SafeAreaView style={styles.safe} edges={["top"]}>
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
            >
                {/* Top bar */}
                <View style={styles.topBar}>
                    <View>
                        <Text style={styles.brand}>Adberto</Text>
                        <Text style={styles.brandSub}>Pharma Creative Studio</Text>
                    </View>
                    <View style={styles.statusDotWrap}>
                        <View style={styles.statusDot} />
                        <Text style={styles.statusText}>RAG Online</Text>
                    </View>
                </View>

                {/* Hero panel */}
                <LinearGradient
                    colors={[theme.colors.heroTop, theme.colors.surface]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.hero}
                >
                    <Chip label="COMPLIANCE-AWARE" tone="green" />
                    <Text style={styles.heroTitle}>Generate product ads{"\n"}from verified sources</Text>
                    <Text style={styles.heroBody}>
                        Pull claims from your indexed library. Output is structured for social,
                        web, and print channels.
                    </Text>

                    <View style={styles.metrics}>
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>RAG</Text>
                            <Text style={styles.metricLabel}>Grounded copy</Text>
                        </View>
                        <View style={styles.metricDivider} />
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>HIPAA*</Text>
                            <Text style={styles.metricLabel}>Mindful workflow</Text>
                        </View>
                        <View style={styles.metricDivider} />
                        <View style={styles.metric}>
                            <Text style={styles.metricValue}>Local</Text>
                            <Text style={styles.metricLabel}>Ollama runtime</Text>
                        </View>
                    </View>
                </LinearGradient>

                <Text style={styles.sectionLabel}>NEW CAMPAIGN</Text>
                <GenerateForm onSubmit={run} loading={streaming} />

                {error ? <Text style={styles.error}>{error}</Text> : null}

                {text ? (
                    <>
                        <Text style={[styles.sectionLabel, { marginTop: theme.space(6) }]}>
                            GENERATED OUTPUT
                        </Text>
                        <AdCard streamingText={text} />
                    </>
                ) : null}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: theme.colors.bg },
    scroll: {
        paddingHorizontal: theme.space(5),
        paddingBottom: 120,
    },
    topBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: theme.space(5),
        marginTop: theme.space(2),
    },
    brand: {
        color: theme.colors.text,
        fontFamily: theme.font.bold,
        fontSize: 20,
    },
    brandSub: {
        color: theme.colors.textMuted,
        fontFamily: theme.font.regular,
        fontSize: 12,
        marginTop: 2,
    },
    statusDotWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.colors.accentMuted,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: theme.radius.full,
        gap: 6,
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: theme.colors.accent,
    },
    statusText: {
        color: theme.colors.accent,
        fontFamily: theme.font.medium,
        fontSize: 11,
    },
    hero: {
        borderRadius: theme.radius.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.space(5),
        marginBottom: theme.space(6),
    },
    heroTitle: {
        marginTop: theme.space(3),
        color: theme.colors.text,
        fontFamily: theme.font.bold,
        fontSize: 26,
        lineHeight: 32,
    },
    heroBody: {
        marginTop: theme.space(3),
        color: theme.colors.textSecondary,
        fontFamily: theme.font.regular,
        fontSize: 14,
        lineHeight: 21,
    },
    metrics: {
        flexDirection: "row",
        marginTop: theme.space(5),
        paddingTop: theme.space(4),
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    metric: { flex: 1 },
    metricValue: {
        color: theme.colors.text,
        fontFamily: theme.font.semibold,
        fontSize: 13,
    },
    metricLabel: {
        color: theme.colors.textMuted,
        fontFamily: theme.font.regular,
        fontSize: 11,
        marginTop: 2,
    },
    metricDivider: {
        width: 1,
        backgroundColor: theme.colors.border,
        marginHorizontal: theme.space(2),
    },
    sectionLabel: {
        color: theme.colors.textMuted,
        fontFamily: theme.font.semibold,
        fontSize: 11,
        letterSpacing: 1,
        marginBottom: theme.space(3),
    },
    error: {
        marginTop: theme.space(3),
        color: theme.colors.danger,
        fontFamily: theme.font.medium,
    },
});
import React, { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { theme } from "../constants/theme";
import { AdRequest } from "../services/api";

const TONES = ["professional", "empathetic", "clinical"] as const;
const CHANNELS = ["social", "web", "print"] as const;

interface Props {
    onSubmit: (payload: AdRequest) => void;
    loading: boolean;
}

export default function GenerateForm({ onSubmit, loading }: Props) {
    const [productName, setProductName] = useState("");
    const [audience, setAudience] = useState("");
    const [tone, setTone] = useState<(typeof TONES)[number]>("professional");
    const [channel, setChannel] = useState<(typeof CHANNELS)[number]>("social");

    const submit = () => {
        if (!productName.trim() || !audience.trim()) return;
        onSubmit({
            product_name: productName.trim(),
            target_audience: audience.trim(),
            tone,
            channel,
            max_length: channel === "social" ? 280 : 600,
        });
    };

    return (
        <Card elevated>
            <Input
                label="Product name"
                value={productName}
                onChangeText={setProductName}
                placeholder="e.g. CardioEase XR"
                autoCapitalize="words"
            />
            <Input
                label="Target audience"
                value={audience}
                onChangeText={setAudience}
                placeholder="e.g. Adults 45+ managing hypertension"
            />

            <Text style={styles.fieldLabel}>Tone</Text>
            <View style={styles.row}>
                {TONES.map((t) => (
                    <TouchableOpacity
                        key={t}
                        onPress={() => setTone(t)}
                        style={[styles.option, tone === t && styles.optionActive]}
                    >
                        <Text style={[styles.optionText, tone === t && styles.optionTextActive]}>
                            {t}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.fieldLabel}>Channel</Text>
            <View style={styles.row}>
                {CHANNELS.map((c) => (
                    <TouchableOpacity
                        key={c}
                        onPress={() => setChannel(c)}
                        style={[styles.option, channel === c && styles.optionActive]}
                    >
                        <Text style={[styles.optionText, channel === c && styles.optionTextActive]}>
                            {c}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Button
                title={loading ? "Generating…" : "Generate campaign copy"}
                onPress={submit}
                loading={loading}
                style={{ marginTop: theme.space(2) }}
            />
        </Card>
    );
}

const styles = StyleSheet.create({
    fieldLabel: {
        color: theme.colors.textSecondary,
        fontFamily: theme.font.medium,
        fontSize: 12,
        marginBottom: theme.space(2),
    },
    row: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: theme.space(4),
    },
    option: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: theme.radius.full,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.bgElevated,
    },
    optionActive: {
        borderColor: "rgba(59,130,246,0.45)",
        backgroundColor: theme.colors.primaryMuted,
    },
    optionText: {
        color: theme.colors.textSecondary,
        fontFamily: theme.font.medium,
        fontSize: 13,
        textTransform: "capitalize",
    },
    optionTextActive: {
        color: theme.colors.primary,
    },
});
export const theme = {
    colors: {
        // Base
        bg: "#070B12",
        bgElevated: "#0D121C",
        surface: "#121A27",
        surfaceHover: "#182233",
        border: "#1E2A3A",
        borderStrong: "#2A3A52",

        // Brand
        primary: "#3B82F6",
        primaryMuted: "rgba(59, 130, 246, 0.12)",
        accent: "#22D3A5",
        accentMuted: "rgba(34, 211, 165, 0.12)",

        // Text
        text: "#F1F5F9",
        textSecondary: "#94A3B8",
        textMuted: "#64748B",

        // Semantic
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#F43F5E",

        // Gradients
        heroTop: "#0B1220",
        heroBottom: "#070B12",
    },
    radius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 20,
        full: 999,
    },
    space: (n: number) => n * 4,
    font: {
        regular: "Inter_400Regular",
        medium: "Inter_500Medium",
        semibold: "Inter_600SemiBold",
        bold: "Inter_700Bold",
    },
    shadow: {
        card: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.35,
            shadowRadius: 16,
            elevation: 8,
        },
    },
} as const;
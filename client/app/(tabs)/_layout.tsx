import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";
import { theme } from "../../constants/theme";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textMuted,
                tabBarLabelStyle: {
                    fontFamily: theme.font.medium,
                    fontSize: 11,
                    marginBottom: Platform.OS === "ios" ? 0 : 6,
                },
                tabBarStyle: {
                    backgroundColor: theme.colors.bgElevated,
                    borderTopColor: theme.colors.border,
                    borderTopWidth: 1,
                    height: Platform.OS === "ios" ? 88 : 68,
                    paddingTop: 8,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Studio",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="create-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="library"
                options={{
                    title: "Library",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="folder-open-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
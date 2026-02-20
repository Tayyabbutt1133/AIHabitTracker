import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Switch,
    StyleSheet,
    Button,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const router = useRouter();

    const handleChangePassword = () => {
        router.push("/(screens)/reset-auth/change-password");
    };

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem("userId");
            Toast.show({
                type: "success",
                text1: "Logged Out",
                text2: "See you soon!",
            });
            router.replace("/(onboarding)/welcome");
        } catch (error) {
            console.error("Error during logout:", error);
            Toast.show({
                type: "error",
                text1: "Logout Failed",
                text2: "Something went wrong. Please try again.",
            });
        }
    };

    const backgroundColor = darkMode ? "#0F172A" : "#F8FAFC";
    const cardBackground = darkMode ? "#1E293B" : "#FFFFFF";
    const textColor = darkMode ? "#F1F5F9" : "#0F172A";
    const secondaryTextColor = darkMode ? "#94A3B8" : "#64748B";
    const borderColor = darkMode ? "#334155" : "#E2E8F0";

    return (
        <SafeAreaView style={[styles.container, { backgroundColor }]}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Text style={[styles.headerTitle, { color: textColor }]}>
                        Settings
                    </Text>
                    <Text style={[styles.headerSubtitle, { color: secondaryTextColor }]}>
                        Manage your preferences
                    </Text>
                </View>

                {/* Account Section */}
                <TouchableOpacity
                    onPress={handleChangePassword}
                    style={[
                        styles.settingItem,
                        { backgroundColor: cardBackground, borderColor },
                    ]}
                >
                    <View style={styles.iconContainer}>
                        <Feather name="lock" size={20} color="#3B82F6" />
                    </View>
                    <View style={styles.itemContent}>
                        <Text style={[styles.itemTitle, { color: textColor }]}>
                            Change Password
                        </Text>
                        <Text
                            style={[
                                styles.itemDescription,
                                { color: secondaryTextColor },
                            ]}
                        >
                            Update your password
                        </Text>
                    </View>
                    <Feather
                        name="chevron-right"
                        size={20}
                        color={secondaryTextColor}
                    />
                </TouchableOpacity>
                {/* Preferences Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: secondaryTextColor }]}>
                        PREFERENCES
                    </Text>

                    {/* Dark Mode */}
                    <View
                        style={[
                            styles.settingItemSwitch,
                            { backgroundColor: cardBackground, borderColor },
                        ]}
                    >
                        <View style={styles.iconContainer}>
                            {darkMode ? (
                                <Feather name="moon" size={20} color="#8B5CF6" />
                            ) : (
                                <Feather name="sun" size={20} color="#F59E0B" />
                            )}
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={[styles.itemTitle, { color: textColor }]}>
                                Dark Mode
                            </Text>
                            <Text
                                style={[
                                    styles.itemDescription,
                                    { color: secondaryTextColor },
                                ]}
                            >
                                Easier on the eyes
                            </Text>
                        </View>
                        <Switch
                            value={darkMode}
                            onValueChange={setDarkMode}
                            thumbColor="#fff"
                            trackColor={{ true: "#8B5CF6", false: "#CBD5E1" }}
                        />
                    </View>

                    {/* Notifications */}
                    <View
                        style={[
                            styles.settingItemSwitch,
                            { backgroundColor: cardBackground, borderColor },
                        ]}
                    >
                        <View style={styles.iconContainer}>
                            <Feather
                                name="bell"
                                size={20}
                                color={notifications ? "#10B981" : "#9CA3AF"}
                            />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={[styles.itemTitle, { color: textColor }]}>
                                Push Notifications
                            </Text>
                            <Text
                                style={[
                                    styles.itemDescription,
                                    { color: secondaryTextColor },
                                ]}
                            >
                                Stay updated
                            </Text>
                        </View>
                        <Switch
                            value={notifications}
                            onValueChange={setNotifications}
                            thumbColor="#fff"
                            trackColor={{ true: "#10B981", false: "#CBD5E1" }}
                        />
                    </View>
                </View>

                {/* About Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: secondaryTextColor }]}>
                        ABOUT
                    </Text>
                    <View
                        style={[
                            styles.settingItem,
                            { backgroundColor: cardBackground, borderColor },
                        ]}
                    >
                        <View style={styles.iconContainer}>
                            <Feather name="info" size={20} color="#6366F1" />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={[styles.itemTitle, { color: textColor }]}>
                                App Version
                            </Text>
                            <Text
                                style={[
                                    styles.itemDescription,
                                    { color: secondaryTextColor },
                                ]}
                            >
                                v1.0.0
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                    onPress={handleLogout}
                    style={[styles.logoutButton, { backgroundColor: darkMode ? "#7F1D1D" : "#FEE2E2" }]}
                >
                    <Feather name="log-out" size={20} color="#DC2626" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                {/* Safety Info */}
                <Text style={[styles.footerText, { color: secondaryTextColor }]}>
                    Your account and data are secure
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 32,
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: "800",
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 14,
        fontWeight: "500",
    },
    section: {
        marginTop: 28,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        marginBottom: 12,
        textTransform: "uppercase",
    },
    settingItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
    },
    settingItemSwitch: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    itemContent: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 4,
    },
    itemDescription: {
        fontSize: 13,
        fontWeight: "400",
    },
    logoutButton: {
        marginHorizontal: 20,
        marginTop: 40,
        paddingVertical: 14,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#DC2626",
    },
    footerText: {
        fontSize: 12,
        fontWeight: "500",
        textAlign: "center",
        marginTop: 20,
    },
});
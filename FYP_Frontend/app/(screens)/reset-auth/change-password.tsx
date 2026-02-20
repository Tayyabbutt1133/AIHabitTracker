import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";

const ChangePassword = () => {
    const [email, setEmail] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleChangePassword = async () => {
        if (!email || !oldPassword || !newPassword) {
            Toast.show({
                type: "error",
                text1: "Validation Error",
                text2: "Please fill in all fields.",
            });
            return;
        }

        try {
            setLoading(true);
            const res = await fetch("http://localhost:3000/api/change-password", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    oldPassword,
                    newPassword,
                }),
            });

            const data = await res.json();
            if (res.ok) {
                Toast.show({
                    type: "success",
                    text1: "Success",
                    text2: "Password changed successfully!",
                });
                router.push("/(tabs)/dashboard");
            } else {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: data.message || "Something went wrong",
                });
            }
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Network or server error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Change Password</Text>

            {/* Email */}
            <TextInput
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                style={styles.emailInput}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#9CA3AF"
            />

            {/* Old Password */}
            <View style={styles.passwordContainer}>
                <TextInput
                    placeholder="Old Password"
                    value={oldPassword}
                    onChangeText={setOldPassword}
                    secureTextEntry={!showOld}
                    style={styles.passwordInput}
                    placeholderTextColor="#9CA3AF"
                />
                <TouchableOpacity
                    onPress={() => setShowOld(!showOld)}
                    style={styles.eyeIcon}
                >
                    <Feather
                        name={showOld ? "eye" : "eye-off"}
                        size={20}
                        color="#6B7280"
                    />
                </TouchableOpacity>
            </View>

            {/* New Password */}
            <View style={styles.passwordContainer}>
                <TextInput
                    placeholder="New Password"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry={!showNew}
                    style={styles.passwordInput}
                    placeholderTextColor="#9CA3AF"
                />
                <TouchableOpacity
                    onPress={() => setShowNew(!showNew)}
                    style={styles.eyeIcon}
                >
                    <Feather
                        name={showNew ? "eye" : "eye-off"}
                        size={20}
                        color="#6B7280"
                    />
                </TouchableOpacity>
            </View>

            {/* Button */}
            <TouchableOpacity
                onPress={handleChangePassword}
                disabled={loading}
                style={styles.changeButton}
                activeOpacity={0.8}
            >
                <Text style={styles.changeButtonText}>
                    {loading ? "Changing..." : "Change Password"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 24,
        paddingVertical: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        textAlign: "center",
        marginBottom: 24,
        color: "#111827",
    },
    emailInput: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 20,
        backgroundColor: "#F9FAFB",
        fontSize: 16,
        color: "#111827",
    },
    passwordContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 20,
        backgroundColor: "#F9FAFB",
    },
    passwordInput: {
        flex: 1,
        fontSize: 16,
        color: "#111827",
    },
    eyeIcon: {
        padding: 8,
        marginLeft: 8,
    },
    changeButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: "center",
        marginTop: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    changeButtonText: {
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: 16,
    },
});

export default ChangePassword;
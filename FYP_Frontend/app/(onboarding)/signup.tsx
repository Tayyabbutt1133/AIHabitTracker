import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import MaterialIcons from "@expo/vector-icons";
import Config from "react-native-config";

export default function SignupScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSignup = async () => {
        if (!name || !email || !password) {
            Toast.show({
                type: "error",
                text1: "Missing Fields",
                text2: "Please fill in all fields",
            });
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/signup`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                Toast.show({
                    type: "success",
                    text1: "Account Created 🎉",
                    text2: "Welcome! Redirecting to login...",
                });
                setTimeout(() => {
                    router.push("/(tabs)/dashboard");
                }, 1500);
            } else {
                Toast.show({
                    type: "error",
                    text1: "Signup Failed",
                    text2: data.message || "Please try again.",
                });
            }
        } catch (error) {
            console.error("Signup error:", error);
            Toast.show({
                type: "error",
                text1: "Something Went Wrong",
                text2: "Please try again later.",
            });
        }
    };

    return (
        <ScrollView style={styles.container}>
            <LinearGradient
                colors={["#EEF2FF", "#FFFFFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientHeader}
            >
                <Text style={styles.mainTitle}>Create Account ✨</Text>
                <Text style={styles.subtitle}>
                    Join us and start building better habits today.
                </Text>
            </LinearGradient>

            <View style={styles.formContainer}>
                {/* Full Name */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Full Name</Text>
                    <View style={styles.inputWrapper}>
                        <Feather
                            name="user"
                            size={18}
                            color="#6B7280"
                            style={styles.inputIcon}
                        />
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter your name"
                            placeholderTextColor="#9CA3AF"
                            style={styles.input}
                        />
                    </View>
                </View>

                {/* Email */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputWrapper}>
                        <Feather
                            name="mail"
                            size={18}
                            color="#6B7280"
                            style={styles.inputIcon}
                        />
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter your email"
                            placeholderTextColor="#9CA3AF"
                            style={styles.input}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>
                </View>

                {/* Password */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <Feather
                            name="lock"
                            size={18}
                            color="#6B7280"
                            style={styles.inputIcon}
                        />
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Create a password"
                            placeholderTextColor="#9CA3AF"
                            style={[styles.input, styles.passwordInput]}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                        >
                            <Feather
                                name={showPassword ? "eye" : "eye-off"}
                                size={18}
                                color="#6B7280"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Signup Button */}
                <TouchableOpacity
                    onPress={handleSignup}
                    style={styles.signupButtonWrapper}
                >
                    <LinearGradient
                        colors={["#6366F1", "#4338CA"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.signupButton}
                    >
                        <Text style={styles.signupButtonText}>Sign Up</Text>
                        <Feather
                            name="arrow-right"
                            size={20}
                            color="white"
                            style={styles.arrowIcon}
                        />
                    </LinearGradient>
                </TouchableOpacity>

                {/* Login Link */}
                <View style={styles.loginContainer}>
                    <Text style={styles.loginText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/(onboarding)/login")}>
                        <Text style={styles.loginLink}>Log In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    gradientHeader: {
        paddingHorizontal: 24,
        paddingTop: 80,
        paddingBottom: 56,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    mainTitle: {
        fontSize: 36,
        fontWeight: "800",
        color: "#111827",
    },
    subtitle: {
        fontSize: 16,
        color: "#4B5563",
        marginTop: 8,
        lineHeight: 24,
    },
    formContainer: {
        paddingHorizontal: 24,
        marginTop: 40,
        marginBottom: 20,
        gap: 24,
    },
    formGroup: {
        gap: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: "#F9FAFB",
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: "#111827",
    },
    passwordInput: {
        paddingRight: 40,
    },
    eyeIcon: {
        position: "absolute",
        right: 16,
        padding: 8,
    },
    signupButtonWrapper: {
        borderRadius: 12,
        overflow: "hidden",
        marginTop: 8,
    },
    signupButton: {
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    signupButtonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "600",
    },
    arrowIcon: {
        marginLeft: 8,
    },
    loginContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 32,
    },
    loginText: {
        fontSize: 14,
        color: "#4B5563",
    },
    loginLink: {
        fontSize: 14,
        fontWeight: "600",
        color: "#4F46E5",
    },
});
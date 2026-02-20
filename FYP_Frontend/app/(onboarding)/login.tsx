import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, TouchableHighlight } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage'
import Toast from "react-native-toast-message";
// import { API_URL } from "@env";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();
    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter both email and password");
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            await AsyncStorage.setItem('userId', String(data?.user?.id));

            if (response.ok) {
                Toast.show({
                    type: "success",
                    text1: "Login Successful 🎉",
                    text2: "Welcome back!",
                });
                router.push("/(tabs)/dashboard");
            } else {
                Toast.show({
                    type: "error",
                    text1: "Login Failed",
                    text2: "Invalid credentials",
                });
            }
        } catch (error) {
            console.error("Login error:", error);
            Alert.alert("Error", "Something went wrong. Please try again.");
        }
    };

    const handleForgotPasswordRoute = async () => {

        router.push('/(screens)/reset-auth/verify-password')

    }

    return (
        <ScrollView style={styles.container}>
            <LinearGradient
                colors={["#EEF2FF", "#FFFFFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientHeader}
            >
                <Text style={styles.mainTitle}>Welcome Back 👋</Text>
                <Text style={styles.subtitle}>
                    Log in to continue building your healthy habits.
                </Text>
            </LinearGradient>

            <View style={styles.formContainer}>
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Email</Text>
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

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter your password"
                            placeholderTextColor="#9CA3AF"
                            style={styles.passwordInput}
                            secureTextEntry={!showPassword}
                        />

                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                        >
                            <Feather
                                name={showPassword ? "eye" : "eye-off"}
                                size={20}
                                color="#6B7280"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity onPress={handleForgotPasswordRoute} style={styles.forgotPasswordContainer}>
                    <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleLogin} style={styles.loginButtonWrapper}>
                    <LinearGradient
                        colors={["#6366F1", "#4338CA"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.loginButton}
                    >
                        <Text style={styles.loginButtonText}>Login</Text>
                        <Feather name="arrow-right" size={20} color="white" style={styles.arrowIcon} />
                    </LinearGradient>
                </TouchableOpacity>

                <View style={styles.signupContainer}>
                    <Text style={styles.signupText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => router.push('/(onboarding)/signup')}>
                        <Text style={styles.signupLink}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    gradientHeader: {
        paddingHorizontal: 24,
        paddingTop: 80,
        paddingBottom: 48,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    mainTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: '#111827',
    },
    subtitle: {
        fontSize: 16,
        color: '#4B5563',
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
        fontWeight: '600',
        color: '#374151',
    },
    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#111827',
    },
    passwordContainer: {
        position: 'relative',
    },
    passwordInput: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#111827',
        paddingRight: 48,
    },
    eyeIcon: {
        position: 'absolute',
        right: 16,
        top: 12,
    },
    forgotPasswordContainer: {
        alignSelf: 'flex-end',
    },
    forgotPasswordText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4F46E5',
    },
    loginButtonWrapper: {
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 8,
    },
    loginButton: {
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    arrowIcon: {
        marginLeft: 8,
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 24,
    },
    signupText: {
        fontSize: 14,
        color: '#4B5563',
    },
    signupLink: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4F46E5',
    },
});
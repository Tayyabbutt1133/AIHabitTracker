import { StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import Toast from 'react-native-toast-message'
import { SafeAreaView } from 'react-native-safe-area-context'

const VerifyPassword = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [emailSent, setEmailSent] = useState(false)
    const router = useRouter()

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    const handleVerifyEmail = async () => {
        if (!email.trim()) {
            Toast.show({
                type: 'error',
                text1: 'Email Required',
                text2: 'Please enter your email address',
            })
            return
        }

        if (!validateEmail(email)) {
            Toast.show({
                type: 'error',
                text1: 'Invalid Email',
                text2: 'Please enter a valid email address',
            })
            return
        }

        setLoading(true)
        try {
            // Replace with your actual API call
            const response = await fetch(`http://192.168.18.6:3000/api/verify-email`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            })
            console.log
            const data = await response.json()
            console.log("data from api : ", data)

            if (response.ok) {
                setEmailSent(true)
                Toast.show({
                    type: 'success',
                    text1: 'Email Found',
                    text2: 'Check your email for reset instructions',
                })
                setTimeout(() => {
                    router.push('/(screens)/reset-auth/change-password')
                }, 2000);
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Email Not Found',
                    text2: 'This email is not associated with any account',
                })
            }
        } catch (error) {
            console.error('Error verifying email:', error)
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Something went wrong. Please try again.',
            })
        } finally {
            setLoading(false)
        }
    }

    const handleBackToLogin = () => {
        router.back()
    }

    return (
        <>
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Back Button */}
                    <TouchableOpacity onPress={handleBackToLogin} style={styles.backButton}>
                        <Feather name="arrow-left" size={24} color="#111827" />
                    </TouchableOpacity>

                    {/* Header Section */}
                    <View style={styles.headerSection}>
                        <View style={styles.iconWrapper}>
                            <Feather name="mail" size={40} color="#3B82F6" />
                        </View>
                        <Text style={styles.title}>
                            {emailSent ? 'Check Your Email' : 'Forgot Password?'}
                        </Text>
                        <Text style={styles.subtitle}>
                            {emailSent
                                ? 'We have sent password reset instructions to your email address'
                                : 'Enter your email address and we will send you a link to reset your password'}
                        </Text>
                    </View>

                    {!emailSent ? (
                        <>
                            <View style={styles.inputSection}>
                                <Text style={styles.label}>Email Address</Text>
                                <View style={styles.inputContainer}>
                                    <Feather name="mail" size={18} color="#9CA3AF" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.textInput}
                                        placeholder="Enter your email"
                                        placeholderTextColor="#D1D5DB"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        editable={!loading}
                                    />
                                </View>
                            </View>
                            <TouchableOpacity
                                onPress={handleVerifyEmail}
                                style={[styles.sendButton, loading && styles.sendButtonDisabled]}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#FFFFFF" size="small" />
                                ) : (
                                    <>
                                        <Feather name="send" size={18} color="#FFFFFF" style={styles.buttonIcon} />
                                        <Text style={styles.sendButtonText}>Send Reset Request</Text>
                                    </>
                                )}
                            </TouchableOpacity>

                        </>
                    ) : (
                        <>
                            <View style={styles.successSection}>
                                <View style={styles.successIconWrapper}>
                                    <Feather name="check-circle" size={48} color="#10B981" />
                                </View>
                                <Text style={styles.successText}>Email Verified!</Text>
                                <Text style={styles.successSubtext}>
                                    Check {email} for the password reset link
                                </Text>
                            </View>
                            <TouchableOpacity
                                onPress={handleBackToLogin}
                                style={styles.backToLoginButton}
                            >
                                <Text style={styles.backToLoginText}>Back to Login</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => {
                                    setEmailSent(false)
                                    setEmail('')
                                }}
                                style={styles.resendButton}
                            >
                                <Text style={styles.resendText}>Use Different Email</Text>
                            </TouchableOpacity>
                        </>
                    )}
                    <Text style={styles.footerText}>
                        Remember your password?{' '}
                        <Text style={styles.footerLink} onPress={handleBackToLogin}>
                            Login here
                        </Text>
                    </Text>
                </ScrollView>
            </SafeAreaView>
        </>
    )
}

export default VerifyPassword

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 16,
        marginTop: 8,
    },
    headerSection: {
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 24,
        marginBottom: 32,
    },
    iconWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#DBEAFE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#111827',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
    },
    inputSection: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 10,
        paddingHorizontal: 12,
        backgroundColor: '#F9FAFB',
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 16,
        color: '#111827',
    },
    sendButton: {
        marginHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: '#3B82F6',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    sendButtonDisabled: {
        opacity: 0.6,
    },
    buttonIcon: {
        marginRight: 4,
    },
    sendButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    infoBox: {
        marginHorizontal: 20,
        marginTop: 20,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: '#CFF0F9',
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    infoIcon: {
        marginRight: 10,
        marginTop: 2,
    },
    infoText: {
        fontSize: 13,
        color: '#0369A1',
        fontWeight: '500',
        flex: 1,
    },
    successSection: {
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 40,
        marginBottom: 32,
    },
    successIconWrapper: {
        marginBottom: 16,
    },
    successText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#10B981',
        marginBottom: 8,
    },
    successSubtext: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
    },
    backToLoginButton: {
        marginHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: '#3B82F6',
        borderRadius: 10,
        alignItems: 'center',
    },
    backToLoginText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    resendButton: {
        marginHorizontal: 20,
        marginTop: 12,
        paddingVertical: 12,
        borderWidth: 1.5,
        borderColor: '#3B82F6',
        borderRadius: 10,
        alignItems: 'center',
    },
    resendText: {
        color: '#3B82F6',
        fontSize: 15,
        fontWeight: '600',
    },
    footerText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        marginTop: 24,
    },
    footerLink: {
        color: '#3B82F6',
        fontWeight: '700',
    },
})
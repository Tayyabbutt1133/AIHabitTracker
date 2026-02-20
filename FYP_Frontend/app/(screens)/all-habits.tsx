import React, { useState, useEffect, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import Habits from "@/components/Habits";
import { useFocusEffect } from "@react-navigation/native";

type Habit = {
    id: number;
    habit_name: string;
    description: string;
    frequency: string;
    askAI: string;
    AIsuggestions: string;
    userId: number;
};

const AllHabits = () => {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [loading, setLoading] = useState(true);
    const fetchHabits = async () => {
        try {
            const userId = await AsyncStorage.getItem("userId");
            if (!userId) {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: "No user found. Please login again.",
                });
                return;
            }

            const response = await fetch(`http://localhost:3000/api/user-habit/${userId}`);
            const data = await response.json();

            if (response.ok && data.habits) {
                setHabits(data.habits);
            } else {
                Toast.show({
                    type: "info",
                    text1: "No Habits",
                    text2: "No habits found for this user.",
                });
            }
        } catch (error) {
            console.error("Error fetching habits:", error);
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Failed to fetch habits. Try again later.",
            });
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {

            fetchHabits();

        }, [])
    )

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4F46E5" />
                <Text style={styles.loadingText}>Loading habits...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.headerSection}>
                <Text style={styles.headerTitle}>All Habits</Text>
                <Text style={styles.habitCount}>
                    You have {habits.length} habit(s)
                </Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
                {habits.length > 0 ? (
                    habits.map((habit, index) => (
                        <Habits key={habit.id} habit={habit} index={index} />
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No habits yet. Create one to get started!</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 24,
        paddingTop: 32,
    },
    headerSection: {
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 8,
    },
    habitCount: {
        fontSize: 14,
        color: "#4B5563",
        lineHeight: 20,
    },
    scrollView: {
        paddingHorizontal: 16,
        marginTop: 8,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
    },
    loadingText: {
        marginTop: 12,
        color: "#374151",
        fontSize: 14,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 48,
    },
    emptyText: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
    },
});

export default AllHabits;
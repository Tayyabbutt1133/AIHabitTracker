import React from 'react'
import Animated, { FadeInDown } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const Habits = ({ habit, index }: any) => {
    const router = useRouter();

    const handleNavigate = () => {
        router.push(`/(screens)/habit-details/${habit.id}`);
    };

    return (
        <Animated.View
            key={habit.id}
            entering={FadeInDown.delay(index * 100).springify()}
            style={[styles.container, { elevation: 3 }]}
        >
            {/* Header */}
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleNavigate}
                    style={styles.contentWrapper}
                >
                    <Text style={styles.habitName}>
                        {habit.habitName}
                    </Text>
                    <Text style={styles.infoText}>
                        <Text style={styles.boldText}>Frequency : </Text>{habit.frequency}
                    </Text>
                    <Text style={styles.infoText}>
                        <Text style={styles.boldText}>Status : </Text>{habit.status.charAt(0).toUpperCase() + habit.status.slice(1)}
                    </Text>
                </TouchableOpacity>
                <Feather name="chevron-right" size={22} color="#6B7280" />
            </View>

            {/* Description */}
            {habit.description ? (
                <Text style={styles.descriptionText}>
                    <Text style={styles.boldText}>Description : </Text>{habit.description}
                </Text>
            ) : null}

            {/* AI Suggestion */}
            {habit.aiSuggestion ? (
                <View style={styles.aiSuggestionContainer}>
                    <Text style={styles.aiSuggestionTitle}>
                        💡 AI Suggestion
                    </Text>
                    <Text style={styles.aiSuggestionText}>
                        {habit.aiSuggestion}
                    </Text>
                </View>
            ) : null}
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FFFFFF",
        marginBottom: 16,
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: "#F3F4F6",
    },
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    contentWrapper: {
        flex: 1,
        paddingRight: 16,
    },
    habitName: {
        fontSize: 18,
        fontWeight: "600",
        color: "#1F2937",
    },
    infoText: {
        color: "#6B7280",
        fontSize: 13,
        marginTop: 4,
        lineHeight: 18,
    },
    boldText: {
        fontWeight: "700",
    },
    descriptionText: {
        color: "#4B5563",
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 12,
    },
    aiSuggestionContainer: {
        backgroundColor: "#EEF2FF",
        borderWidth: 1,
        borderColor: "#E0E7FF",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
        marginTop: 4,
    },
    aiSuggestionTitle: {
        color: "#4F46E5",
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 6,
    },
    aiSuggestionText: {
        color: "#111827",
        fontSize: 13,
        lineHeight: 20,
    },
});

export default Habits;
import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, FlatList } from 'react-native'
import { Feather } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ScrollView } from 'react-native'

const AISuggestions = () => {
    const [aisuggestions, setAISuggestions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const fetchAISuggestion = async () => {
        try {
            setIsLoading(true);
            setHasError(false);
            const userId = await AsyncStorage.getItem('userId');
            const response = await fetch(`http://localhost:3000/api/all-aisuggestions/${userId}`)
            const data = await response.json();
            if (response.ok) {
                setAISuggestions(data.suggestions);
            } else {
                setHasError(true);
            }
        } catch (error) {
            console.error("Error fetching AI suggestions:", error);
            setHasError(true);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchAISuggestion();
    }, []);

    return (
        <View style={styles.mainContainer}>

            <View style={styles.headerContainer}>
                <View style={styles.headerContent}>
                    <Feather name="zap" size={20} color="#FACC15" />
                    <Text style={styles.headerTitle}>AI Suggestions</Text>
                </View>
            </View>

            {isLoading ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Loading AI suggestions...</Text>
                </View>
            ) : aisuggestions.length > 0 ? (
                <ScrollView
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={true}
                    style={styles.listContainer}
                >
                    {aisuggestions.map((item: any, index: number) => (
                        <View key={index} style={styles.suggestionCard}>
                            <Text style={styles.suggestionNumber}>Suggestion {index + 1}</Text>
                            <Text style={styles.suggestionText}>{item.aiSuggestion}</Text>
                        </View>
                    ))}
                </ScrollView>
            ) : (
                <View style={styles.emptyContainer}>
                    <Feather name="inbox" size={32} color="#D1D5DB" style={styles.emptyIcon} />
                    <Text style={styles.emptyText}>No data found</Text>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 24,
        paddingTop: 24,
        marginTop: 16,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        flex: 1,
    },
    headerContainer: {
        marginBottom: 12,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    headerTitle: {
        marginLeft: 8,
        fontSize: 18,
        fontWeight: "600",
        color: "#1F2937",
    },
    listContainer: {
        maxHeight: 450, // scrolling area height
    },
    suggestionCard: {
        backgroundColor: "#FFFFFF",
        marginTop: 16,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        borderWidth: 1,
        borderColor: "#F3F4F6",
        elevation: 1,
    },
    suggestionNumber: {
        color: "#1F2937",
        fontWeight: "600",
        marginBottom: 8,
        fontSize: 14,
    },
    suggestionText: {
        color: "#4B5563",
        lineHeight: 22,
        fontSize: 14,
    },
    emptyContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
    },
    emptyIcon: {
        marginBottom: 12,
    },
    emptyText: {
        color: "#9CA3AF",
        fontStyle: "italic",
        fontSize: 14,
    }
});

export default AISuggestions;
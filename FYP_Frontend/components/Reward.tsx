import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { Feather } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Reward = () => {

    const [reward, setReward] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const getRewardDatabyUser = async () => {
        try {
            setIsLoading(true);
            const userId = await AsyncStorage.getItem('userId');

            if (!userId) {
                console.log("No user id found");
                setIsLoading(false);
                return;
            }

            const res = await fetch(`http://localhost:3000/api/get-reward/${userId}`);
            const json = await res.json();

            if (res.ok && json.data) {
                setReward(json.data);
            } else {
                setReward(null);
            }
        } catch (error) {
            console.log("Error fetching reward:", error);
            setReward(null);
        } finally {
            setIsLoading(false);
        }
    };


    useFocusEffect(
        useCallback(() => {

            getRewardDatabyUser();

        }, [])
    )

    return (
        <View>
            <View style={styles.rewardsCard}>
                <View style={styles.rewardsHeader}>
                    <Feather name="award" size={20} color="#10B981" />
                    <Text style={styles.rewardsTitle}>Rewards</Text>
                </View>

                {/* If reward data exists – display it */}
                {isLoading ? (
                    <Text style={styles.rewardsText}>
                        Loading reward...
                    </Text>
                ) : reward ? (
                    <>
                        <Text style={styles.rewardsText}>
                            Badge: {reward.name} {reward.emoji}
                        </Text>
                        <Text style={styles.rewardsText}>
                            Points: {reward.points}
                        </Text>
                        <Text style={styles.rewardsText}>
                            Level: {reward.level}
                        </Text>
                        <Text style={styles.rewardsText}>
                            Description: {reward.description}
                        </Text>
                    </>
                ) : (
                    <Text style={styles.rewardsText}>
                        No reward data found
                    </Text>
                )}
            </View>
        </View>
    );
};

export default Reward;
const styles = StyleSheet.create({
    rewardsCard: {
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 24,
        paddingVertical: 24,
        marginTop: 16,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 24,
    },
    rewardsHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    rewardsTitle: {
        marginLeft: 8,
        fontSize: 18,
        fontWeight: "600",
        color: "#1F2937",
    },
    rewardsText: {
        color: "#4B5563",
        fontSize: 14,
        marginTop: 4,
    },
})
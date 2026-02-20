import React, { useEffect, useState, useCallback } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import AISuggestions from "../(screens)/ai-suggestions";
import AddHabitBtn from "@/components/AddHabit-btn";
import AllHabitsBtn from "@/components/Allhabits-btn";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Reward from "@/components/Reward";

export default function Dashboard() {
  const router = useRouter();
  const [userID, setUserId] = useState<any>();
  const [habitStats, setHabitStats] = useState<any>(null);



  const handleProgressPress = () => {
    router.push("/(tabs)/progress");
  };
  const fetchHabitCounts = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");

      if (!userId) return;

      const res = await fetch(`http://localhost:3000/api/habit-counts/${userId}`);
      const data = await res.json();

      if (data.habitData && data.habitData.length > 0) {
        setHabitStats(data.habitData[0]);
      }
    } catch (error) {
      console.log("Error fetching habit stats:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {

      fetchHabitCounts();

    }, [])
  )

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={["#4F46E5", "#6366F1"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientHeader}
        >
          <Text style={styles.headerTitle}>
            Welcome Back
          </Text>
          <Text style={styles.headerSubtitle}>
            Stay consistent. Small steps build big habits.
          </Text>
        </LinearGradient>

        <View style={styles.contentContainer}>
          {/* Habits Ecosystem */}
          <View style={styles.ecosystemCard}>
            <Text style={styles.sectionTitle}>
              Habits Ecosystem
            </Text>
            <View style={styles.buttonRow}>
              <AllHabitsBtn />
              <AddHabitBtn />
            </View>
          </View>

          {/* AI Suggestions */}
          <AISuggestions />

          {/* Your Progress */}
          <TouchableOpacity
            onPress={handleProgressPress}
            style={styles.progressCard}
            activeOpacity={0.9}
          >
            <View style={styles.progressContent}>
              <View>
                <Text style={styles.progressTitle}>Your Progress</Text>

                <Text style={styles.progressSubtext}>
                  Completed: {habitStats?.completedHabits ?? 0}
                </Text>

                <Text style={styles.progressSubtext}>
                  Pending: {habitStats?.pendinghabits ?? 0}
                </Text>

                <Text style={styles.progressSubtext}>
                  Skipped: {habitStats?.skippedhabits ?? 0}
                </Text>

                <Text style={styles.progressSubtext}>
                  Completion: {habitStats?.overall ?? 0}%
                </Text>
              </View>

              <Feather name="bar-chart-2" size={28} color="#4F46E5" />
            </View>
          </TouchableOpacity>


          {/* Rewards */}
          <Reward />

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  gradientHeader: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    color: "#FFFFFF",
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },
  contentContainer: {
    paddingHorizontal: 24,
    marginTop: 24,
    paddingBottom: 20,
  },
  ecosystemCard: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressCard: {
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
  },
  progressContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  progressSubtext: {
    color: "#4B5563",
    marginTop: 4,
    fontSize: 14,
  },
});
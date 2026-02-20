import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { PieChart, BarChart } from "react-native-gifted-charts";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const ProgressScreen = () => {
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);


  const fetchProgress = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      const res = await axios.get(`http://localhost:3000/api/habits-progress/${userId}`);
      console.log("Response from Progress API:", res.data);
      setProgressData(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching progress:", error);
      setError("Failed to load progress data");
      setLoading(false);
    }
  };


  useFocusEffect(
    useCallback(() => {

      fetchProgress();

    }, [])
  )



  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  if (error || !progressData) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || "No data available"}</Text>
      </View>
    );
  }

  const { statusCount, overallProgress, suggestion } = progressData;

  if (!statusCount) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Invalid data format</Text>
      </View>
    );
  }

  const pieData = [
    {
      value: Number(statusCount.completedhabits) || 0,
      color: "#4CAF50",
      label: "Completed",
    },
    {
      value: Number(statusCount.pendinghabits) || 0,
      color: "#FF9800",
      label: "Pending",
    },
    {
      value: Number(statusCount.skippedhabits) || 0,
      color: "#F44336",
      label: "Skipped",
    },
  ];

  const barData = [
    {
      value: Number(overallProgress) || 0,
      label: "Progress",
      frontColor: "#007AFF",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.mainHeading}>Your Overall Progress</Text>
      <View style={styles.card}>
        <Text style={styles.heading}>Habit Status Distribution</Text>
        <View style={styles.chartWrapper}>
          <PieChart
            data={pieData}
            donut
            focusOnPress
            showText
            textSize={12}
            innerCircleColor="#FFF"
            innerRadius={40}
          />
        </View>
        <View style={styles.legendContainer}>
          {pieData.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: item.color }]} />
              <Text style={styles.legendText}>
                {item.label}: {item.value}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.heading}>Overall Progress</Text>
        <View style={styles.chartWrapper}>
          <BarChart
            data={barData}
            barWidth={60}
            isAnimated
            animationDuration={800}
            yAxisLabelPrefix=""
            yAxisLabelSuffix="%"
            maxValue={100}
            noOfSections={5}
            hideOrigin={false}
          />
        </View>
        <Text style={styles.percentText}>{Number(overallProgress) || 0}%</Text>
      </View>
      <View style={styles.suggestionCard}>
        <Text style={styles.heading}>Area of Improvements(Suggestions)</Text>
        <Text style={styles.suggestionText}>
          {suggestion || "No suggestions available"}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 14,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
  },
  mainHeading: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
    color: "#333",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  chartWrapper: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#222",
  },
  legendContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  legendText: {
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
  },
  percentText: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: "700",
    color: "#007AFF",
    textAlign: "center",
  },
  suggestionCard: {
    backgroundColor: "#FFFBEA",
    padding: 18,
    borderRadius: 12,
    marginBottom: 40,
  },
  suggestionText: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 22,
    color: "#555",
  },
  errorText: {
    fontSize: 16,
    color: "#F44336",
    textAlign: "center",
  },
});

export default ProgressScreen;
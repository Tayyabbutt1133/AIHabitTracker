import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";


export default function AddHabit() {
  const [habitName, setHabitName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("");
  const [askAI, setAskAI] = useState(""); // user input for AI suggestion
  const [loading, setLoading] = useState(false);

  const router = useRouter();


  const saveNotificationOnAddingHabit = async (payload: any) => {
    const { Id, habitName } = payload;
    const data = {
      Id,
      habitName
    }
    const response = await fetch('http://localhost:3000/api/notify-newhabit', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
    const webservicedata = await response.json();
    console.log("Saved Notification on new habit data : ", webservicedata);
  }




  const handleSaveHabit = async () => {
    if (!habitName || !frequency) {
      Toast.show({
        type: "error",
        text1: "Validation Error",
        text2: "Please enter habit name and frequency.",
      });
      return;
    }

    setLoading(true);

    try {
      const userId = await AsyncStorage.getItem("userId");
      if (!userId) {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "User not found. Please log in again.",
        });
        setLoading(false);
        return;
      }

      const payload = {
        habitName,
        description,
        frequency,
        Id: parseInt(userId),
        askAI, // backend uses this to generate aiSuggestion
      };

      const response = await fetch(`http://localhost:3000/api/post-habit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        Toast.show({
          type: "success",
          text1: "Success",
          text2: "Habit added successfully!",
        });
        // clear form
        setHabitName("");
        setDescription("");
        setFrequency("");
        setAskAI("");
        await saveNotificationOnAddingHabit(payload);
        router.push("/(screens)/all-habits");
      } else {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: data.message || "Something went wrong",
        });
      }
    } catch (error) {
      console.error(error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Failed to connect to server.",
      });
    } finally {
      setLoading(false);
    }
  };








  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40 }}
        showsVerticalScrollIndicator={true}
        keyboardShouldPersistTaps="handled" // allows tapping outside to dismiss keyboard
      >
        {/* Header */}
        <Text style={styles.headerTitle}>Add New Habit</Text>
        <Text style={styles.headerSubtitle}>Create a new habit and start tracking 🚀</Text>

        {/* Habit Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Habit Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Morning Exercise"
            placeholderTextColor="#9CA3AF"
            value={habitName}
            onChangeText={setHabitName}
          />
        </View>

        {/* Description */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Short description (optional)"
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
            value={description}
            onChangeText={setDescription}
          />
        </View>

        {/* Frequency */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Frequency</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. daily, weekly"
            placeholderTextColor="#9CA3AF"
            value={frequency}
            onChangeText={setFrequency}
          />
        </View>

        {/* AI Suggestion Input */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>AI Suggestion Context</Text>
          <TextInput
            style={styles.input}
            placeholder="Provide context for AI suggestion"
            placeholderTextColor="#9CA3AF"
            value={askAI}
            onChangeText={setAskAI}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSaveHabit}
          disabled={loading}
          style={styles.saveButton}
          activeOpacity={0.9}
        >
          <View style={styles.buttonContent}>
            <Feather name="check" size={20} color="white" />
            <Text style={styles.saveButtonText}>{loading ? "Saving..." : "Save Habit"}</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  scrollContent: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40 },
  headerTitle: { fontSize: 32, fontWeight: "800", color: "#111827", marginBottom: 8 },
  headerSubtitle: { fontSize: 16, color: "#4B5563", marginBottom: 32, lineHeight: 24 },
  formGroup: { marginBottom: 24 },
  label: { fontSize: 16, fontWeight: "600", color: "#374151", marginBottom: 8 },
  input: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, color: "#111827" },
  textArea: { height: 90, textAlignVertical: "top" },
  saveButton: { backgroundColor: "#4F46E5", borderRadius: 12, paddingVertical: 16, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 4 },
  buttonContent: { flexDirection: "row", alignItems: "center" },
  saveButtonText: { color: "#FFFFFF", fontWeight: "600", fontSize: 18, marginLeft: 8 },
});

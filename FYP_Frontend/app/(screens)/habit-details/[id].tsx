import { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Toast from "react-native-toast-message";
import DeleteHabitModal from "@/components/DeleteHabitModal";
import EditHabitModal from "@/components/EditHabitModal";

export default function HabitDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [habit, setHabit] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const fetchHabitDetail = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/habit-detail/${id}`);
        const data = await res.json();
        setHabit(data.data);
      } catch (error) {
        console.error("Error fetching habit:", error);
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "Failed to load habit details.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHabitDetail();
  }, [id]);

  // Handlers
  const handleEdit = () => setShowEditModal(true);
  const handleDelete = () => setShowDeleteModal(true);

  const confirmDelete = async (habitId: number) => {
    try {
      const res = await fetch(`http://localhost:3000/api/delete-habit/${habitId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      console.log("Response from delete API : ", data);
      if (res.ok) {
        Toast.show({
          type: "success",
          text1: "Deleted",
          text2: "Habit deleted successfully!",
        });
        router.push("/(tabs)/dashboard");
      } else {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "Failed to delete habit.",
        });
      }
    } catch (error) {
      console.error("Error deleting habit:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Something went wrong.",
      });
    } finally {
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading habit details...</Text>
      </View>
    );
  }

  if (!habit) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No habit found!</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.mainCard}>
        <Text style={styles.habitTitle}>
          {habit.habitName}
        </Text>
        <Text style={styles.description}>{habit.description}</Text>

        {/* Frequency */}
        <View style={styles.frequencyCard}>
          <Text style={styles.frequencyLabel}>Frequency</Text>
          <Text style={styles.frequencyValue}>{habit.frequency}</Text>
        </View>

        {/* Status */}
        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>Status</Text>
          <Text style={styles.statusValue}>
            {habit.status.charAt(0).toUpperCase() + habit.status.slice(1)}
          </Text>
          </View>

          {/* Ask AI */}
          <View style={styles.askAICard}>
            <Text style={styles.askAILabel}>Ask AI</Text>
            <Text style={styles.askAIValue}>{habit.askAI}</Text>
          </View>

          {/* AI Suggestions */}
          <View style={styles.suggestionsCard}>
            <Text style={styles.suggestionsLabel}>AI Suggestions</Text>
            <Text style={styles.suggestionsValue}>{habit.aiSuggestion}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={handleEdit}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDelete}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>

        <EditHabitModal
          visible={showEditModal}
          onClose={() => setShowEditModal(false)}
          habit={habit}
          onSave={(updated: any) => {
            setHabit(updated);
            Toast.show({
              type: "success",
              text1: "Success",
              text2: "Habit updated!",
            });
          }}
        />

        <DeleteHabitModal
          visible={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => confirmDelete(habit.id)}
          habitName={habit.habit_name}
        />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  mainCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 20,
  },
  habitTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 16,
    lineHeight: 20,
  },
  frequencyCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  frequencyLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E40AF",
    marginBottom: 4,
  },
  frequencyValue: {
    fontSize: 14,
    color: "#111827",
  },
  statusCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E40AF",
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 14,
    color: "#111827",
  },
  askAICard: {
    backgroundColor: "#FEFCE8",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  askAILabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#854D0E",
    marginBottom: 4,
  },
  askAIValue: {
    fontSize: 14,
    color: "#111827",
  },
  suggestionsCard: {
    backgroundColor: "#F0FDF4",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
  },
  suggestionsLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#166534",
    marginBottom: 4,
  },
  suggestionsValue: {
    fontSize: 14,
    color: "#111827",
    lineHeight: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#EF4444",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  loadingText: {
    color: "#4B5563",
    marginTop: 8,
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  emptyText: {
    color: "#374151",
    fontSize: 18,
  },
});
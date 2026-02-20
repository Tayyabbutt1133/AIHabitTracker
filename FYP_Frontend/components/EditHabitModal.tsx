import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useEffect } from "react";
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import Toast from "react-native-toast-message";

const EditHabitModal = ({ visible, habit, onClose, onSave }: any) => {
    const [formData, setFormData] = useState({
        ...habit,
        status: habit?.status || "pending",
    });

    const [confirming, setConfirming] = useState(false);
    const [loading, setLoading] = useState(false);

    // Update formData whenever habit changes (useful when modal opens)
    useEffect(() => {
        if (habit) {
            setFormData({ ...habit, status: habit?.status || "pending" });
        }
    }, [habit]);


    const saveNotificationOnupdatingStatus = async () => {

        const { status, habitName } = formData;
        const Id = await AsyncStorage.getItem("userId");
        const data = {
            Id,
            status,
            habitName
        }
        const response = await fetch('http://localhost:3000/api/notify-habitstatus', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
    }



    const handleChange = (key: string, value: string) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleSave = async () => {
        if (!confirming) return setConfirming(true);

        try {
            setLoading(true);
            const response = await fetch(
                `http://192.168.18.6:3000/api/update-habit/${habit.id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();
            console.log("Update API response:", data);

            if (data.success) {
                Toast.show({
                    type: "success",
                    text1: "Success",
                    text2: "Habit updated successfully!",
                });
                onSave(formData);
                await saveNotificationOnupdatingStatus(); // call trigger to save notification
                onClose();
            } else {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: "Failed to update habit.",
                });
            }
        } catch (error) {
            console.error("Error updating habit:", error);
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Something went wrong while updating habit.",
            });
        } finally {
            setLoading(false);
            setConfirming(false);
        }
    };

    if (!visible) return null;

    const isPending = formData.status === "pending";
    const isCompleted = formData.status === "completed";
    const isSkipped = formData.status === "skipped";

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Edit Habit</Text>

                    {/* Habit Name */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Name</Text>
                        <TextInput
                            placeholder="Enter habit name"
                            value={formData.habitName}
                            onChangeText={(text) => handleChange("habit_name", text)}
                            style={styles.input}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Description */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Description</Text>
                        <TextInput
                            placeholder="Description"
                            value={formData.description}
                            onChangeText={(text) => handleChange("description", text)}
                            multiline
                            style={[styles.input, styles.textArea]}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Frequency */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Frequency</Text>
                        <TextInput
                            placeholder="Frequency"
                            value={formData.frequency}
                            onChangeText={(text) => handleChange("frequency", text)}
                            style={styles.input}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Status Selection */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Status</Text>
                        <View style={styles.statusContainer}>
                            <TouchableOpacity
                                onPress={() => handleChange("status", "pending")}
                                style={[
                                    styles.statusButton,
                                    isPending && styles.statusButtonPendingActive,
                                    !isPending && styles.statusButtonInactive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusButtonText,
                                        isPending && styles.statusButtonTextPending,
                                        !isPending && styles.statusButtonTextInactive,
                                    ]}
                                >
                                    Pending
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => handleChange("status", "completed")}
                                style={[
                                    styles.statusButton,
                                    isCompleted && styles.statusButtonCompletedActive,
                                    !isCompleted && styles.statusButtonInactive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusButtonText,
                                        isCompleted && styles.statusButtonTextCompleted,
                                        !isCompleted && styles.statusButtonTextInactive,
                                    ]}
                                >
                                    Completed
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => handleChange("status", "skipped")}
                                style={[
                                    styles.statusButton,
                                    isSkipped && styles.statusButtonCompletedActive,
                                    !isSkipped && styles.statusButtonInactive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusButtonText,
                                        isCompleted && styles.statusButtonTextCompleted,
                                        !isCompleted && styles.statusButtonTextInactive,
                                    ]}
                                >
                                    Skipped
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Ask AI */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Ask any new Suggestion from AI</Text>
                        <TextInput
                            placeholder="Ask AI"
                            value={formData.askAI}
                            onChangeText={(text) => handleChange("askAI", text)}
                            style={styles.input}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            onPress={onClose}
                            disabled={loading}
                            style={styles.cancelButton}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleSave}
                            disabled={loading}
                            style={styles.saveButton}
                        >
                            <Text style={styles.saveButtonText}>
                                {loading ? "Saving..." : confirming ? "Yes, Save" : "Save"}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {confirming && (
                        <Text style={styles.confirmText}>
                            Are you sure you want to save changes?
                        </Text>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    modalContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        width: "100%",
        maxWidth: 320,
        paddingHorizontal: 24,
        paddingVertical: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 16,
        textAlign: "center",
    },
    formGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "500",
        color: "#374151",
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: "#111827",
    },
    textArea: {
        height: 80,
        textAlignVertical: "top",
    },
    statusContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 8,
    },
    statusButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
    },
    statusButtonPendingActive: {
        backgroundColor: "#FEF3C7",
        borderColor: "#FBBF24",
    },
    statusButtonCompletedActive: {
        backgroundColor: "#DCFCE7",
        borderColor: "#22C55E",
    },
    statusButtonInactive: {
        backgroundColor: "#F3F4F6",
        borderColor: "#D1D5DB",
    },
    statusButtonText: {
        fontWeight: "600",
        fontSize: 14,
    },
    statusButtonTextPending: {
        color: "#B45309",
    },
    statusButtonTextCompleted: {
        color: "#166534",
    },
    statusButtonTextInactive: {
        color: "#1F2937",
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 8,
        marginTop: 24,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: "#E5E7EB",
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
    },
    cancelButtonText: {
        color: "#1F2937",
        fontWeight: "600",
        fontSize: 14,
    },
    saveButton: {
        flex: 1,
        backgroundColor: "#2563EB",
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
    },
    saveButtonText: {
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: 14,
    },
    confirmText: {
        textAlign: "center",
        color: "#6B7280",
        marginTop: 12,
        fontSize: 13,
    },
});

export default EditHabitModal;
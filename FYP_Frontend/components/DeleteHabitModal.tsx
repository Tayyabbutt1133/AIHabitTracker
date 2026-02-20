import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";

const DeleteHabitModal = ({ visible, onClose, habitName, onConfirm }: any) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!visible) return null;

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>
                        Delete Habit
                    </Text>

                    <Text style={styles.modalMessage}>
                        Are you sure you want to delete{" "}
                        <Text style={styles.habitNameText}>
                            {habitName || "this habit"}?
                        </Text>
                    </Text>

                    {error ? (
                        <Text style={styles.errorText}>{error}</Text>
                    ) : null}

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            onPress={onClose}
                            disabled={loading}
                            style={styles.cancelButton}
                        >
                            <Text style={styles.cancelButtonText}>No</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => onConfirm()}
                            disabled={loading}
                            style={styles.deleteButton}
                        >
                            {loading ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.deleteButtonText}>Yes, Delete</Text>
                            )}
                        </TouchableOpacity>
                    </View>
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
        paddingHorizontal: 24,
        paddingVertical: 24,
        width: "100%",
        maxWidth: 320,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#1F2937",
        marginBottom: 12,
        textAlign: "center",
    },
    modalMessage: {
        fontSize: 14,
        color: "#4B5563",
        marginBottom: 24,
        textAlign: "center",
        lineHeight: 20,
    },
    habitNameText: {
        fontWeight: "600",
        color: "#EF4444",
    },
    errorText: {
        color: "#EF4444",
        textAlign: "center",
        marginBottom: 12,
        fontSize: 14,
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 16,
    },
    cancelButton: {
        backgroundColor: "#E5E7EB",
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 12,
    },
    cancelButtonText: {
        color: "#1F2937",
        fontWeight: "500",
        fontSize: 14,
    },
    deleteButton: {
        backgroundColor: "#EF4444",
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 12,
        minWidth: 100,
        alignItems: "center",
        justifyContent: "center",
    },
    deleteButtonText: {
        color: "#FFFFFF",
        fontWeight: "500",
        fontSize: 14,
    },
});

export default DeleteHabitModal;
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, StyleSheet, Text } from "react-native";

const AllHabitsBtn = () => {
    const router = useRouter();

    return (
        <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push("/(screens)/all-habits")}
            activeOpacity={0.9}
        >
            <Feather name="list" size={18} color="white" />
            <Text style={styles.buttonText}>All Habits</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        flex: 1,
        backgroundColor: "#4F46E5",
        paddingVertical: 12,
        marginRight: 8,
        borderRadius: 12,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
    },
    buttonText: {
        color: "#FFFFFF",
        fontWeight: "600",
        marginLeft: 8,
        fontSize: 16,
    },
});

export default AllHabitsBtn;
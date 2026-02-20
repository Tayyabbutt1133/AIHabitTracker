import { View, Text, StyleSheet } from "react-native";

const FeatureCard = ({ title, desc }: { title: any; desc: any }) => (
    <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{desc}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#F9FAFB",
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        color: "#1F2937",
    },
    description: {
        fontSize: 14,
        color: "#4B5563",
        marginTop: 4,
        lineHeight: 20,
    },
});

export default FeatureCard;
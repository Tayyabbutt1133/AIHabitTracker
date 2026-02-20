import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    const fetchNotifications = async () => {
        try {
            const id = await AsyncStorage.getItem("userId");
            const res = await fetch(`http://localhost:3000/api/get-notifications/${id}}`);
            const json = await res.json();
            setNotifications(json.data); 
        } catch (err) {
            setError('Failed to load notifications.');
            console.log(err);
        } finally {
            setLoading(false);
        }
    };


    useFocusEffect(
        useCallback(() => {
            fetchNotifications();
        }, [])
    )
    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Loading notifications...</Text>
            </View>
        );
    }
    if (error) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }
    const renderNotification = ({ item }: any) => (
        <View style={styles.card}>
            <Text style={styles.title}>{item.notificationtriggername.toUpperCase()}</Text>
            <Text style={styles.message}>{item.notificationtriggermessage}</Text>
            <Text style={styles.time}>
                {new Date(item.notifyAt).toLocaleString()}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={notifications}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={renderNotification}
            />
        </View>
    );
};

export default Notifications;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#F5F5F5',
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 14,
        color: '#555',
    },
    errorText: {
        fontSize: 14,
        color: 'red',
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 3,
    },
    title: {
        fontWeight: '700',
        fontSize: 14,
        marginBottom: 6,
    },
    message: {
        fontSize: 13,
        color: '#333',
        marginBottom: 8,
    },
    time: {
        fontSize: 11,
        color: '#666',
    },
});

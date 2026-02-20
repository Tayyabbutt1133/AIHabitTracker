import React from 'react'
import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { Feather } from '@expo/vector-icons'

const AddHabitBtn = () => {
    const router = useRouter()

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/(screens)/add-habit')}
            activeOpacity={0.9}
        >
            <Feather name="plus-circle" size={18} color="white" />
            <Text style={styles.buttonText}>Add Habit</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        flex: 1,
        backgroundColor: '#10B981',
        paddingVertical: 12,
        marginLeft: 8,
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        marginLeft: 8,
        fontSize: 16,
    },
})

export default AddHabitBtn
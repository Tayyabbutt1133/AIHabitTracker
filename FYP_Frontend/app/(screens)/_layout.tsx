import { Stack } from 'expo-router';

export default function ScreenLayout() {
    return (
        <Stack
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="habit-details/[id]" />
            <Stack.Screen name="add-habit" />
            <Stack.Screen name="ai-suggestions" />
            <Stack.Screen name="all-habits" />
            <Stack.Screen name="rewards" />
            <Stack.Screen name='verify-password' />
        </Stack>
    );
}
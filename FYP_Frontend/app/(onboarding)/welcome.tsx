import { Text, View, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient'
import { Feather } from '@expo/vector-icons'

export default function Welcome() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={["#EEF2FF", "#FFFFFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientHeader}
      >
        <Text style={styles.mainTitle}>Welcome</Text>
        <Text style={styles.subtitle}>
          Build healthy, productive habits with{" "}
          <Text style={styles.highlightText}>
            AI-powered personalization
          </Text>
          .
        </Text>
        <Text style={styles.quoteText}>
          "Small steps every day lead to big transformations."
        </Text>
      </LinearGradient>

      <View style={styles.featuresContainer}>
        <FeatureCard
          title="AI Habit Suggestions"
          desc="Get personalized habits tailored to your lifestyle."
        />
        <FeatureCard
          title="Seamless Tracking"
          desc="Track exercise, hydration, reading, meditation & more in real-time."
        />
        <FeatureCard
          title="Progress Insights"
          desc="Visualize your journey with charts, graphs, and calendars."
        />
        <FeatureCard
          title="Stay Motivated"
          desc="Smart reminders & rewards to keep you on track."
        />
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          onPress={() => router.push('/(onboarding)/login')}
          style={styles.primaryButtonWrapper}
        >
          <LinearGradient
            colors={["#6366F1", "#4338CA"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
            <Feather
              name="arrow-right"
              size={20}
              color="white"
              style={styles.arrowIcon}
            />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => router.push('/(onboarding)/signup')}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>Create an Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <View style={styles.featureCard}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gradientHeader: {
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 18,
    color: '#374151',
    marginTop: 8,
    lineHeight: 26,
  },
  highlightText: {
    fontWeight: '600',
    color: '#4F46E5',
  },
  quoteText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 12,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  featuresContainer: {
    paddingHorizontal: 24,
    marginTop: 32,
    gap: 24,
  },
  featureCard: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  featureDesc: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 8,
    lineHeight: 20,
  },
  buttonsContainer: {
    paddingHorizontal: 24,
    marginTop: 48,
    marginBottom: 40,
    gap: 16,
  },
  primaryButtonWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  primaryButton: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  arrowIcon: {
    marginLeft: 8,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 16,
    borderRadius: 16,
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
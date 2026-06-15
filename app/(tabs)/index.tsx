import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#4F46E5', '#7C3AED']}
      style={styles.container}
    >
      <Text style={styles.logo}>Aurora</Text>

      <Text style={styles.subtitle}>
        Your AI Health Companion
      </Text>

      <Text style={styles.description}>
        Track hydration, sleep, habits and improve your health with AI-powered insights.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/dashboard' as any)}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 20,
    color: '#FFFFFF',
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  buttonText: {
    color: '#4F46E5',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
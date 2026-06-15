import { router } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Good Evening 👋</Text>
      <Text style={styles.subheading}>Welcome back to Aurora</Text>

      {/* Health Score */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Health Score</Text>
        <Text style={styles.scoreValue}>82</Text>
        <Text style={styles.scoreText}>Excellent Progress</Text>
      </View>

      {/* AI Insight */}
      <View style={styles.insightCard}>
        <Text style={styles.insightTitle}>🤖 AI Insight</Text>
        <Text style={styles.insightText}>
          You slept 6.5 hours yesterday. Try sleeping 30 minutes earlier
          tonight to improve recovery and energy levels.
        </Text>
      </View>

      {/* AI Assistant */}
      <TouchableOpacity
        style={styles.aiCard}
        onPress={() => router.push('/voice')}
      >
        <Text style={styles.cardTitle}>🎙 AI Assistant</Text>
        <Text style={styles.cardValue}>Aurora Voice</Text>
        <Text style={styles.cardSub}>Tap to Talk</Text>
      </TouchableOpacity>

      {/* Row 1 */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.smallCard}
          onPress={() => router.push('/hydration')}
        >
          <Text style={styles.cardTitle}>💧 Hydration</Text>
          <Text style={styles.cardValue}>5 / 8</Text>
          <Text style={styles.cardSub}>Glasses</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallCard}
          onPress={() => router.push('/sleep')}
        >
          <Text style={styles.cardTitle}>😴 Sleep</Text>
          <Text style={styles.cardValue}>6.5</Text>
          <Text style={styles.cardSub}>Hours</Text>
        </TouchableOpacity>
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.smallCard}
          onPress={() => router.push('/habits')}
        >
          <Text style={styles.cardTitle}>🏃 Habits</Text>
          <Text style={styles.cardValue}>3 / 4</Text>
          <Text style={styles.cardSub}>Completed</Text>
        </TouchableOpacity>

        <View style={styles.smallCard}>
          <Text style={styles.cardTitle}>🔥 Streak</Text>
          <Text style={styles.cardValue}>5</Text>
          <Text style={styles.cardSub}>Days</Text>
        </View>
      </View>

      {/* Goal */}
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>🎯 Today's Goal</Text>
        <Text style={styles.goalText}>
          Drink 3 more glasses of water and complete 1 remaining habit.
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Aurora Health Companion 💜
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 50,
    color: '#111827',
  },

  subheading: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 20,
  },

  scoreCard: {
    backgroundColor: '#4F46E5',
    borderRadius: 20,
    padding: 24,
    marginBottom: 15,
  },

  scoreLabel: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  scoreValue: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: 8,
  },

  scoreText: {
    color: '#FFFFFF',
    marginTop: 4,
  },

  insightCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
  },

  insightTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  insightText: {
    color: '#6B7280',
    lineHeight: 22,
  },

  aiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  smallCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '48%',
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  cardValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginTop: 10,
  },

  cardSub: {
    color: '#6B7280',
    marginTop: 5,
  },

  goalCard: {
    backgroundColor: '#DCFCE7',
    borderRadius: 16,
    padding: 20,
    marginTop: 5,
  },

  goalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#065F46',
  },

  goalText: {
    color: '#065F46',
    marginTop: 8,
  },

  footer: {
    alignItems: 'center',
    marginVertical: 30,
  },

  footerText: {
    color: '#6B7280',
    fontSize: 14,
  },
});
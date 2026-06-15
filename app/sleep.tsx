import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SleepScreen() {
  const [sleep, setSleep] = useState(6.5);

  useEffect(() => {
    loadSleep();
  }, []);

  const loadSleep = async () => {
    try {
      const saved = await AsyncStorage.getItem('sleep');
      if (saved !== null) {
        setSleep(Number(saved));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addSleep = async () => {
    const newValue = Number((sleep + 0.5).toFixed(1));

    setSleep(newValue);
    await AsyncStorage.setItem('sleep', newValue.toString());
  };

  const resetSleep = async () => {
    setSleep(6.5);
    await AsyncStorage.setItem('sleep', '6.5');
  };

  const progress = (sleep / 8) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        😴 Sleep Tracker
      </Text>

      <View style={styles.card}>
        <Text style={styles.hours}>
          {sleep} Hours
        </Text>

        <Text style={styles.label}>
          Last Night's Sleep
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progress,
              { width: `${Math.min(progress, 100)}%` },
            ]}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={addSleep}
      >
        <Text style={styles.buttonText}>
          + 30 Minutes
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resetButton}
        onPress={resetSleep}
      >
        <Text style={styles.resetText}>
          Reset
        </Text>
      </TouchableOpacity>

      <Text style={styles.tip}>
        Aim for 7–8 hours of sleep daily.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
  },

  hours: {
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4F46E5',
  },

  label: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 8,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    marginTop: 20,
  },

  progress: {
    height: 12,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },

  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  resetButton: {
    backgroundColor: '#EF4444',
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
  },

  resetText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  tip: {
    marginTop: 20,
    textAlign: 'center',
    color: '#6B7280',
  },
});
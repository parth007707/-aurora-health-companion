import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HydrationScreen() {
  const [water, setWater] = useState(0);

  useEffect(() => {
    loadWater();
  }, []);

  const loadWater = async () => {
    try {
      const saved = await AsyncStorage.getItem('water');
      if (saved !== null) {
        setWater(Number(saved));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addGlass = async () => {
    const newValue = Math.min(water + 1, 8);

    setWater(newValue);
    await AsyncStorage.setItem('water', newValue.toString());
  };

  const resetWater = async () => {
    setWater(0);
    await AsyncStorage.setItem('water', '0');
  };

  const progress = (water / 8) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💧 Hydration Tracker</Text>

      <View style={styles.card}>
        <Text style={styles.count}>
          {water} / 8
        </Text>

        <Text style={styles.label}>
          Daily Water Goal
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progress,
              { width: `${progress}%` },
            ]}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={addGlass}
      >
        <Text style={styles.buttonText}>
          + Add Glass
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resetButton}
        onPress={resetWater}
      >
        <Text style={styles.resetText}>
          Reset
        </Text>
      </TouchableOpacity>

      <Text style={styles.tip}>
        Stay hydrated for better energy and focus.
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

  count: {
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4F46E5',
  },

  label: {
    textAlign: 'center',
    marginTop: 8,
    color: '#6B7280',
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
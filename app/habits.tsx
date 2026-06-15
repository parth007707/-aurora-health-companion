import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HabitsScreen() {
  const [habitInput, setHabitInput] = useState('');

  const [habits, setHabits] = useState([
    { id: 1, name: 'Drink Water', completed: false },
    { id: 2, name: 'Exercise', completed: false },
    { id: 3, name: 'Read Book', completed: false },
  ]);

  useEffect(() => {
    loadHabits();
  }, []);

  useEffect(() => {
    saveHabits();
  }, [habits]);

  const saveHabits = async () => {
    try {
      await AsyncStorage.setItem(
        'aurora_habits',
        JSON.stringify(habits)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const loadHabits = async () => {
    try {
      const data = await AsyncStorage.getItem(
        'aurora_habits'
      );

      if (data) {
        setHabits(JSON.parse(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addHabit = () => {
    if (!habitInput.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: habitInput,
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setHabitInput('');
  };

  const toggleHabit = (id: number) => {
    const updated = habits.map((habit) =>
      habit.id === id
        ? {
            ...habit,
            completed: !habit.completed,
          }
        : habit
    );

    setHabits(updated);
  };

  const resetHabits = () => {
    Alert.alert(
      'Reset Habits',
      'Are you sure you want to reset all habits?',
      [
        {
          text: 'Cancel',
        },
        {
          text: 'Reset',
          onPress: async () => {
            await AsyncStorage.removeItem(
              'aurora_habits'
            );

            setHabits([
              {
                id: 1,
                name: 'Drink Water',
                completed: false,
              },
              {
                id: 2,
                name: 'Exercise',
                completed: false,
              },
              {
                id: 3,
                name: 'Read Book',
                completed: false,
              },
            ]);
          },
        },
      ]
    );
  };

  const completedCount = habits.filter(
    (habit) => habit.completed
  ).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        🏃 Habits Tracker
      </Text>

      <View style={styles.card}>
        <Text style={styles.count}>
          {completedCount} / {habits.length}
        </Text>

        <Text style={styles.subtitle}>
          Habits Completed
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Add New Habit..."
        value={habitInput}
        onChangeText={setHabitInput}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={addHabit}
      >
        <Text style={styles.buttonText}>
          + Add Habit
        </Text>
      </TouchableOpacity>

      {habits.map((habit) => (
        <TouchableOpacity
          key={habit.id}
          style={[
            styles.habitCard,
            habit.completed &&
              styles.completedCard,
          ]}
          onPress={() =>
            toggleHabit(habit.id)
          }
        >
          <Text style={styles.habitText}>
            {habit.completed ? '✅' : '⬜'}{' '}
            {habit.name}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.resetButton}
        onPress={resetHabits}
      >
        <Text style={styles.buttonText}>
          Reset All Habits
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F8FAFC',
    flexGrow: 1,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 25,
    marginBottom: 20,
  },

  count: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4F46E5',
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 8,
  },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  habitCard: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
  },

  completedCard: {
    borderWidth: 2,
    borderColor: '#22C55E',
  },

  habitText: {
    fontSize: 16,
  },

  resetButton: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 50,
  },
});
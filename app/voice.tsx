import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { model } from '../lib/gemini';

export default function VoiceScreen() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: 'Aurora',
      text: 'Hi! I am Aurora. Ask me anything about your health.',
    },
  ]);

  const askAurora = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: 'You',
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setLoading(true);

    try {
      const prompt = `
You are Aurora, a friendly AI health coach.

Current User Data:
- Hydration: 5/8 glasses
- Sleep: 6.5 hours
- Habits: 3/4 completed

User Question:
${message}

Give short, practical, and friendly health advice.
`;

      const result = await model.generateContent(prompt);
      const response = await result.response;

      const cleanText = response
        .text()
        .replace(/#/g, '')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '');

      setMessages((prev) => [
        ...prev,
        {
          sender: 'Aurora',
          text: cleanText,
        },
      ]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: 'Aurora',
          text: 'Sorry, I could not answer that right now.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎙 Aurora AI Assistant</Text>

      <ScrollView
        style={styles.chatContainer}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.messageBox,
              msg.sender === 'You'
                ? styles.userMessage
                : styles.aiMessage,
            ]}
          >
            <Text style={styles.sender}>{msg.sender}</Text>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}

        {loading && (
          <View style={styles.aiMessage}>
            <Text style={styles.sender}>Aurora</Text>
            <Text style={styles.messageText}>
              Aurora is thinking...
            </Text>
          </View>
        )}
      </ScrollView>

      <TextInput
        style={styles.input}
        placeholder="Ask Aurora about health..."
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={askAurora}
      >
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#111827',
  },

  chatContainer: {
    flex: 1,
    marginBottom: 15,
  },

  messageBox: {
    padding: 14,
    borderRadius: 18,
    marginVertical: 6,
    maxWidth: '85%',
  },

  userMessage: {
    backgroundColor: '#4F46E5',
    alignSelf: 'flex-end',
  },

  aiMessage: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    elevation: 2,
    padding: 14,
    borderRadius: 18,
    marginVertical: 6,
    maxWidth: '85%',
  },

  sender: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#111827',
  },

  messageText: {
    fontSize: 15,
    color: '#111827',
    lineHeight: 22,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  button: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
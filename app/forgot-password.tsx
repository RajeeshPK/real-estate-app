import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');

  function handleSend() {
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your registered email id.');
      return;
    }

    // TODO: integrate with backend to send reset instructions
    Alert.alert('Sent', `If ${email} is registered, a password reset link has been sent.`);
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Forgot Password
      </ThemedText>

      <ThemedText style={styles.label}>Registered Email</ThemedText>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TouchableOpacity style={styles.sendButton} onPress={handleSend} activeOpacity={0.8}>
        <ThemedText type="defaultSemiBold" style={styles.sendText}>
          Send reset instructions
        </ThemedText>
      </TouchableOpacity>

      <Link href="/login" style={styles.backLink}>
        <Link.Trigger>
          <ThemedText type="link">Back to sign in</ThemedText>
        </Link.Trigger>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
    backgroundColor: 'transparent',
  },
  sendButton: {
    marginTop: 24,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: {
    color: '#fff',
    fontSize: 16,
  },
  backLink: {
    marginTop: 18,
  },
});

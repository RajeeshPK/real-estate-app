import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import { Link, useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SignupScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const router = useRouter();

  function handleSignup() {
    if (!username.trim() || !email.trim() || !password) {
      Alert.alert('Validation', 'Please fill all required fields');
      return;
    }

    if (password !== confirm) {
      Alert.alert('Validation', 'Passwords do not match');
      return;
    }

    // TODO: call backend to create account
    Alert.alert('Account created', `Welcome, ${username}!`);
    router.replace('/');
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Create account
      </ThemedText>

      <ThemedText style={styles.label}>Username</ThemedText>
      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder="Choose a username"
        placeholderTextColor="#888"
        autoCapitalize="none"
        style={styles.input}
      />

      <ThemedText style={[styles.label, { marginTop: 12 }]}>Email</ThemedText>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <ThemedText style={[styles.label, { marginTop: 12 }]}>Password</ThemedText>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Create a password"
        placeholderTextColor="#888"
        secureTextEntry
        style={styles.input}
      />

      <ThemedText style={[styles.label, { marginTop: 12 }]}>Confirm Password</ThemedText>
      <TextInput
        value={confirm}
        onChangeText={setConfirm}
        placeholder="Confirm password"
        placeholderTextColor="#888"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.signupButton} onPress={handleSignup} activeOpacity={0.8}>
        <ThemedText type="defaultSemiBold" style={styles.signupText}>
          Create account
        </ThemedText>
      </TouchableOpacity>

      <ThemedView style={styles.footer}>
        <ThemedText>Already have an account? </ThemedText>
        <Link href="/login">
          <Link.Trigger>
            <ThemedText type="link">Sign in</ThemedText>
          </Link.Trigger>
        </Link>
      </ThemedView>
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
  signupButton: {
    marginTop: 24,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupText: {
    color: '#fff',
    fontSize: 16,
  },
  footer: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

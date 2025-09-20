import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [useOtp, setUseOtp] = useState(false);
  const [emailForOtp, setEmailForOtp] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const router = useRouter();

  function handleLogin() {
    if (!username.trim() || !password) {
      Alert.alert('Validation', 'Please enter username and password');
      return;
    }

    // TODO: replace with real auth call
    Alert.alert('Logged in', `Welcome, ${username}!`);
    // navigate to home
    router.replace('/');
  }

  function handleSendOtp() {
    if (!emailForOtp.trim()) {
      Alert.alert('Validation', 'Please enter your email to receive OTP');
      return;
    }

    // TODO: call backend to send OTP to emailForOtp
    setOtpSent(true);
    Alert.alert('OTP sent', `An OTP was sent to ${emailForOtp} (mock).`);
  }

  function handleVerifyOtp() {
    if (!otp.trim()) {
      Alert.alert('Validation', 'Please enter the OTP you received');
      return;
    }

    // TODO: verify OTP with backend
    Alert.alert('Logged in', `Logged in with OTP for ${emailForOtp}`);
    router.replace('/');
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Sign in
      </ThemedText>

      {/* Password sign-in form */}
      {!useOtp && (
        <>
          <ThemedText style={styles.label}>Username</ThemedText>
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Enter username"
            placeholderTextColor="#888"
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <ThemedText style={[styles.label, { marginTop: 12 }]}>Password</ThemedText>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            placeholderTextColor="#888"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity style={styles.forgot} activeOpacity={0.8} onPress={() => router.push('/forgot-password')}>
            <ThemedText type="link">Forgot password?</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.8}>
            <ThemedText type="defaultSemiBold" style={styles.loginText}>
              Sign in
            </ThemedText>
          </TouchableOpacity>
        </>
      )}

      {/* OTP sign-in form */}
      {useOtp && (
        <View>
          <ThemedText style={styles.label}>Email</ThemedText>
          <TextInput
            value={emailForOtp}
            onChangeText={setEmailForOtp}
            placeholder="you@example.com"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {!otpSent ? (
            <TouchableOpacity style={styles.loginButton} onPress={handleSendOtp} activeOpacity={0.8}>
              <ThemedText type="defaultSemiBold" style={styles.loginText}>
                Send OTP
              </ThemedText>
            </TouchableOpacity>
          ) : (
            <>
              <ThemedText style={[styles.label, { marginTop: 12 }]}>Enter OTP</ThemedText>
              <TextInput
                value={otp}
                onChangeText={setOtp}
                placeholder="One-time code"
                placeholderTextColor="#888"
                keyboardType="numeric"
                style={styles.input}
              />

              <TouchableOpacity style={styles.loginButton} onPress={handleVerifyOtp} activeOpacity={0.8}>
                <ThemedText type="defaultSemiBold" style={styles.loginText}>
                  Verify & Sign in
                </ThemedText>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

      <ThemedView style={[styles.footer, { marginTop: 14 }]}> 
        <TouchableOpacity onPress={() => setUseOtp((v) => !v)} style={{ marginRight: 12 }} activeOpacity={0.8}>
          <ThemedText type="link">{useOtp ? 'Use password' : 'Use OTP'}</ThemedText>
        </TouchableOpacity>

        <ThemedText>Don't have an account? </ThemedText>
        <TouchableOpacity onPress={() => router.push('/signup')} activeOpacity={0.8}>
          <ThemedText type="link">Sign up</ThemedText>
        </TouchableOpacity>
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
  forgot: {
    marginTop: 10,
    alignSelf: 'flex-end',
  },
  loginButton: {
    marginTop: 24,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
  },
  footer: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

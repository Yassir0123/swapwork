import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Picker } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

const TextInput = (props: any) => (
  <View style={styles.inputContainer}>
    <View style={styles.inputInner}>
      <Text style={[styles.inputText, { color: props.value ? '#fff' : '#666' }]}>
        {props.value || props.placeholder}
      </Text>
    </View>
  </View>
);

export const SignupScreen: React.FC<any> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userType, setUserType] = useState<'client' | 'freelancer'>('client');
  const [city, setCity] = useState('');
  const { signup, isLoading } = useAuth();

  const handleSignup = async () => {
    try {
      await signup(email, password, {
        name,
        userType,
        city,
      });
    } catch (error) {
      console.error('Signup error:', error);
    }
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join Skillmatch today</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TextInput
            placeholder="City"
            value={city}
            onChangeText={setCity}
          />

          <View style={styles.pickerContainer}>
            <Text style={styles.pickerLabel}>I am a:</Text>
            <View style={styles.pickerInner}>
              <TouchableOpacity
                style={[styles.pickerOption, userType === 'client' && styles.pickerOptionActive]}
                onPress={() => setUserType('client')}
              >
                <Text style={[styles.pickerOptionText, userType === 'client' && styles.pickerOptionTextActive]}>
                  Client
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pickerOption, userType === 'freelancer' && styles.pickerOptionActive]}
                onPress={() => setUserType('freelancer')}
              >
                <Text style={[styles.pickerOptionText, userType === 'freelancer' && styles.pickerOptionTextActive]}>
                  Freelancer
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, { opacity: isLoading ? 0.6 : 1 }]}
            onPress={handleSignup}
            disabled={isLoading}
          >
            <LinearGradient colors={['#00d4ff', '#0099ff']} style={styles.gradientButton}>
              <Text style={styles.buttonText}>{isLoading ? 'Creating...' : 'Sign Up'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}>Already have an account? <Text style={styles.linkBold}>Login</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    marginBottom: 12,
  },
  inputInner: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#00d4ff30',
    minHeight: 48,
    justifyContent: 'center',
  },
  inputText: {
    color: '#fff',
    fontSize: 16,
  },
  pickerContainer: {
    marginBottom: 12,
  },
  pickerLabel: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600',
  },
  pickerInner: {
    flexDirection: 'row',
    gap: 8,
  },
  pickerOption: {
    flex: 1,
    backgroundColor: '#0f3460',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#00d4ff30',
    alignItems: 'center',
  },
  pickerOptionActive: {
    borderColor: '#00d4ff',
    backgroundColor: '#00d4ff10',
  },
  pickerOptionText: {
    color: '#aaa',
    fontWeight: '600',
  },
  pickerOptionTextActive: {
    color: '#00d4ff',
  },
  button: {
    marginTop: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  link: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
  },
  linkBold: {
    color: '#00d4ff',
    fontWeight: 'bold',
  },
});

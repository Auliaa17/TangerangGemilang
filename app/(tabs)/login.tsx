import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function LoginScreen() {

  const [message, setMessage] = useState('');

  const handleLogin = () => {
    setMessage('Login Berhasil!');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Glow Beauty Login</Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry={true}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.successText}>
        {message}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ff69b4',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#dfe7f2',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 15,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  successText: {
    textAlign: 'center',
    color: 'green',
    fontSize: 18,
    marginTop: 20,
    fontWeight: 'bold',
  },
});
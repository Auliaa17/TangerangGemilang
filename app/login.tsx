import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pesan, setPesan] = useState('');

  const login = () => {
    if (username === '' || password === '') {
      setPesan('⚠️ Username dan Password harus diisi');
      return;
    }

    if (
      username === 'admin' &&
      password === 'admin123'
    ) {
      setPesan('🎉 Login Berhasil!');
    } else {
      setPesan('❌ Username atau Password Salah');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        💄
      </Text>

      <Text style={styles.title}>
        Glow Beauty
      </Text>

      <Text style={styles.subtitle}>
        Login ke akun Anda
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>
          Login
        </Text>
      </TouchableOpacity>

      {pesan !== '' && (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>
            {pesan}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ffc0cb',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },

  messageBox: {
    marginTop: 20,
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 10,
  },

  messageText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
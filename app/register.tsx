import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function RegisterScreen() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');
  const [pesan, setPesan] = useState('');

  const daftar = () => {
    if (nama === '' || password === '') {
      setPesan('⚠️ Nama dan Password harus diisi');
      return;
    }

    setPesan('🎉 Pendaftaran Berhasil!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📝 Register Glow Beauty
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nama"
        value={nama}
        onChangeText={setNama}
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
        onPress={daftar}
      >
        <Text style={styles.buttonText}>
          Daftar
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
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ffc0cb',
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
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
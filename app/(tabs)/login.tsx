import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const [namaProduk, setNamaProduk] = useState('');
  const [hargaProduk, setHargaProduk] = useState('');
  const [message, setMessage] = useState('');

  const handleSimpan = () => {
    setMessage(
      'Produk: ' +
        namaProduk +
        '\nHarga: Rp ' +
        hargaProduk +
        '\nData berhasil ditambahkan!'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Glow Beauty Product Form</Text>

      <TextInput
        placeholder="Nama Produk"
        value={namaProduk}
        onChangeText={setNamaProduk}
        style={styles.input}
      />

      <TextInput
        placeholder="Harga Produk"
        value={hargaProduk}
        onChangeText={setHargaProduk}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSimpan}
      >
        <Text style={styles.buttonText}>Simpan Produk</Text>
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
    fontSize: 28,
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
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  successText: {
    marginTop: 20,
    textAlign: 'center',
    color: 'green',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
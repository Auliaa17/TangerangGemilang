import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function CheckoutScreen() {
  const [nama, setNama] = useState('');
  const [alamat, setAlamat] = useState('');
  const [pesan, setPesan] = useState('');

  const prosesCheckout = () => {
    if (nama === '' || alamat === '') {
      setPesan('⚠️ Nama dan alamat harus diisi');
      return;
    }

    setPesan('✅ Checkout berhasil, lanjut ke pembayaran');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🧾 Checkout
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Penerima"
        value={nama}
        onChangeText={setNama}
      />

      <TextInput
        style={styles.input}
        placeholder="Alamat Pengiriman"
        value={alamat}
        onChangeText={setAlamat}
      />

      <View style={styles.totalBox}>
        <Text style={styles.total}>
          Total Belanja: Rp 160.000
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={prosesCheckout}
      >
        <Text style={styles.buttonText}>
          Proses Checkout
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
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ffc0cb',
  },

  totalBox: {
    backgroundColor: '#ffd6e7',
    padding: 15,
    borderRadius: 12,
    marginVertical: 15,
  },

  total: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    color: '#d63384',
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    textAlign: 'center',
    color: '#fff',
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
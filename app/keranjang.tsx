import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function KeranjangScreen() {
  const [pesan, setPesan] = useState('');

  const keranjang = [
    {
      nama: '💄 Lip Cream Matte',
      harga: 85000,
      jumlah: 1,
    },
    {
      nama: '🌸 Blush On Pink',
      harga: 75000,
      jumlah: 1,
    },
  ];

  const total = keranjang.reduce(
    (sum, item) => sum + item.harga * item.jumlah,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🛒 Keranjang Belanja
      </Text>

      {keranjang.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nama}>
            {item.nama}
          </Text>

          <Text style={styles.harga}>
            Rp {item.harga.toLocaleString('id-ID')}
          </Text>

          <Text>
            Jumlah: {item.jumlah}
          </Text>
        </View>
      ))}

      <View style={styles.totalBox}>
        <Text style={styles.total}>
          Total:
        </Text>

        <Text style={styles.totalHarga}>
          Rp {total.toLocaleString('id-ID')}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          setPesan(
            '✅ Checkout berhasil! Pesanan sedang diproses.'
          )
        }
      >
        <Text style={styles.buttonText}>
          Checkout
        </Text>
      </TouchableOpacity>

      {pesan !== '' && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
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
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  nama: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  harga: {
    color: '#ff1493',
    marginTop: 5,
    fontWeight: 'bold',
  },

  totalBox: {
    backgroundColor: '#ffd6e7',
    padding: 20,
    borderRadius: 15,
    marginTop: 10,
  },

  total: {
    fontSize: 18,
    textAlign: 'center',
  },

  totalHarga: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#d63384',
    textAlign: 'center',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },

  successBox: {
    marginTop: 20,
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 10,
  },

  successText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#155724',
  },
});
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProdukScreen() {
  const [pesan, setPesan] = useState('');

  const produk = [
    {
      nama: '💄 Lip Cream Matte',
      harga: 'Rp 85.000',
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 20',
    },
    {
      nama: '🌸 Blush On Pink',
      harga: 'Rp 75.000',
      rating: '⭐⭐⭐⭐',
      stok: 'Stok: 15',
    },
    {
      nama: '✨ Cushion Glow',
      harga: 'Rp 120.000',
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 12',
    },
    {
      nama: '👁 Mascara Waterproof',
      harga: 'Rp 65.000',
      rating: '⭐⭐⭐⭐',
      stok: 'Stok: 30',
    },
    {
      nama: '💋 Lip Tint Korean',
      harga: 'Rp 70.000',
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 25',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        💄 Produk Makeup Glow Beauty
      </Text>

      {produk.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nama}>
            {item.nama}
          </Text>

          <Text style={styles.harga}>
            {item.harga}
          </Text>

          <Text>{item.rating}</Text>

          <Text style={styles.stok}>
            {item.stok}
          </Text>

          <TouchableOpacity
            style={styles.buttonKeranjang}
            onPress={() =>
              setPesan(
                `🛒 ${item.nama} berhasil ditambahkan ke keranjang`
              )
            }
          >
            <Text style={styles.buttonText}>
              🛒 Tambah Keranjang
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDetail}
            onPress={() =>
              setPesan(
                `📄 Detail Produk

Nama : ${item.nama}
Harga : ${item.harga}
Rating : ${item.rating}
${item.stok}`
              )
            }
          >
            <Text style={styles.buttonText}>
              📄 Detail Produk
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      {pesan !== '' && (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>
            {pesan}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    padding: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#d63384',
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },

  nama: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  harga: {
    fontSize: 16,
    color: '#ff1493',
    fontWeight: 'bold',
    marginTop: 5,
  },

  stok: {
    color: 'green',
    marginTop: 5,
    marginBottom: 10,
  },

  buttonKeranjang: {
    backgroundColor: '#ff69b4',
    padding: 10,
    borderRadius: 10,
    marginTop: 5,
  },

  buttonDetail: {
    backgroundColor: '#d63384',
    padding: 10,
    borderRadius: 10,
    marginTop: 8,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  messageBox: {
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 10,
  },

  messageText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
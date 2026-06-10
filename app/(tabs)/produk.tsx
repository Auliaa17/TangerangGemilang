import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProdukScreen() {
  const [jumlahKeranjang, setJumlahKeranjang] = useState(0);
  const [totalBelanja, setTotalBelanja] = useState(0);
  const [pesan, setPesan] = useState('');

  const produk = [
    {
      nama: '💄 Lip Cream Matte',
      harga: 85000,
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 20',
    },
    {
      nama: '🌸 Blush On Pink',
      harga: 75000,
      rating: '⭐⭐⭐⭐',
      stok: 'Stok: 15',
    },
    {
      nama: '✨ Cushion Glow',
      harga: 120000,
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 12',
    },
    {
      nama: '👁 Mascara Waterproof',
      harga: 65000,
      rating: '⭐⭐⭐⭐',
      stok: 'Stok: 30',
    },
    {
      nama: '💋 Lip Tint Korean',
      harga: 70000,
      rating: '⭐⭐⭐⭐⭐',
      stok: 'Stok: 25',
    },
  ];

  const tambahKeranjang = (item: any) => {
    setJumlahKeranjang(jumlahKeranjang + 1);
    setTotalBelanja(totalBelanja + item.harga);

    setPesan(
      `🛒 ${item.nama} berhasil ditambahkan ke keranjang`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        💄 Produk Makeup Glow Beauty
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          🛒 Keranjang : {jumlahKeranjang} Produk
        </Text>

        <Text style={styles.infoText}>
          💰 Total : Rp {totalBelanja.toLocaleString('id-ID')}
        </Text>
      </View>

      {produk.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nama}>
            {item.nama}
          </Text>

          <Text style={styles.harga}>
            Harga: Rp {item.harga.toLocaleString('id-ID')}
          </Text>

          <Text>{item.rating}</Text>

          <Text style={styles.stok}>
            {item.stok}
          </Text>

          <TouchableOpacity
            style={styles.buttonKeranjang}
            onPress={() => tambahKeranjang(item)}
          >
            <Text style={styles.buttonText}>
              🛒 Tambah Keranjang
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDetail}
            onPress={() =>
              setPesan(
                `📄 ${item.nama} | Harga Rp ${item.harga.toLocaleString(
                  'id-ID'
                )}`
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
    color: '#d63384',
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: '#ffe4ef',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  infoText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 5,
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
  },

  nama: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  harga: {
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
    padding: 12,
    borderRadius: 10,
    marginTop: 5,
  },

  buttonDetail: {
    backgroundColor: '#d63384',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  messageBox: {
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 30,
  },

  messageText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
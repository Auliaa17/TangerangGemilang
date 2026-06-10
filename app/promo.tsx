import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PromoScreen() {
  const [pesan, setPesan] = useState('');

  const promoList = [
    {
      judul: '🎉 Promo Akhir Bulan',
      diskon: 'Diskon 30%',
      keterangan: 'Untuk semua produk makeup',
    },
    {
      judul: '💄 Promo Lipstick',
      diskon: 'Buy 1 Get 1',
      keterangan: 'Khusus Lip Cream Matte',
    },
    {
      judul: '✨ Promo Cushion',
      diskon: 'Diskon 25%',
      keterangan: 'Semua jenis cushion',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        🎁 Promo Glow Beauty
      </Text>

      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          💖 Spesial Bulan Ini 💖
        </Text>

        <Text style={styles.bannerSub}>
          Belanja Makeup Lebih Hemat!
        </Text>
      </View>

      {promoList.map((promo, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.judul}>
            {promo.judul}
          </Text>

          <Text style={styles.diskon}>
            {promo.diskon}
          </Text>

          <Text style={styles.keterangan}>
            {promo.keterangan}
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setPesan(
                `✅ ${promo.judul} berhasil diklaim`
              )
            }
          >
            <Text style={styles.buttonText}>
              Klaim Promo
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
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 20,
  },

  banner: {
    backgroundColor: '#ff69b4',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  bannerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  bannerSub: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },

  judul: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  diskon: {
    color: '#ff1493',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },

  keterangan: {
    color: '#555',
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#d63384',
    padding: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  messageBox: {
    marginTop: 15,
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
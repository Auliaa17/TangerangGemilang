import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function RiwayatPesananScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        📦 Riwayat Pesanan
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          💄 Lip Cream Matte
        </Text>
        <Text>Rp 85.000</Text>
        <Text style={styles.status}>
          ✅ Selesai
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          🌸 Blush On Pink
        </Text>
        <Text>Rp 75.000</Text>
        <Text style={styles.status}>
          🚚 Dikirim
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          ✨ Cushion Glow
        </Text>
        <Text>Rp 120.000</Text>
        <Text style={styles.status}>
          ⏳ Diproses
        </Text>
      </View>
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
    color: '#d63384',
    textAlign: 'center',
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
    marginBottom: 5,
  },

  status: {
    marginTop: 5,
    color: '#d63384',
    fontWeight: 'bold',
  },
});
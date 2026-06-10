import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function NotifikasiScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        🔔 Notifikasi
      </Text>

      <View style={styles.card}>
        <Text style={styles.judul}>
          🎉 Promo Baru
        </Text>
        <Text>
          Diskon 30% untuk semua Lipstick.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.judul}>
          📦 Pesanan Diproses
        </Text>
        <Text>
          Pesanan kamu sedang diproses.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.judul}>
          🚚 Pesanan Dikirim
        </Text>
        <Text>
          Produk sedang dalam perjalanan.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.judul}>
          💄 Produk Baru
        </Text>
        <Text>
          Serum Glow Beauty telah tersedia.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fff0f5',
    padding:20,
  },

  title:{
    fontSize:26,
    fontWeight:'bold',
    textAlign:'center',
    color:'#d63384',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:12,
  },

  judul:{
    fontWeight:'bold',
    marginBottom:5,
    color:'#d63384',
  },
});
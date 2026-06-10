import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function UlasanProdukScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        ⭐ Ulasan Produk
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          Sandra Aulia
        </Text>
        <Text>⭐⭐⭐⭐⭐</Text>
        <Text>Produknya bagus dan tahan lama.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          Putri
        </Text>
        <Text>⭐⭐⭐⭐</Text>
        <Text>Packaging cantik dan pengiriman cepat.</Text>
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
    color:'#d63384',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:10,
  },

  nama:{
    fontWeight:'bold',
  },
});
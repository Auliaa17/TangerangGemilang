import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function WishlistScreen() {
  const [pesan, setPesan] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ❤️ Wishlist Saya
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          💄 Lip Cream Matte
        </Text>
        <Text>Rp 85.000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          ✨ Cushion Glow
        </Text>
        <Text>Rp 120.000</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          setPesan('🛒 Produk berhasil ditambahkan ke keranjang')
        }
      >
        <Text style={styles.buttonText}>
          Tambah ke Keranjang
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
    textAlign:'center',
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:10,
  },

  nama:{
    fontSize:18,
    fontWeight:'bold',
  },

  button:{
    backgroundColor:'#ff69b4',
    padding:15,
    borderRadius:15,
    marginTop:10,
  },

  buttonText:{
    color:'#fff',
    textAlign:'center',
    fontWeight:'bold',
  },

  successBox:{
    marginTop:15,
    backgroundColor:'#d4edda',
    padding:15,
    borderRadius:10,
  },

  successText:{
    textAlign:'center',
    fontWeight:'bold',
  },
});
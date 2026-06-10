import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function PembayaranScreen() {
  const [pesan, setPesan] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        💳 Pembayaran
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Metode Pembayaran</Text>
        <Text>🏦 Transfer Bank</Text>
        <Text>📱 E-Wallet</Text>
        <Text>💵 COD</Text>
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.total}>
          Total Bayar: Rp 160.000
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          setPesan('🎉 Pembayaran Berhasil!')
        }
      >
        <Text style={styles.buttonText}>
          Bayar Sekarang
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
    textAlign:'center',
    color:'#d63384',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:15,
  },

  label:{
    fontWeight:'bold',
    marginBottom:10,
  },

  totalBox:{
    backgroundColor:'#ffd6e7',
    padding:15,
    borderRadius:15,
  },

  total:{
    textAlign:'center',
    fontWeight:'bold',
    fontSize:18,
    color:'#d63384',
  },

  button:{
    backgroundColor:'#ff69b4',
    padding:15,
    borderRadius:15,
    marginTop:20,
  },

  buttonText:{
    color:'#fff',
    textAlign:'center',
    fontWeight:'bold',
    fontSize:16,
  },

  successBox:{
    marginTop:20,
    backgroundColor:'#d4edda',
    padding:15,
    borderRadius:10,
  },

  successText:{
    textAlign:'center',
    fontWeight:'bold',
  },
});
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function LipstickScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>😊 Produk Blush On</Text>

      <View style={styles.card}>
        <Text style={styles.nama}>Emina Cheeklit</Text>
        <Text>Rp 45.000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>Make Over Blush</Text>
        <Text>Rp 90.000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>Implora Blush</Text>
        <Text>Rp 55.000</Text>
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
    fontSize:16,
  },
});
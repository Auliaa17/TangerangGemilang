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
      <Text style={styles.title}>Produk Bedak</Text>

      <View style={styles.card}>
        <Text style={styles.nama}>Wardah Powder</Text>
        <Text>Rp 65.000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>Marcks Powder</Text>
        <Text>Rp 89.000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>Emina Powder</Text>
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
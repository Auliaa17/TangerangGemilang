import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function FAQScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        ❓ FAQ
      </Text>

      <View style={styles.card}>
        <Text style={styles.q}>
          Bagaimana cara membeli produk?
        </Text>
        <Text>
          Pilih produk lalu lanjut ke checkout.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.q}>
          Apakah ada gratis ongkir?
        </Text>
        <Text>
          Ya, minimal belanja Rp200.000.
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
    color:'#d63384',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:12,
  },

  q:{
    fontWeight:'bold',
    marginBottom:5,
  },
});
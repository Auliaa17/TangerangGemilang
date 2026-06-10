import React from 'react';
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function TentangKamiScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ℹ️ Tentang Kami
      </Text>

      <Text style={styles.text}>
        Glow Beauty adalah aplikasi toko kosmetik
        yang menyediakan berbagai produk makeup
        dan skincare dengan kualitas terbaik.
      </Text>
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
  },

  text:{
    fontSize:16,
    lineHeight:25,
  },
});
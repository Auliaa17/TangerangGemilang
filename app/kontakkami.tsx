import React from 'react';
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function KontakKamiScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📞 Kontak Kami
      </Text>

      <Text>📱 0812-1234-5678</Text>
      <Text>📧 glowbeauty@gmail.com</Text>
      <Text>📍 Tangerang, Indonesia</Text>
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
});
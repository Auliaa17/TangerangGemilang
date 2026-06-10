import React from 'react';
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function PengirimanScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🚚 Status Pengiriman
      </Text>

      <View style={styles.card}>
        <Text>Nomor Resi :</Text>
        <Text>GB123456789</Text>

        <Text style={{marginTop:10}}>
          Status :
        </Text>

        <Text>Dalam Perjalanan</Text>
      </View>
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

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
  },
});
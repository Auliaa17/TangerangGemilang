import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function FormProduk() {
  const [produk, setProduk] = useState('');
  const [harga, setHarga] = useState('');
  const [hasil, setHasil] = useState<any>(null);

  const pilihProduk = (value: string) => {
    setProduk(value);

    switch (value) {
      case 'Lip Cream Matte':
        setHarga('85000');
        break;
      case 'Blush On Pink':
        setHarga('75000');
        break;
      case 'Cushion Glow':
        setHarga('120000');
        break;
      case 'Mascara Waterproof':
        setHarga('65000');
        break;
      case 'Lip Tint Korean':
        setHarga('70000');
        break;
      default:
        setHarga('');
    }
  };

  const simpan = () => {
    setHasil({
      produk,
      harga,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        💄 Form Produk Makeup
      </Text>

      <Picker
        selectedValue={produk}
        onValueChange={pilihProduk}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Produk" value="" />
        <Picker.Item label="Lip Cream Matte" value="Lip Cream Matte" />
        <Picker.Item label="Blush On Pink" value="Blush On Pink" />
        <Picker.Item label="Cushion Glow" value="Cushion Glow" />
        <Picker.Item label="Mascara Waterproof" value="Mascara Waterproof" />
        <Picker.Item label="Lip Tint Korean" value="Lip Tint Korean" />
      </Picker>

      <Text style={styles.harga}>
        Harga: Rp {harga}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={simpan}
      >
        <Text style={styles.buttonText}>
          Simpan
        </Text>
      </TouchableOpacity>

      {hasil && (
        <View style={styles.card}>
          <Text>Produk: {hasil.produk}</Text>
          <Text>Harga: Rp {hasil.harga}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    backgroundColor:'#fff0f5',
  },

  title:{
    fontSize:24,
    fontWeight:'bold',
    color:'#d63384',
    marginBottom:20,
  },

  picker:{
    backgroundColor:'#fff',
    marginBottom:15,
  },

  harga:{
    fontSize:18,
    fontWeight:'bold',
    marginBottom:20,
    color:'#ff1493',
  },

  button:{
    backgroundColor:'#ff69b4',
    padding:15,
    borderRadius:12,
  },

  buttonText:{
    textAlign:'center',
    color:'#fff',
    fontWeight:'bold',
  },

  card:{
    marginTop:20,
    backgroundColor:'#fff',
    padding:15,
    borderRadius:12,
  },
});
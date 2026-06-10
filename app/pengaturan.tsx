import React, { useState } from 'react';
import {
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

export default function PengaturanScreen() {
  const [notif, setNotif] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ⚙️ Pengaturan
      </Text>

      <View style={styles.card}>
        <Text>Aktifkan Notifikasi</Text>

        <Switch
          value={notif}
          onValueChange={setNotif}
        />
      </View>

      <View style={styles.card}>
        <Text>Versi Aplikasi</Text>
        <Text>1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text>Tema</Text>
        <Text>Pink Beauty</Text>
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
    textAlign:'center',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:12,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
});
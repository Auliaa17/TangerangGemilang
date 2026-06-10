import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';

export default function EditProfilScreen() {
  const [nama, setNama] = useState('Glow Beauty User');
  const [email, setEmail] = useState('user@gmail.com');
  const [hp, setHp] = useState('08123456789');

  const simpanData = () => {
    Alert.alert(
      'Berhasil',
      'Profil berhasil diperbarui'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        ✏️ Edit Profil
      </Text>

      <Text style={styles.label}>
        Nama Lengkap
      </Text>

      <TextInput
        style={styles.input}
        value={nama}
        onChangeText={setNama}
      />

      <Text style={styles.label}>
        Email
      </Text>

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>
        Nomor HP
      </Text>

      <TextInput
        style={styles.input}
        value={hp}
        onChangeText={setHp}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={simpanData}
      >
        <Text style={styles.buttonText}>
          💾 Simpan Perubahan
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d63384',
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d63384',
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ffc0cb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
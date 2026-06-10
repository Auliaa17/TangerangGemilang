import { router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfilScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        👤 Profil Pengguna
      </Text>

      <View style={styles.profileCard}>
        <Text style={styles.nama}>
          Glow Beauty User
        </Text>

        <Text style={styles.email}>
          user@gmail.com
        </Text>
      </View>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push('/login')}
      >
        <Text style={styles.menuText}>
          🔐 Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push('/register')}
      >
        <Text style={styles.menuText}>
          📝 Register
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push('/riwayatpesanan')}
      >
        <Text style={styles.menuText}>
          📦 Riwayat Pesanan
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push('/pengaturan')}
      >
        <Text style={styles.menuText}>
          ⚙️ Pengaturan
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.push('/kontakkami')}
      >
        <Text style={styles.menuText}>
          📞 Hubungi Kami
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
      >
        <Text style={styles.logoutText}>
          🚪 Logout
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
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
  },

  nama: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  email: {
    marginTop: 5,
    color: 'gray',
  },

  menuButton: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  menuText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },

  logoutButton: {
    backgroundColor: '#d63384',
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});
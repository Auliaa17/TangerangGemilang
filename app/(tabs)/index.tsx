import { router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>💄 Glow Beauty</Text>
        <Text style={styles.bannerSubtitle}>
          Makeup Cantik untuk Setiap Momen
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Menu Cepat</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/promo')}
        >
          <Text style={styles.emoji}>🎁</Text>
          <Text>Promo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/notifikasi')}
        >
          <Text style={styles.emoji}>🔔</Text>
          <Text>Notifikasi</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/wishlist')}
        >
          <Text style={styles.emoji}>❤️</Text>
          <Text>Wishlist</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/faq')}
        >
          <Text style={styles.emoji}>❓</Text>
          <Text>FAQ</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Kategori Populer</Text>

      <View style={styles.row}>
        <View style={styles.categoryCard}>
          <Text style={styles.emoji}>💋</Text>
          <Text>Lipstick</Text>
        </View>

        <View style={styles.categoryCard}>
          <Text style={styles.emoji}>✨</Text>
          <Text>Cushion</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.categoryCard}>
          <Text style={styles.emoji}>🌸</Text>
          <Text>Blush On</Text>
        </View>

        <View style={styles.categoryCard}>
          <Text style={styles.emoji}>👁</Text>
          <Text>Mascara</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Produk Unggulan</Text>

      <View style={styles.productCard}>
        <Text style={styles.productName}>💄 Lip Cream Matte</Text>
        <Text>Harga: Rp 85.000</Text>
      </View>

      <View style={styles.productCard}>
        <Text style={styles.productName}>✨ Cushion Glow</Text>
        <Text>Harga: Rp 120.000</Text>
      </View>

      <View style={styles.productCard}>
        <Text style={styles.productName}>🌸 Blush On Pink</Text>
        <Text>Harga: Rp 75.000</Text>
      </View>

      <Text style={styles.sectionTitle}>Promo Hari Ini</Text>

      <View style={styles.promoCard}>
        <Text style={styles.promoText}>
          🎉 Diskon 30% untuk semua Lipstick
        </Text>
      </View>

      <View style={styles.promoCard}>
        <Text style={styles.promoText}>
          💄 Buy 1 Get 1 Lip Tint
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
  },

  banner: {
    backgroundColor: '#ff69b4',
    padding: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  bannerSubtitle: {
    color: '#fff',
    marginTop: 5,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#d63384',
    marginTop: 20,
    marginLeft: 15,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },

  menuCard: {
    backgroundColor: '#fff',
    width: 150,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
  },

  categoryCard: {
    backgroundColor: '#fff',
    width: 150,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },

  emoji: {
    fontSize: 35,
    marginBottom: 5,
  },

  productCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    borderRadius: 15,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  promoCard: {
    backgroundColor: '#ffd6e7',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    borderRadius: 15,
  },

  promoText: {
    color: '#d63384',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
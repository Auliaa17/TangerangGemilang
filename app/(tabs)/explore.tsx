import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Explore Skincare</Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15',
        }}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Product Categories</Text>

        <Text style={styles.item}>🧴 Skincare</Text>
        <Text style={styles.item}>💄 Makeup</Text>
        <Text style={styles.item}>🧼 Body Care</Text>
        <Text style={styles.item}>🌸 Perfume</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today Promo</Text>

        <Text style={styles.item}>✨ Buy 1 Get 1</Text>
        <Text style={styles.item}>✨ Free Ongkir</Text>
        <Text style={styles.item}>✨ Discount 30%</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ff69b4',
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ff69b4',
    marginBottom: 12,
  },

  item: {
    fontSize: 16,
    marginBottom: 10,
    color: '#444',
  },
});
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Glow Beauty</Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9',
        }}
        style={styles.image}
      />

      <Text style={styles.subtitle}>
        Healthy skin starts with the right skincare ✨
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Popular Products</Text>

        <Text style={styles.item}>💖 Facial Wash</Text>
        <Text style={styles.item}>💖 Serum Brightening</Text>
        <Text style={styles.item}>💖 Moisturizer</Text>
        <Text style={styles.item}>💖 Sunscreen SPF 50</Text>
      </View>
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

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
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
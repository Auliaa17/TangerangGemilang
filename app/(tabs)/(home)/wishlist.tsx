import { router } from 'expo-router';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const IMG_LASKAR = require('../../../assets/images/laskar pelangi.jpg');
const IMG_ATOMIC = require('../../../assets/images/atomic habits.jpg');
const IMG_BUMI = require('../../../assets/images/bumi manusia.jpg');

const SAVED = (c: ThemeColors) => [
  { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', price: 'Rp 85.000', img: IMG_LASKAR },
  { id: '2', title: 'Atomic Habits', author: 'James Clear', price: 'Rp 120.000', img: IMG_ATOMIC },
  { id: '3', title: 'Bumi Manusia', author: 'Pramoedya A', price: 'Rp 95.000', img: IMG_BUMI },
];

export default function WishlistScreen() {
  const c = useColors();
  const saved = SAVED(c);
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>❤️</Text></View>
        <Text style={s.heroTitle}>Wishlist</Text>
        <Text style={s.heroSub}>Buku yang kamu sukai</Text>
      </View>

      <View style={s.body}>
        {saved.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>💡</Text>
            <Text style={s.emptyTitle}>Wishlist Masih Kosong</Text>
            <Text style={s.emptyText}>Jelajahi katalog dan tambahkan buku favoritmu ke wishlist.</Text>
            <TouchableOpacity style={s.exploreBtn} onPress={() => router.push('/(tabs)/(daftar)' as any)}>
              <Text style={s.exploreBtnText}>Lihat Katalog →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {saved.map((item) => (
              <View key={item.id} style={s.card}>
                <Image source={item.img} style={s.cardLeftImg} resizeMode="cover" />
                <View style={s.cardContent}>
                  <Text style={s.cardTitle}>{item.title}</Text>
                  <Text style={s.cardDesc}>{item.author}</Text>
                  <Text style={s.cardPrice}>{item.price}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity style={s.beliCard} onPress={() => router.push('/(tabs)/(daftar)' as any)}>
              <Text style={s.beliTitle}>Cari buku lain?</Text>
              <Text style={s.beliSub}>Jelajahi koleksi lengkap kami</Text>
              <View style={s.beliBtn}><Text style={s.beliBtnText}>Katalog →</Text></View>
            </TouchableOpacity>
          </>
        )}
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.purple, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { fontSize: 56, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: c.textPrimary, marginBottom: 8 },
  emptyText: { fontSize: 13, color: c.textSecondary, textAlign: 'center', lineHeight: 19, marginBottom: 24 },
  exploreBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  exploreBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
  card: { flexDirection: 'row', backgroundColor: c.surface, borderRadius: 18, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.surfaceBorder },
  cardLeft: { width: 70, alignItems: 'center', justifyContent: 'center' },
  cardLeftImg: { width: 70, height: 105, borderTopLeftRadius: 18, borderBottomLeftRadius: 18 },
  cardContent: { flex: 1, padding: 14 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 4 },
  cardDesc: { fontSize: 12, color: c.textSecondary, marginBottom: 4 },
  cardPrice: { fontSize: 14, fontWeight: '900', color: c.accent },
  beliCard: { backgroundColor: c.navy, borderRadius: 20, padding: 20, alignItems: 'center', marginTop: 8 },
  beliTitle: { fontSize: 16, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  beliSub: { fontSize: 13, color: c.textMuted, marginBottom: 14 },
  beliBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  beliBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
}));

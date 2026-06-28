import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

// Wishlist di konteks voli = kategori yang diminati / disimpan atlet
const SAVED = [
  { id: '1', icon: '🏐', title: 'Kategori U-16', desc: 'Latihan Senin & Jumat, 16:00–18:00', coach: 'Coach Hendra Prasetyo', color: C.navy },
  { id: '2', icon: '⚡', title: 'Posisi Spiker', desc: 'Posisi penyerang utama dalam tim', coach: 'Teknik Smash & Servis', color: C.purple },
  { id: '3', icon: '📅', title: 'Jadwal Sabtu Pagi', desc: 'Latihan Senior, 08:00–10:30', coach: 'Coach Agus Wijaya', color: '#065f46' },
];

export default function WishlistScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>❤️</Text></View>
        <Text style={s.heroTitle}>Minat Saya</Text>
        <Text style={s.heroSub}>Kategori & jadwal yang kamu minati</Text>
      </View>

      <View style={s.body}>
        {SAVED.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>💡</Text>
            <Text style={s.emptyTitle}>Belum Ada yang Disimpan</Text>
            <Text style={s.emptyText}>Jelajahi jadwal dan kategori, lalu simpan yang menarik minatmu.</Text>
            <TouchableOpacity style={s.exploreBtn} onPress={() => router.push('/(tabs)/(jadwal)' as any)}>
              <Text style={s.exploreBtnText}>Lihat Jadwal →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {SAVED.map((item) => (
              <View key={item.id} style={s.card}>
                <View style={[s.cardLeft, { backgroundColor: item.color }]}>
                  <Text style={s.cardIcon}>{item.icon}</Text>
                </View>
                <View style={s.cardContent}>
                  <Text style={s.cardTitle}>{item.title}</Text>
                  <Text style={s.cardDesc}>{item.desc}</Text>
                  <Text style={s.cardCoach}>👤  {item.coach}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity style={s.daftarCard} onPress={() => router.push('/(tabs)/(daftar)' as any)}>
              <Text style={s.daftarTitle}>Siap bergabung?</Text>
              <Text style={s.daftarSub}>Daftarkan diri sekarang</Text>
              <View style={s.daftarBtn}><Text style={s.daftarBtnText}>Daftar →</Text></View>
            </TouchableOpacity>
          </>
        )}
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.purpleBg },
  hero: { backgroundColor: C.purple, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { fontSize: 56, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: C.navy, marginBottom: 8 },
  emptyText: { fontSize: 13, color: C.gray, textAlign: 'center', lineHeight: 19, marginBottom: 24 },
  exploreBtn: { backgroundColor: C.purple, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  exploreBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: C.grayBorder, shadowColor: C.purple, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardLeft: { width: 70, alignItems: 'center', justifyContent: 'center' },
  cardIcon: { fontSize: 30 },
  cardContent: { flex: 1, padding: 14 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: C.navy, marginBottom: 4 },
  cardDesc: { fontSize: 12, color: C.gray, marginBottom: 4 },
  cardCoach: { fontSize: 12, color: C.purple, fontWeight: '600' },
  daftarCard: { backgroundColor: C.navy, borderRadius: 20, padding: 20, alignItems: 'center', marginTop: 8 },
  daftarTitle: { fontSize: 16, fontWeight: '900', color: '#fff', marginBottom: 4 },
  daftarSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 14 },
  daftarBtn: { backgroundColor: C.purple, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  daftarBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});

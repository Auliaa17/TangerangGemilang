import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const PROMOS = [
  { id: '1', icon: '🎯', title: 'Pendaftaran Gratis Bulan Juli!', desc: 'Daftar di bulan Juli 2026 dan dapatkan pembebasan biaya pendaftaran awal senilai Rp 150.000.', badge: 'TERBATAS', color: C.purple },
  { id: '2', icon: '👕', title: 'Gratis Seragam Latihan', desc: 'Pendaftar 50 pertama mendapatkan seragam latihan resmi Tangerang Gemilang secara gratis.', badge: 'PROMO', color: C.navy },
  { id: '3', icon: '🏋️', title: 'Trial Latihan Gratis', desc: 'Coba latihan gratis selama 2 sesi sebelum memutuskan bergabung. Tanpa syarat apapun!', badge: 'GRATIS', color: '#065f46' },
];

export default function PromoScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>🎉</Text></View>
        <Text style={s.heroTitle}>Promo & Penawaran</Text>
        <Text style={s.heroSub}>Dapatkan keuntungan bergabung bersama kami</Text>
      </View>

      <View style={s.body}>
        {PROMOS.map((p) => (
          <View key={p.id} style={s.card}>
            <View style={[s.cardTop, { backgroundColor: p.color }]}>
              <Text style={s.cardIcon}>{p.icon}</Text>
              <View style={s.badgeWrap}><Text style={s.badgeText}>{p.badge}</Text></View>
            </View>
            <View style={s.cardBody}>
              <Text style={s.cardTitle}>{p.title}</Text>
              <Text style={s.cardDesc}>{p.desc}</Text>
              <TouchableOpacity style={[s.daftarBtn, { backgroundColor: p.color }]} onPress={() => router.push('/(tabs)/(daftar)' as any)}>
                <Text style={s.daftarBtnText}>Daftar Sekarang →</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)', textAlign: 'center' },
  body: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 14, overflow: 'hidden', borderWidth: 1, borderColor: C.grayBorder, shadowColor: C.purple, shadowOpacity: 0.07, shadowRadius: 8, elevation: 2 },
  cardTop: { height: 80, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  cardIcon: { fontSize: 40 },
  badgeWrap: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: C.navy, marginBottom: 8 },
  cardDesc: { fontSize: 13, color: C.gray, lineHeight: 19, marginBottom: 14 },
  daftarBtn: { paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  daftarBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});

import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const ACHIEVEMENTS = [
  { year: '2026', title: 'Juara 2', event: 'Turnamen Voli Pelajar Banten', category: 'U-16' },
  { year: '2025', title: 'Juara 1', event: 'Kejuaraan Voli Kota Tangerang', category: 'Senior' },
  { year: '2025', title: 'Juara 3', event: 'Voli Cup Jawa Barat', category: 'U-18' },
  { year: '2024', title: 'Juara 2', event: 'Turnamen Voli Nasional Junior', category: 'U-14' },
];

export default function TentangKamiScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>🏐</Text></View>
        <Text style={s.heroTitle}>Tentang Kami</Text>
        <Text style={s.heroSub}>Tangerang Gemilang Volleyball</Text>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>Siapa Kami</Text></View>
          <Text style={s.desc}>Sekolah Bola Voli Tangerang Gemilang adalah lembaga pendidikan olahraga yang berdedikasi untuk mencetak atlet bola voli berprestasi dari Kota Tangerang dan sekitarnya.</Text>
          <Text style={s.desc}>Berdiri sejak 2015, kami telah membina ratusan atlet dari berbagai kategori usia dengan program latihan terstruktur dan pelatih berpengalaman.</Text>
        </View>

        <View style={s.statsRow}>
          {[{ val: '200+', label: 'Atlet Aktif' }, { val: '10+', label: 'Prestasi' }, { val: '5', label: 'Pelatih' }, { val: '2015', label: 'Berdiri' }].map((s2) => (
            <View key={s2.label} style={s.statCard}>
              <Text style={s.statVal}>{s2.val}</Text>
              <Text style={s.statLabel}>{s2.label}</Text>
            </View>
          ))}
        </View>

        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>Visi & Misi</Text></View>
          <Text style={s.visiTitle}>Visi</Text>
          <Text style={s.desc}>Menjadi pusat pengembangan atlet bola voli terbaik di Banten dan memberikan kontribusi nyata bagi olahraga nasional.</Text>
          <Text style={s.visiTitle}>Misi</Text>
          {['Membina atlet dengan program latihan terstruktur', 'Menghadirkan pelatih berpengalaman dan bersertifikat', 'Menciptakan lingkungan latihan yang positif dan kompetitif', 'Mempersiapkan atlet untuk kompetisi regional dan nasional'].map((m, i) => (
            <View key={i} style={s.misiRow}>
              <View style={s.misiDot} />
              <Text style={s.misiText}>{m}</Text>
            </View>
          ))}
        </View>

        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>🏆 Prestasi</Text></View>
          {ACHIEVEMENTS.map((a, i) => (
            <View key={i} style={[s.achieveRow, i < ACHIEVEMENTS.length - 1 && s.achieveBorder]}>
              <View style={s.achieveLeft}>
                <Text style={s.achieveYear}>{a.year}</Text>
                <View style={s.achieveCatBadge}><Text style={s.achieveCatText}>{a.category}</Text></View>
              </View>
              <View style={s.achieveContent}>
                <Text style={s.achieveTitle}>{a.title}</Text>
                <Text style={s.achieveEvent}>{a.event}</Text>
              </View>
              <Text style={s.achieveTrophy}>🏆</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.ctaCard} onPress={() => router.push('/(tabs)/(daftar)' as any)}>
          <Text style={s.ctaTitle}>Bergabunglah Bersama Kami!</Text>
          <Text style={s.ctaSub}>Jadilah bagian dari keluarga besar Tangerang Gemilang</Text>
          <View style={s.ctaBtn}><Text style={s.ctaBtnText}>Daftar Sekarang →</Text></View>
        </TouchableOpacity>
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
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: C.grayBorder, shadowColor: C.purple, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  accent: { width: 4, height: 20, backgroundColor: C.purple, borderRadius: 2, marginRight: 10 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: C.navy },
  desc: { fontSize: 13, color: C.gray, lineHeight: 20, marginBottom: 10 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: C.grayBorder },
  statVal: { fontSize: 18, fontWeight: '900', color: C.purple, marginBottom: 2 },
  statLabel: { fontSize: 10, color: C.gray, fontWeight: '600', textAlign: 'center' },
  visiTitle: { fontSize: 13, fontWeight: '800', color: C.navy, marginBottom: 6 },
  misiRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  misiDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.purple, marginTop: 7 },
  misiText: { flex: 1, fontSize: 13, color: C.gray, lineHeight: 19 },
  achieveRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  achieveBorder: { borderBottomWidth: 1, borderBottomColor: C.grayBorder },
  achieveLeft: { alignItems: 'center', gap: 4, minWidth: 50 },
  achieveYear: { fontSize: 12, fontWeight: '800', color: C.navy },
  achieveCatBadge: { backgroundColor: C.purple, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  achieveCatText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  achieveContent: { flex: 1 },
  achieveTitle: { fontSize: 14, fontWeight: '800', color: C.navy, marginBottom: 2 },
  achieveEvent: { fontSize: 12, color: C.gray },
  achieveTrophy: { fontSize: 22 },
  ctaCard: { backgroundColor: C.navy, borderRadius: 20, padding: 20, alignItems: 'center' },
  ctaTitle: { fontSize: 16, fontWeight: '900', color: '#fff', marginBottom: 6 },
  ctaSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 16 },
  ctaBtn: { backgroundColor: C.purple, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  ctaBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});

import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const MILESTONES = [
  { year: '2026', title: '1000+ Judul Buku', event: 'Capai koleksi 1000+ judul buku', category: 'Toko' },
  { year: '2025', title: 'Launching Aplikasi', event: 'Peluncuran aplikasi Toko Buku Aul', category: 'Tech' },
  { year: '2025', title: '500+ Pembeli', event: 'Melayani 500+ pembeli setia', category: 'Pencapaian' },
  { year: '2024', title: 'Toko Berdiri', event: 'Toko Buku Aul resmi dibuka', category: 'Awal' },
];

export default function TentangKamiScreen() {
  const c = useColors();
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>📚</Text></View>
        <Text style={s.heroTitle}>Tentang Kami</Text>
        <Text style={s.heroSub}>Toko Buku Aul</Text>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>Siapa Kami</Text></View>
          <Text style={s.desc}>Toko Buku Aul adalah toko buku online yang berdedikasi menyediakan buku-buku berkualitas dengan harga terjangkau. Kami percaya bahwa membaca adalah jendela dunia.</Text>
          <Text style={s.desc}>Berdiri sejak 2024, kami telah melayani ratusan pembeli dari berbagai daerah dengan koleksi lebih dari 1000 judul buku.</Text>
        </View>

        <View style={s.statsRow}>
          {[{ val: '1000+', label: 'Judul Buku' }, { val: '500+', label: 'Pembeli' }, { val: '50+', label: 'Kategori' }, { val: '2024', label: 'Berdiri' }].map((s2) => (
            <View key={s2.label} style={s.statCard}>
              <Text style={s.statVal}>{s2.val}</Text>
              <Text style={s.statLabel}>{s2.label}</Text>
            </View>
          ))}
        </View>

        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>Visi & Misi</Text></View>
          <Text style={s.visiTitle}>Visi</Text>
          <Text style={s.desc}>Menjadi toko buku online terpercaya dan menjadi pilihan utama pecinta buku di Indonesia.</Text>
          <Text style={s.visiTitle}>Misi</Text>
          {['Menyediakan buku berkualitas dengan harga terbaik', 'Memberikan pelayanan yang cepat dan ramah', 'Mendukung budaya literasi di Indonesia', 'Bekerja sama dengan penerbit terpercaya'].map((m, i) => (
            <View key={i} style={s.misiRow}>
              <View style={s.misiDot} />
              <Text style={s.misiText}>{m}</Text>
            </View>
          ))}
        </View>

        <View style={s.card}>
          <View style={s.sectionHeader}><View style={s.accent} /><Text style={s.sectionTitle}>🏆 Perjalanan Kami</Text></View>
          {MILESTONES.map((a, i) => (
            <View key={i} style={[s.achieveRow, i < MILESTONES.length - 1 && s.achieveBorder]}>
              <View style={s.achieveLeft}>
                <Text style={s.achieveYear}>{a.year}</Text>
                <View style={s.achieveCatBadge}><Text style={s.achieveCatText}>{a.category}</Text></View>
              </View>
              <View style={s.achieveContent}>
                <Text style={s.achieveTitle}>{a.title}</Text>
                <Text style={s.achieveEvent}>{a.event}</Text>
              </View>
              <Text style={s.achieveTrophy}>📚</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.ctaCard} onPress={() => router.navigate('/(tabs)/(daftar)' as any)}>
          <Text style={s.ctaTitle}>Mulai Belanja!</Text>
          <Text style={s.ctaSub}>Jelajahi ribuan buku menarik di toko kami</Text>
          <View style={s.ctaBtn}><Text style={s.ctaBtnText}>Belanja Sekarang →</Text></View>
        </TouchableOpacity>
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
  card: { backgroundColor: c.surface, borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: c.surfaceBorder },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  accent: { width: 4, height: 20, backgroundColor: c.accent, borderRadius: 2, marginRight: 10 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: c.textPrimary },
  desc: { fontSize: 13, color: c.textSecondary, lineHeight: 20, marginBottom: 10 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: c.surface, borderRadius: 16, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: c.surfaceBorder },
  statVal: { fontSize: 18, fontWeight: '900', color: c.accent, marginBottom: 2 },
  statLabel: { fontSize: 10, color: c.textSecondary, fontWeight: '600', textAlign: 'center' },
  visiTitle: { fontSize: 13, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  misiRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  misiDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.accent, marginTop: 7 },
  misiText: { flex: 1, fontSize: 13, color: c.textSecondary, lineHeight: 19 },
  achieveRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  achieveBorder: { borderBottomWidth: 1, borderBottomColor: c.surfaceBorder },
  achieveLeft: { alignItems: 'center', gap: 4, minWidth: 50 },
  achieveYear: { fontSize: 12, fontWeight: '800', color: c.textPrimary },
  achieveCatBadge: { backgroundColor: c.accent, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  achieveCatText: { color: c.white, fontSize: 9, fontWeight: '800' },
  achieveContent: { flex: 1 },
  achieveTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  achieveEvent: { fontSize: 12, color: c.textSecondary },
  achieveTrophy: { fontSize: 22 },
  ctaCard: { backgroundColor: c.navy, borderRadius: 20, padding: 20, alignItems: 'center' },
  ctaTitle: { fontSize: 16, fontWeight: '900', color: c.textPrimary, marginBottom: 6 },
  ctaSub: { fontSize: 13, color: c.textMuted, textAlign: 'center', marginBottom: 16 },
  ctaBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  ctaBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
}));

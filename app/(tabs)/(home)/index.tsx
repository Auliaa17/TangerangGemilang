import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Logo from '../../../components/Logo';
import { C } from '../../../constants/theme';
import { getAnnouncements, type Announcement } from '../../../services/announcements';

const CATEGORIES = [
  { label: 'U-12', sub: '≤ 12 tahun', color: '#1a2f5e' },
  { label: 'U-14', sub: '≤ 14 tahun', color: '#0d2347' },
  { label: 'U-16', sub: '≤ 16 tahun', color: '#0a1a3a' },
  { label: 'U-18', sub: '≤ 18 tahun', color: '#071530' },
  { label: 'Senior', sub: '> 18 tahun', color: '#050e22' },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function HomeScreen() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnnouncements()
      .then(r => setAnnouncements(r.announcements.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>

      {/* Hero */}
      <View style={s.hero}>
        <Logo size={96} />
        <Text style={s.heroTitle}>Tangerang Gemilang</Text>
        <Text style={s.heroSub}>Sekolah Bola Voli  ·  Est. 2015</Text>
        <View style={s.statsRow}>
          {[['200+','Atlet'],['5','Kategori'],['10+','Prestasi'],['2015','Berdiri']].map(([v,l]) => (
            <View key={l} style={s.statItem}>
              <Text style={s.statVal}>{v}</Text>
              <Text style={s.statLabel}>{l}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={s.body}>

        {/* Quick Actions */}
        <View style={s.quickRow}>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>📝</Text>
            <Text style={s.quickLabel}>Daftar{'\n'}Sekarang</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.push('/(tabs)/(jadwal)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>📅</Text>
            <Text style={s.quickLabel}>Jadwal{'\n'}Latihan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.push('/(tabs)/(info)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>ℹ️</Text>
            <Text style={s.quickLabel}>Tentang{'\n'}Kami</Text>
          </TouchableOpacity>
        </View>

        {/* Kategori */}
        <Text style={s.sectionTitle}>Kategori Usia</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={s.catScroll} contentContainerStyle={s.catContent}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity key={cat.label}
              style={[s.catCard, { backgroundColor: cat.color }]}
              onPress={() => router.push('/(tabs)/(daftar)' as any)}
              activeOpacity={0.85}>
              <Text style={s.catLabel}>{cat.label}</Text>
              <Text style={s.catSub}>{cat.sub}</Text>
              <Text style={s.catArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Pengumuman */}
        <Text style={s.sectionTitle}>📢 Pengumuman</Text>
        {loading && <ActivityIndicator color={C.accent} style={{ marginVertical: 20 }} />}
        {!loading && announcements.length === 0 && (
          <Text style={s.emptyText}>Belum ada pengumuman.</Text>
        )}
        {announcements.map(a => (
          <View key={a.id} style={[s.annCard, a.priority === 'penting' && s.annPenting]}>
            {a.priority === 'penting' && (
              <View style={s.annBadge}><Text style={s.annBadgeText}>PENTING</Text></View>
            )}
            <Text style={s.annTitle}>{a.title}</Text>
            <Text style={s.annBody} numberOfLines={3}>{a.content}</Text>
            <Text style={s.annDate}>{fmtDate(a.created_at)}</Text>
          </View>
        ))}

        {/* CTA */}
        <TouchableOpacity style={s.cta}
          onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
          <Logo size={44} />
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>Bergabung Sekarang</Text>
            <Text style={s.ctaSub}>Daftar gratis, raih prestasi bersama kami</Text>
          </View>
          <Text style={s.ctaArrow}>→</Text>
        </TouchableOpacity>

      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },

  hero: {
    backgroundColor: C.purpleLight,
    paddingTop: 52, paddingBottom: 24, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    alignItems: 'center', gap: 6,
  },
  heroTitle: { fontSize: 21, fontWeight: '900', color: '#fff', letterSpacing: 0.3 },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 14 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 14,
    paddingVertical: 12, width: '100%',
  },
  statItem: { alignItems: 'center', flex: 1 },
  statVal: { fontSize: 16, fontWeight: '900', color: '#fff' },
  statLabel: { fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: '600', marginTop: 1 },

  body: { padding: 16, paddingTop: 18 },

  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  quickBtn: {
    flex: 1, backgroundColor: '#111c2d', borderRadius: 14,
    padding: 13, alignItems: 'center', gap: 6,
    borderWidth: 1, borderColor: '#1e2d42',
  },
  quickIcon: { fontSize: 22 },
  quickLabel: { fontSize: 11, fontWeight: '700', color: '#cdd9e5', textAlign: 'center', lineHeight: 16 },

  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#e8f0fe', marginBottom: 12 },

  catScroll: { marginHorizontal: -16, marginBottom: 22 },
  catContent: { paddingHorizontal: 16, gap: 10 },
  catCard: {
    width: 108, borderRadius: 14, padding: 13,
    minHeight: 88, justifyContent: 'space-between',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)',
  },
  catLabel: { fontSize: 18, fontWeight: '900', color: '#fff' },
  catSub: { fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
  catArrow: { fontSize: 12, color: C.accentLight, marginTop: 6 },

  annCard: {
    backgroundColor: '#111c2d', borderRadius: 14, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: '#1e2d42',
  },
  annPenting: { borderColor: C.accent },
  annBadge: {
    alignSelf: 'flex-start', backgroundColor: C.accent,
    borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, marginBottom: 7,
  },
  annBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  annTitle: { fontSize: 13, fontWeight: '800', color: '#e8f0fe', marginBottom: 5 },
  annBody: { fontSize: 12, color: '#7a9ab8', lineHeight: 18, marginBottom: 5 },
  annDate: { fontSize: 11, color: '#3a5a7a' },

  emptyText: { color: '#3a5a7a', textAlign: 'center', marginBottom: 16, fontSize: 13 },

  cta: {
    backgroundColor: '#111c2d', borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4,
    borderWidth: 1, borderColor: C.accent,
  },
  ctaTitle: { fontSize: 14, fontWeight: '800', color: '#fff', marginBottom: 2 },
  ctaSub: { fontSize: 12, color: '#7a9ab8' },
  ctaArrow: { fontSize: 20, color: C.accent, fontWeight: '800' },
});

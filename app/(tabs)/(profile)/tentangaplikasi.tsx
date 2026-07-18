import { router } from 'expo-router';
import { Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

export default function TentangAplikasiScreen() {
  const c = useColors();
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}><Text style={s.backText}>← Kembali</Text></TouchableOpacity>
        <View style={s.logoWrap}><Text style={s.logoEmoji}>📚</Text></View>
        <Text style={s.heroTitle}>Toko Buku Aul</Text>
        <Text style={s.heroSub}>Toko Buku Online</Text>
        <View style={s.versionBadge}><Text style={s.versionText}>Versi 1.0.0</Text></View>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          <View style={s.cardHeader}><View style={s.accent} /><Text style={s.cardTitle}>Tentang Aplikasi</Text></View>
          <Text style={s.desc}>Toko Buku Aul adalah aplikasi toko buku online yang memudahkan Anda menemukan dan membeli buku favorit. Tersedia ribuan judul buku dari berbagai kategori.</Text>
          <Text style={s.desc}>Aplikasi ini dikembangkan untuk memberikan pengalaman berbelanja buku yang nyaman, aman, dan menyenangkan dengan tema coklat pink yang khas.</Text>
        </View>

        <View style={s.card}>
          <View style={s.cardHeader}><View style={s.accent} /><Text style={s.cardTitle}>Informasi Kontak</Text></View>
          {[
            { icon: '📍', label: 'Lokasi', val: 'Gramedia Tangerang City\nJl. Jend. Sudirman No.1, Tanah Tinggi\nTangerang, Banten 15113', fn: () => Linking.openURL('https://maps.google.com/?q=Gramedia+Tangerang+City') },
            { icon: '📞', label: 'Telepon', val: '+62 812-3456-7890', fn: () => Linking.openURL('tel:081234567890') },
            { icon: '✉️', label: 'Email', val: 'tokobukuaul@gmail.com', fn: () => Linking.openURL('mailto:tokobukuaul@gmail.com') },
          ].map((c, i, arr) => (
            <TouchableOpacity key={c.label}
              style={[s.contactRow, i === arr.length - 1 && { borderBottomWidth: 0 }]}
              onPress={c.fn} activeOpacity={0.7}>
              <View style={s.contactIconWrap}><Text style={s.contactIcon}>{c.icon}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.contactLabel}>{c.label}</Text>
                <Text style={s.contactVal}>{c.val}</Text>
              </View>
              <Text style={s.contactArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={s.appInfoCard}>
          <Text style={s.appInfoTitle}>📚  Toko Buku Aul</Text>
          <Text style={s.appInfoVersion}>Versi Aplikasi: 1.0.0</Text>
          <Text style={s.appInfoCopy}>© 2026 Toko Buku Aul. All rights reserved.</Text>
        </View>
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.purpleLight, alignItems: 'center', paddingTop: 52, paddingBottom: 32, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  logoWrap: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 14, marginTop: 20, borderWidth: 2, borderColor: c.accent },
  logoEmoji: { fontSize: 44 },
  heroTitle: { fontSize: 24, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 12 },
  versionBadge: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: c.accent },
  versionText: { color: c.accentLight, fontSize: 12, fontWeight: '700' },
  body: { padding: 16 },
  card: { backgroundColor: c.surface, borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: c.surfaceBorder },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  accent: { width: 4, height: 20, backgroundColor: c.accent, borderRadius: 2, marginRight: 10 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: c.textPrimary },
  desc: { fontSize: 13, color: c.textSecondary, lineHeight: 20, marginBottom: 10 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.surfaceBorder, gap: 12 },
  contactIconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: c.purpleDark, alignItems: 'center', justifyContent: 'center' },
  contactIcon: { fontSize: 20 },
  contactLabel: { fontSize: 11, color: c.textMuted, fontWeight: '600', marginBottom: 2 },
  contactVal: { fontSize: 13, fontWeight: '700', color: c.textPrimary, lineHeight: 18 },
  contactArrow: { fontSize: 20, color: c.textMuted },
  appInfoCard: { backgroundColor: c.purpleLight, borderRadius: 20, padding: 20, alignItems: 'center', marginBottom: 4, borderWidth: 1, borderColor: c.surfaceBorder },
  appInfoTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, textAlign: 'center', marginBottom: 8 },
  appInfoVersion: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  appInfoCopy: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },
}));

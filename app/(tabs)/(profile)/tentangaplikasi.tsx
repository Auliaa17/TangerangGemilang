import { router } from 'expo-router';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const COACHES = [
  { name: 'Budi Santoso', categories: 'U-12 / U-14', specialty: 'Teknik Dasar & Junior' },
  { name: 'Hendra Prasetyo', categories: 'U-16', specialty: 'Pengembangan Atlet Muda' },
  { name: 'Dewi Anggraini', categories: 'U-18', specialty: 'Taktik & Strategi' },
  { name: 'Agus Wijaya', categories: 'Senior', specialty: 'Kompetisi & Prestasi' },
];

export default function TentangAplikasiScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}><Text style={s.backText}>← Kembali</Text></TouchableOpacity>
        <View style={s.logoWrap}><Text style={s.logoEmoji}>🏐</Text></View>
        <Text style={s.heroTitle}>Tangerang Gemilang</Text>
        <Text style={s.heroSub}>Sekolah Bola Voli</Text>
        <View style={s.versionBadge}><Text style={s.versionText}>Versi 1.0.0</Text></View>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          <View style={s.cardHeader}><View style={s.accent} /><Text style={s.cardTitle}>Tentang Kami</Text></View>
          <Text style={s.desc}>Sekolah Bola Voli Tangerang Gemilang adalah lembaga pendidikan olahraga yang berdedikasi untuk mencetak atlet bola voli berprestasi dari Kota Tangerang dan sekitarnya.</Text>
          <Text style={s.desc}>Berdiri sejak 2015, kami telah membina ratusan atlet muda dari U-12 hingga Senior dengan program latihan terstruktur dan pelatih berpengalaman.</Text>
        </View>

        <View style={s.card}>
          <View style={s.cardHeader}><View style={s.accent} /><Text style={s.cardTitle}>Informasi Kontak</Text></View>
          {[
            { icon: '📍', label: 'Lokasi', val: 'GOR Tangerang Gemilang\nJl. Bola Voli No. 1, Tangerang', fn: () => Linking.openURL('https://maps.google.com/?q=GOR+Tangerang') },
            { icon: '📞', label: 'Telepon', val: '+62 821-1234-5678', fn: () => Linking.openURL('tel:+6282112345678') },
            { icon: '✉️', label: 'Email', val: 'info@voligemilang.id', fn: () => Linking.openURL('mailto:info@voligemilang.id') },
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

        <View style={s.card}>
          <View style={s.cardHeader}><View style={s.accent} /><Text style={s.cardTitle}>Tim Pelatih</Text></View>
          {COACHES.map((coach, idx) => (
            <View key={coach.name} style={[s.coachRow, idx < COACHES.length - 1 && s.coachBorder]}>
              <View style={s.coachIconWrap}><Text style={{ fontSize: 22 }}>🏐</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.coachName}>{coach.name}</Text>
                <Text style={s.coachSpecialty}>{coach.specialty}</Text>
              </View>
              <View style={s.coachBadge}><Text style={s.coachBadgeText}>{coach.categories}</Text></View>
            </View>
          ))}
        </View>

        <View style={s.appInfoCard}>
          <Text style={s.appInfoTitle}>🏐  Sekolah Bola Voli Tangerang Gemilang</Text>
          <Text style={s.appInfoVersion}>Versi Aplikasi: 1.0.0</Text>
          <Text style={s.appInfoCopy}>© 2025 Tangerang Gemilang. All rights reserved.</Text>
        </View>
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },
  hero: { backgroundColor: C.purpleLight, alignItems: 'center', paddingTop: 52, paddingBottom: 32, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  logoWrap: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 14, marginTop: 20, borderWidth: 2, borderColor: C.accent },
  logoEmoji: { fontSize: 44 },
  heroTitle: { fontSize: 24, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 12 },
  versionBadge: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: C.accent },
  versionText: { color: C.accentLight, fontSize: 12, fontWeight: '700' },
  body: { padding: 16 },
  card: { backgroundColor: '#111c2d', borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#1e2d42' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  accent: { width: 4, height: 20, backgroundColor: C.accent, borderRadius: 2, marginRight: 10 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: '#fff' },
  desc: { fontSize: 13, color: '#7a9ab8', lineHeight: 20, marginBottom: 10 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1e2d42', gap: 12 },
  contactIconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#0d1829', alignItems: 'center', justifyContent: 'center' },
  contactIcon: { fontSize: 20 },
  contactLabel: { fontSize: 11, color: '#5a7a9a', fontWeight: '600', marginBottom: 2 },
  contactVal: { fontSize: 13, fontWeight: '700', color: '#fff', lineHeight: 18 },
  contactArrow: { fontSize: 20, color: '#2a3f5f' },
  coachRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  coachBorder: { borderBottomWidth: 1, borderBottomColor: '#1e2d42' },
  coachIconWrap: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0d1829', alignItems: 'center', justifyContent: 'center' },
  coachName: { fontSize: 14, fontWeight: '800', color: '#fff', marginBottom: 2 },
  coachSpecialty: { fontSize: 11, color: '#7a9ab8' },
  coachBadge: { backgroundColor: C.accent, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  coachBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  appInfoCard: { backgroundColor: C.purpleLight, borderRadius: 20, padding: 20, alignItems: 'center', marginBottom: 4, borderWidth: 1, borderColor: '#1e3050' },
  appInfoTitle: { fontSize: 14, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 8 },
  appInfoVersion: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  appInfoCopy: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },
});

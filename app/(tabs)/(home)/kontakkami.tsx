import { router } from 'expo-router';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const CONTACTS = [
  { icon: '📍', label: 'Alamat', value: 'GOR Tangerang Gemilang\nJl. Bola Voli No. 1, Tangerang', action: () => Linking.openURL('https://maps.google.com/?q=GOR+Tangerang') },
  { icon: '📞', label: 'Telepon', value: '+62 821-1234-5678', action: () => Linking.openURL('tel:+6282112345678') },
  { icon: '✉️', label: 'Email', value: 'info@voligemilang.id', action: () => Linking.openURL('mailto:info@voligemilang.id') },
  { icon: '📱', label: 'WhatsApp', value: '+62 821-1234-5678', action: () => Linking.openURL('https://wa.me/6282112345678') },
  { icon: '🕐', label: 'Jam Operasional', value: 'Senin – Jumat: 08.00 – 20.00\nSabtu – Minggu: 07.00 – 18.00', action: null },
];

export default function KontakKamiScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>📞</Text></View>
        <Text style={s.heroTitle}>Kontak Kami</Text>
        <Text style={s.heroSub}>Kami siap membantu Anda</Text>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          {CONTACTS.map((c, i) => (
            <TouchableOpacity
              key={c.label}
              style={[s.row, i < CONTACTS.length - 1 && s.rowBorder]}
              onPress={c.action ?? undefined}
              disabled={!c.action}
              activeOpacity={c.action ? 0.7 : 1}
            >
              <View style={s.iconWrap}><Text style={s.rowIcon}>{c.icon}</Text></View>
              <View style={s.rowContent}>
                <Text style={s.rowLabel}>{c.label}</Text>
                <Text style={s.rowValue}>{c.value}</Text>
              </View>
              {c.action && <Text style={s.rowArrow}>›</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <View style={s.mapCard}>
          <Text style={s.mapTitle}>📍 Lokasi Kami</Text>
          <Text style={s.mapDesc}>GOR Tangerang Gemilang terletak di pusat kota Tangerang, mudah diakses dengan transportasi umum maupun kendaraan pribadi.</Text>
          <TouchableOpacity style={s.mapBtn} onPress={() => Linking.openURL('https://maps.google.com/?q=GOR+Tangerang')}>
            <Text style={s.mapBtnText}>Buka di Google Maps →</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.purpleBg },
  hero: { backgroundColor: C.navy, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 14, borderWidth: 1, borderColor: C.grayBorder, overflow: 'hidden', shadowColor: C.navy, shadowOpacity: 0.07, shadowRadius: 8, elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: C.grayBorder },
  iconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  rowIcon: { fontSize: 20 },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: 11, color: C.gray, fontWeight: '600', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  rowValue: { fontSize: 13, fontWeight: '700', color: C.navy, lineHeight: 18 },
  rowArrow: { fontSize: 20, color: '#ccc' },
  mapCard: { backgroundColor: C.navy, borderRadius: 20, padding: 20 },
  mapTitle: { fontSize: 16, fontWeight: '800', color: '#fff', marginBottom: 8 },
  mapDesc: { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 19, marginBottom: 16 },
  mapBtn: { backgroundColor: C.purple, paddingVertical: 12, borderRadius: 14, alignItems: 'center' },
  mapBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});

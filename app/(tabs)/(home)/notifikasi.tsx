import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const NOTIFS = [
  { id: '1', icon: '📢', title: 'Pendaftaran Dibuka!', body: 'Pendaftaran atlet baru Tangerang Gemilang kini resmi dibuka. Segera daftar sebelum kuota habis!', time: '2 jam lalu', unread: true },
  { id: '2', icon: '📅', title: 'Jadwal Latihan Diperbarui', body: 'Jadwal latihan U-16 untuk bulan Juli 2026 telah diperbarui. Cek tab Jadwal untuk info lengkapnya.', time: '1 hari lalu', unread: true },
  { id: '3', icon: '🏆', title: 'Selamat Tim U-16!', body: 'Tim U-16 berhasil meraih Juara 2 Turnamen Voli Pelajar Banten 2026.', time: '3 hari lalu', unread: false },
  { id: '4', icon: '✅', title: 'Pendaftaran Diterima', body: 'Selamat! Pendaftaran Anda telah diterima. Silakan hadir pada sesi seleksi tanggal 5 Juli 2026.', time: '5 hari lalu', unread: false },
];

export default function NotifikasiScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>🔔</Text></View>
        <Text style={s.heroTitle}>Notifikasi</Text>
        <Text style={s.heroSub}>{NOTIFS.filter(n => n.unread).length} notifikasi belum dibaca</Text>
      </View>

      <View style={s.body}>
        {NOTIFS.map((n) => (
          <View key={n.id} style={[s.card, n.unread && s.cardUnread]}>
            <View style={s.cardLeft}>
              <View style={[s.iconWrap, n.unread && s.iconWrapActive]}>
                <Text style={s.cardIcon}>{n.icon}</Text>
              </View>
              {n.unread && <View style={s.dot} />}
            </View>
            <View style={s.cardContent}>
              <Text style={s.cardTitle}>{n.title}</Text>
              <Text style={s.cardBody}>{n.body}</Text>
              <Text style={s.cardTime}>{n.time}</Text>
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
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.grayBorder, gap: 12, shadowColor: C.purple, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardUnread: { borderColor: C.purpleLight, backgroundColor: C.purpleSoft },
  cardLeft: { alignItems: 'center', gap: 4 },
  iconWrap: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.grayLight, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: C.purple },
  cardIcon: { fontSize: 22 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.purple },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: C.navy, marginBottom: 4 },
  cardBody: { fontSize: 13, color: C.gray, lineHeight: 18, marginBottom: 6 },
  cardTime: { fontSize: 11, color: '#aaa', fontWeight: '600' },
});

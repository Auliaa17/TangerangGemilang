import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const NOTIFS = [
  { id: '1', icon: '📢', title: 'Promo Akhir Bulan!', body: 'Dapatkan diskon 20% untuk semua buku fiksi. Promo berlaku sampai 31 Juli 2026!', time: '2 jam lalu', unread: true },
  { id: '2', icon: '📦', title: 'Pesanan Dikirim', body: 'Pesanan #INV-001 sudah dikirim. Cek tab Pesanan untuk nomor resi.', time: '1 hari lalu', unread: true },
  { id: '3', icon: '📚', title: 'Buku Baru Masuk!', body: 'Koleksi buku terbaru sudah tersedia. Ada 15 judul baru yang wajib kamu cek!', time: '3 hari lalu', unread: false },
  { id: '4', icon: '⭐', title: 'Beri Rating', body: 'Yuk beri rating untuk buku "Atomic Habits" yang baru kamu beli.', time: '5 hari lalu', unread: false },
];

export default function NotifikasiScreen() {
  const c = useColors();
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

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.accent, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  card: { flexDirection: 'row', backgroundColor: c.surface, borderRadius: 18, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: c.surfaceBorder, gap: 12 },
  cardUnread: { borderColor: c.accentLight, backgroundColor: c.navyLight },
  cardLeft: { alignItems: 'center', gap: 4 },
  iconWrap: { width: 46, height: 46, borderRadius: 23, backgroundColor: c.grayLight, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: c.accent },
  cardIcon: { fontSize: 22 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.accent },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 4 },
  cardBody: { fontSize: 13, color: c.textSecondary, lineHeight: 18, marginBottom: 6 },
  cardTime: { fontSize: 11, color: c.textMuted, fontWeight: '600' },
}));

import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const ORDERS = [
  { id: 'INV-001', date: '5 Jul 2026', items: 'Laskar Pelangi, Bumi Manusia', total: 'Rp 180.000', status: 'Dikirim', color: '#3b82f6', emoji: '📦' },
  { id: 'INV-002', date: '2 Jul 2026', items: 'Atomic Habits', total: 'Rp 120.000', status: 'Diproses', color: '#f59e0b', emoji: '⏳' },
  { id: 'INV-003', date: '28 Jun 2026', items: 'Pulang, Si Kancil', total: 'Rp 113.000', status: 'Selesai', color: '#10b981', emoji: '✅' },
];

export default function StatusScreen() {
  const c = useColors();

  return (
    <View style={s.container}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>📊</Text></View>
        <Text style={s.heroTitle}>Riwayat Pesanan</Text>
        <Text style={s.heroSub}>Pantau status pesanan kamu</Text>
      </View>

      <ScrollView style={s.list} contentContainerStyle={s.listContent} showsVerticalScrollIndicator={false}>
        {ORDERS.map((order) => (
          <View key={order.id} style={s.card}>
            <View style={s.cardTop}>
              <View style={{ flex: 1 }}>
                <Text style={s.cardId}>{order.id}</Text>
                <Text style={s.cardDate}>{order.date}</Text>
              </View>
              <View style={[s.badge, { backgroundColor: order.color + '20' }]}>
                <Text style={[s.badgeText, { color: order.color }]}>{order.emoji} {order.status}</Text>
              </View>
            </View>
            <Text style={s.cardItems}>{order.items}</Text>
            <Text style={s.cardTotal}>{order.total}</Text>
          </View>
        ))}
        <TouchableOpacity style={s.newBtn} onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
          <Text style={s.newBtnText}>+  Belanja Lagi</Text>
        </TouchableOpacity>
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.purpleLight, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: c.accent },
  heroEmoji: { fontSize: 34 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.65)', textAlign: 'center' },
  list: { flex: 1 },
  listContent: { padding: 16 },
  card: { backgroundColor: c.surface, borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: c.surfaceBorder },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  cardId: { fontSize: 15, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  cardDate: { fontSize: 12, color: c.textMuted },
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  badgeText: { fontSize: 11, fontWeight: '800' },
  cardItems: { fontSize: 13, color: c.textSecondary, marginBottom: 6, lineHeight: 18 },
  cardTotal: { fontSize: 15, fontWeight: '900', color: c.accent },
  newBtn: { borderWidth: 2, borderColor: c.accent, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 4, backgroundColor: c.purpleDark },
  newBtnText: { color: c.accentLight, fontWeight: '800', fontSize: 14 },
}));

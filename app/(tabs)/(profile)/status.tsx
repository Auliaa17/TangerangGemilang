import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';
import { getMyRegistrations, type Registration } from '../../../services/registrations';

type SK = 'pending' | 'diterima' | 'ditolak';
const STATUS: Record<SK, { label: string; color: string; bg: string; icon: string }> = {
  pending:  { label: 'Menunggu Verifikasi', color: C.orange, bg: C.orangeBg, icon: '⏳' },
  diterima: { label: 'Diterima',            color: C.green,  bg: C.greenBg,  icon: '✅' },
  ditolak:  { label: 'Ditolak',             color: C.red,    bg: C.redBg,    icon: '✗'  },
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function RegCard({ item }: { item: Registration }) {
  const cfg = STATUS[(item.status as SK)] ?? STATUS.pending;
  return (
    <View style={s.card}>
      <View style={s.cardTop}>
        <View style={{ flex: 1 }}>
          <Text style={s.cardName}>{item.full_name}</Text>
          <Text style={s.cardSub}>{item.category}  ·  {item.position}</Text>
        </View>
        <View style={[s.badge, { backgroundColor: cfg.bg }]}>
          <Text style={[s.badgeText, { color: cfg.color }]}>{cfg.icon}  {cfg.label}</Text>
        </View>
      </View>
      <View style={s.cardDivider} />
      <View style={s.cardBottom}>
        <View style={s.detail}><Text style={s.detailLabel}>Pengalaman</Text><Text style={s.detailValue}>{item.experience}</Text></View>
        <View style={s.detail}><Text style={s.detailLabel}>Gender</Text><Text style={s.detailValue}>{item.gender}</Text></View>
        <View style={s.detail}><Text style={s.detailLabel}>Terdaftar</Text><Text style={s.detailValue}>{fmtDate(item.created_at)}</Text></View>
      </View>
    </View>
  );
}

export default function StatusScreen() {
  const [regs, setRegs] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setError('');
    try { const res = await getMyRegistrations(); setRegs(res.registrations); }
    catch (e: any) { setError(e?.message ?? 'Gagal memuat data'); }
  }, []);

  useEffect(() => { setLoading(true); fetchData().finally(() => setLoading(false)); }, [fetchData]);
  const onRefresh = useCallback(async () => { setRefreshing(true); await fetchData(); setRefreshing(false); }, [fetchData]);

  return (
    <View style={s.container}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>📊</Text></View>
        <Text style={s.heroTitle}>Status Pendaftaran</Text>
        <Text style={s.heroSub}>Pantau perkembangan pendaftaran Anda</Text>
      </View>

      {loading ? (
        <View style={s.center}><ActivityIndicator color={C.accent} size="large" /><Text style={s.loadingText}>Memuat data...</Text></View>
      ) : error !== '' ? (
        <View style={s.center}>
          <Text style={{ fontSize: 44, marginBottom: 10 }}>😕</Text>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={() => { setLoading(true); fetchData().finally(() => setLoading(false)); }}>
            <Text style={s.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : regs.length === 0 ? (
        <View style={s.center}>
          <Text style={{ fontSize: 56, marginBottom: 14 }}>📋</Text>
          <Text style={s.emptyTitle}>Belum Ada Pendaftaran</Text>
          <Text style={s.emptyText}>Anda belum memiliki riwayat pendaftaran.{'\n'}Daftar sekarang dan bergabung bersama kami!</Text>
          <TouchableOpacity style={s.daftarBtn} onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
            <Text style={s.daftarBtnText}>📝  Daftar Sekarang</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView style={s.list} contentContainerStyle={s.listContent} showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[C.accent]} tintColor={C.accent} />}>
          <Text style={s.countText}>{regs.length} pendaftaran</Text>
          {regs.map((r) => <RegCard key={r.id} item={r} />)}
          <TouchableOpacity style={s.newBtn} onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
            <Text style={s.newBtnText}>+  Pendaftaran Baru</Text>
          </TouchableOpacity>
          <View style={{ height: 32 }} />
        </ScrollView>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },
  hero: { backgroundColor: C.purpleLight, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: C.accent },
  heroEmoji: { fontSize: 34 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.65)', textAlign: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  loadingText: { marginTop: 12, color: '#7a9ab8', fontSize: 14 },
  errorText: { color: C.red, fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: C.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 8 },
  emptyText: { color: '#7a9ab8', fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  daftarBtn: { backgroundColor: C.accent, paddingVertical: 14, paddingHorizontal: 32, borderRadius: 18, shadowColor: C.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 4 },
  daftarBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  list: { flex: 1 },
  listContent: { padding: 16 },
  countText: { fontSize: 12, color: '#5a7a9a', fontWeight: '600', marginBottom: 12, textAlign: 'right' },
  card: { backgroundColor: '#111c2d', borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#1e2d42' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  cardName: { fontSize: 15, fontWeight: '800', color: '#fff', marginBottom: 3 },
  cardSub: { fontSize: 12, color: '#7a9ab8' },
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  badgeText: { fontSize: 11, fontWeight: '800' },
  cardDivider: { height: 1, backgroundColor: '#1e2d42', marginVertical: 12 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  detail: { alignItems: 'center' },
  detailLabel: { fontSize: 10, color: '#5a7a9a', fontWeight: '600', marginBottom: 2 },
  detailValue: { fontSize: 12, fontWeight: '700', color: '#fff' },
  newBtn: { borderWidth: 2, borderColor: C.accent, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 4, backgroundColor: '#0d1829' },
  newBtnText: { color: C.accentLight, fontWeight: '800', fontSize: 14 },
});

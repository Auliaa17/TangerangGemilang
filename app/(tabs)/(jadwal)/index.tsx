import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { C } from '../../../constants/theme';
import { getSchedules, type Schedule } from '../../../services/schedules';

const FILTERS = ['Semua', 'Selasa', 'Rabu', 'Kamis', 'Sabtu', 'Minggu'];

const DAY_COLORS: Record<string, string> = {
  'Selasa': '#0d47a1',
  'Rabu':   '#1565c0',
  'Kamis':  '#0f3460',
  'Sabtu':  '#16213e',
  'Minggu': '#0a1628',
};

const LOCATION_ICON: Record<string, string> = {
  'GOR PWS':      '🏟️',
  'GOR Sudirman': '🏛️',
};

function ScheduleCard({ item }: { item: Schedule }) {
  const color = DAY_COLORS[item.day] ?? C.purpleLight;
  const locIcon = LOCATION_ICON[item.location] ?? '📍';

  return (
    <View style={s.card}>
      <View style={[s.stripe, { backgroundColor: color }]} />
      <View style={s.cardBody}>
        {/* Hari + Waktu */}
        <View style={s.cardHeader}>
          <View style={[s.dayBadge, { backgroundColor: color }]}>
            <Text style={s.dayText}>{item.day}</Text>
          </View>
          <Text style={s.timeText}>{item.time_start} – {item.time_end}</Text>
        </View>

        {/* Nama kelompok */}
        <Text style={s.title}>{item.title}</Text>

        {/* Detail */}
        <Text style={s.meta}>{locIcon}  {item.location}</Text>
        <Text style={s.meta}>👤  {item.coach}</Text>
      </View>
    </View>
  );
}

export default function JadwalScreen() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeDay, setActiveDay] = useState('Semua');

  const load = async (day: string) => {
    setLoading(true);
    setError('');
    try {
      // API filter by category — kita pakai day sebagai filter manual di frontend
      const res = await getSchedules();
      const all = res.schedules;
      const filtered = day === 'Semua'
        ? all
        : all.filter(s => s.day === day);
      // Urutkan: Selasa → Rabu → Kamis → Sabtu → Minggu
      const ORDER = ['Selasa', 'Rabu', 'Kamis', 'Sabtu', 'Minggu'];
      filtered.sort((a, b) => ORDER.indexOf(a.day) - ORDER.indexOf(b.day));
      setSchedules(filtered);
    } catch (e: any) {
      setError(e?.message ?? 'Gagal memuat jadwal');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load('Semua'); }, []);

  return (
    <View style={s.container}>
      {/* Hero */}
      <View style={s.hero}>
        <Text style={s.heroTitle}>📅  Jadwal Latihan</Text>
        <Text style={s.heroSub}>Sekolah Bola Voli Tangerang Gemilang</Text>
        <View style={s.heroInfoRow}>
          <Text style={s.heroInfo}>🏟️ GOR PWS  ·  🏛️ GOR Sudirman</Text>
        </View>
      </View>

      {/* Filter hari */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={s.filterBar} contentContainerStyle={s.filterContent}
      >
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[s.chip, activeDay === f && s.chipActive]}
            onPress={() => { setActiveDay(f); load(f); }}
            activeOpacity={0.75}
          >
            <Text style={[s.chipText, activeDay === f && s.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Konten */}
      {loading ? (
        <View style={s.center}>
          <ActivityIndicator color={C.accent} size="large" />
          <Text style={s.loadingText}>Memuat jadwal...</Text>
        </View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorEmoji}>😕</Text>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={() => load(activeDay)}>
            <Text style={s.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : schedules.length === 0 ? (
        <View style={s.center}>
          <Text style={s.emptyEmoji}>📋</Text>
          <Text style={s.emptyTitle}>Belum Ada Jadwal</Text>
          <Text style={s.emptyText}>Tidak ada jadwal untuk hari ini.</Text>
        </View>
      ) : (
        <ScrollView
          style={s.list} contentContainerStyle={s.listContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={s.countText}>{schedules.length} sesi latihan</Text>
          {schedules.map(item => <ScheduleCard key={item.id} item={item} />)}
          <View style={{ height: 32 }} />
        </ScrollView>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },

  hero: {
    backgroundColor: C.purpleLight,
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 },
  heroInfoRow: {},
  heroInfo: { fontSize: 12, color: 'rgba(255,255,255,0.5)' },

  filterBar: { maxHeight: 54, marginTop: 14 },
  filterContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: {
    paddingVertical: 8, paddingHorizontal: 18, borderRadius: 24,
    backgroundColor: '#111c2d', borderWidth: 1.5, borderColor: '#1e3050',
  },
  chipActive: { backgroundColor: C.accent, borderColor: C.accent },
  chipText: { fontSize: 13, fontWeight: '700', color: '#5a7a9a' },
  chipTextActive: { color: '#fff' },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  loadingText: { marginTop: 12, color: '#7a9ab8', fontSize: 14 },
  errorEmoji: { fontSize: 44, marginBottom: 10 },
  errorText: { color: C.red, fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: C.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: '#fff', fontWeight: '700' },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: '#fff', marginBottom: 6 },
  emptyText: { color: '#7a9ab8', fontSize: 13, textAlign: 'center' },

  list: { flex: 1 },
  listContent: { padding: 16 },
  countText: { fontSize: 12, color: '#3a5a7a', fontWeight: '600', marginBottom: 12 },

  card: {
    flexDirection: 'row', backgroundColor: '#111c2d', borderRadius: 16,
    marginBottom: 10, overflow: 'hidden',
    borderWidth: 1, borderColor: '#1e2d42',
  },
  stripe: { width: 5 },
  cardBody: { flex: 1, padding: 13 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  dayBadge: { borderRadius: 8, paddingVertical: 4, paddingHorizontal: 10 },
  dayText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  timeText: { fontSize: 13, fontWeight: '800', color: C.accentLight },
  title: { fontSize: 14, fontWeight: '800', color: '#e8f0fe', marginBottom: 6 },
  meta: { fontSize: 12, color: '#7a9ab8', lineHeight: 18 },
});

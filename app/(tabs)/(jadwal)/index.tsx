import { useState } from 'react';
import {
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import WebContainer from '../../../components/WebContainer';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { useCart } from '../../../contexts/CartContext';

type Order = {
  id: string;
  date: string;
  items: string;
  total: string;
  status: 'dibuat' | 'diproses' | 'dikirim' | 'selesai' | 'dibatalkan';
  emoji: string;
};

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  'dibuat': { label: 'Dibuat', color: '#8b5cf6' },
  'diproses': { label: 'Diproses', color: '#f59e0b' },
  'dikirim': { label: 'Dikirim', color: '#3b82f6' },
  'selesai': { label: 'Selesai', color: '#10b981' },
  'dibatalkan': { label: 'Dibatalkan', color: '#ef4444' },
};

const FILTERS = ['Semua', 'Dibuat', 'Diproses', 'Dikirim', 'Selesai'];

export default function OrdersScreen() {
  const c = useColors();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const { orders } = useCart();

  const allOrders: Order[] = orders.map(o => ({
    id: o.id, date: o.date, items: o.items,
    total: o.total, status: o.status, emoji: o.emoji,
  }));

  const filtered = activeFilter === 'Semua'
    ? allOrders
    : allOrders.filter(o => STATUS_MAP[o.status]?.label === activeFilter);

  return (
    <View style={s.wrapper}>
    <WebContainer>
      <View style={s.container}>
      <View style={s.hero}>
        <View style={s.heroGlow} />
        <Text style={s.heroTitle}>📦 Pesanan Saya</Text>
        <Text style={s.heroSub}>{allOrders.length} pesanan total</Text>
      </View>

      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={s.filterBar} contentContainerStyle={s.filterContent}
      >
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[s.chip, activeFilter === f && s.chipActive]}
            onPress={() => setActiveFilter(f)}
            activeOpacity={0.75}
          >
            <Text style={[s.chipText, activeFilter === f && s.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={s.flowGuide}>
        {['📝 Dibuat', '⏳ Diproses', '📦 Dikirim', '✅ Selesai'].map((label, i) => (
          <View key={label} style={s.flowSeg}>
            <Text style={s.flowLabel}>{label}</Text>
            {i < 3 && <View style={s.flowArrow}><Text style={s.flowArrowText}>→</Text></View>}
          </View>
        ))}
      </View>

      <ScrollView
        style={s.list} contentContainerStyle={s.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={s.center}>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>📭</Text>
            <Text style={s.emptyTitle}>Belum Ada Pesanan</Text>
            <Text style={s.emptyText}>Kamu belum memiliki pesanan dengan status ini</Text>
          </View>
        ) : (
            filtered.map(order => {
            const st = STATUS_MAP[order.status];
            return (
              <TouchableOpacity key={order.id} style={s.card} activeOpacity={0.85}
                onPress={() => router.navigate({ pathname: '/(tabs)/(jadwal)/detail', params: { id: order.id } })}>
                <View style={s.cardHeader}>
                  <View style={s.cardLeft}>
                    <Text style={s.cardEmoji}>{order.emoji}</Text>
                    <View>
                      <Text style={s.cardId}>{order.id}</Text>
                      <Text style={s.cardDate}>{order.date}</Text>
                    </View>
                  </View>
                  <View style={[s.statusBadge, { backgroundColor: st.color + '20', borderColor: st.color }]}>
                    <Text style={[s.statusText, { color: st.color }]}>{st.label}</Text>
                  </View>
                </View>
                <Text style={s.cardItems}>{order.items}</Text>
                <Text style={s.cardTotal}>{order.total}</Text>
              </TouchableOpacity>
            );
          })
        )}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
    </WebContainer>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  container: { flex: 1 },

  hero: {
    backgroundColor: c.purpleLight,
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: c.accent,
    opacity: 0.08,
  },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)' },

  filterBar: { maxHeight: 50, marginVertical: 14 },
  filterContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: {
    paddingVertical: 7, paddingHorizontal: 18, borderRadius: 20,
    backgroundColor: c.surface, borderWidth: 1, borderColor: c.surfaceBorder,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}),
  },
  chipActive: { backgroundColor: c.accent, borderColor: c.accent },
  chipText: { fontSize: 13, fontWeight: '600', color: c.textMuted },
  chipTextActive: { color: c.white, fontWeight: '700' },

  center: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  emptyText: { color: c.textSecondary, fontSize: 13, textAlign: 'center' },

  list: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingTop: 4 },

  card: {
    backgroundColor: c.surface, borderRadius: 14, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 8,
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardEmoji: { fontSize: 28 },
  cardId: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  cardDate: { fontSize: 11, color: c.textMuted },
  statusBadge: {
    borderWidth: 1, borderRadius: 8,
    paddingHorizontal: 9, paddingVertical: 4,
  },
  statusText: { fontSize: 11, fontWeight: '800' },
  cardItems: { fontSize: 12, color: c.textSecondary, marginBottom: 6, lineHeight: 18 },
  cardTotal: { fontSize: 15, fontWeight: '900', color: c.accent },

  flowGuide: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 16, marginBottom: 12,
    backgroundColor: c.surface, borderRadius: 12,
    paddingVertical: 10, paddingHorizontal: 8,
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  flowSeg: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  flowLabel: { fontSize: 10, fontWeight: '700', color: c.textMuted },
  flowArrow: { marginHorizontal: 2 },
  flowArrowText: { fontSize: 10, color: c.textMuted },
}));

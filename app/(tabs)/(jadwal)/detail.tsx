import { useLocalSearchParams, router } from 'expo-router';
import {
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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

const STAGES = [
  { key: 'dibuat', label: 'Pesanan Dibuat', icon: '📝' },
  { key: 'diproses', label: 'Diproses', icon: '⏳' },
  { key: 'dikirim', label: 'Dikirim', icon: '📦' },
  { key: 'selesai', label: 'Selesai', icon: '✅' },
];

const STATUS_INDEX: Record<string, number> = {
  dibuat: 0,
  diproses: 1,
  dikirim: 2,
  selesai: 3,
  dibatalkan: -1,
};

export default function OrderDetailScreen() {
  const c = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders } = useCart();

  const order = orders.find(o => o.id === id) ?? null;

  const detailOrder: Order | null = order ? {
    id: order.id, date: order.date, items: order.items,
    total: order.total, status: order.status, emoji: order.emoji,
  } : null;

  if (!detailOrder) {
    return (
      <View style={[s.wrapper, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: c.textMuted, fontSize: 16 }}>Pesanan tidak ditemukan</Text>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backBtnText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentIdx = STATUS_INDEX[detailOrder.status];
  const isCancelled = detailOrder.status === 'dibatalkan';
  const isDone = detailOrder.status === 'selesai';
  const { nextStatus, deleteOrder } = useCart();

  return (
    <View style={s.wrapper}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.appbar}>
          <TouchableOpacity onPress={() => router.back()}
            style={Platform.OS === 'web' ? { ...s.appbarBtn, cursor: 'pointer' as any } : s.appbarBtn}
          >
            <Text style={s.appbarBtnText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={s.appbarTitle}>Detail Pesanan</Text>
          <View style={{ width: 80 }} />
        </View>

        <View style={s.card}>
          <View style={s.cardHeader}>
            <Text style={s.cardEmoji}>{detailOrder.emoji}</Text>
            <View style={s.cardInfo}>
              <Text style={s.cardId}>{detailOrder.id}</Text>
              <Text style={s.cardDate}>{detailOrder.date}</Text>
            </View>
          </View>
          <Text style={s.cardItems}>{detailOrder.items}</Text>
          <Text style={s.cardTotal}>{detailOrder.total}</Text>
        </View>

        {isCancelled ? (
          <View style={s.cancelBox}>
            <Text style={s.cancelIcon}>❌</Text>
            <Text style={s.cancelTitle}>Pesanan Dibatalkan</Text>
            <Text style={s.cancelDesc}>Pesanan ini telah dibatalkan dan tidak diproses lebih lanjut.</Text>
          </View>
        ) : (
          <View style={s.flowContainer}>
            <Text style={s.flowTitle}>📋 Tahapan Pesanan</Text>
            <View style={s.flowLine} />

            {STAGES.map((stage, idx) => {
              const isActive = idx === currentIdx;
              const isDone = idx < currentIdx;
              const isPending = idx > currentIdx;

              let circleStyle: any;
              let lineStyle: any;

              if (isDone) {
                circleStyle = s.circleDone;
                lineStyle = s.lineDone;
              } else if (isActive) {
                circleStyle = s.circleActive;
                lineStyle = s.lineActive;
              } else {
                circleStyle = s.circlePending;
                lineStyle = s.linePending;
              }

              return (
                <View key={stage.key} style={s.stageRow}>
                  <View style={s.stageLeft}>
                    <View style={[s.circle, circleStyle]}>
                      <Text style={[
                        s.circleIcon,
                        isDone && s.circleIconDone,
                        isActive && s.circleIconActive,
                        isPending && s.circleIconPending,
                      ]}>
                        {isDone ? '✓' : stage.icon}
                      </Text>
                    </View>
                    {idx < STAGES.length - 1 && (
                      <View style={[s.connector, lineStyle]} />
                    )}
                  </View>
                  <View style={s.stageContent}>
                    <Text style={[
                      s.stageLabel,
                      isDone && s.stageLabelDone,
                      isActive && s.stageLabelActive,
                      isPending && s.stageLabelPending,
                    ]}>
                      {stage.label}
                    </Text>
                    {isActive && (
                      <View style={s.stageBadge}>
                        <Text style={s.stageBadgeText}>Sedang diproses</Text>
                      </View>
                    )}
                    {isDone && (
                      <Text style={s.stageDate}>{detailOrder.date}</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {!isCancelled && !isDone && (
          <TouchableOpacity style={s.prosesBtn} onPress={() => {
            nextStatus(detailOrder.id);
          }} activeOpacity={0.85}>
            <Text style={s.prosesBtnText}>Proses ke tahap berikutnya →</Text>
          </TouchableOpacity>
        )}

        {isDone && (
          <View style={s.doneBox}>
            <Text style={s.doneIcon}>🎉</Text>
            <Text style={s.doneTitle}>Pesanan Selesai</Text>
            <Text style={s.doneDesc}>Terima kasih! Pesanan telah diterima.</Text>
            <TouchableOpacity style={s.deleteBtn} onPress={() => {
              deleteOrder(detailOrder.id);
              router.back();
            }} activeOpacity={0.85}>
              <Text style={s.deleteBtnText}>Hapus Pesanan</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={s.infoBox}>
          <Text style={s.infoTitle}>💡 Informasi</Text>
          <Text style={s.infoText}>
            Pesanan akan diproses setelah pembayaran dikonfirmasi. Estimasi pengiriman 3-5 hari kerja.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  scroll: { paddingBottom: 20 },

  appbar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56, paddingBottom: 12, paddingHorizontal: 16,
  },
  appbarBtn: {
    paddingVertical: 6, paddingRight: 12,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  appbarBtnText: { color: c.accent, fontSize: 15, fontWeight: '700' },
  appbarTitle: { fontSize: 17, fontWeight: '900', color: c.textPrimary },

  card: {
    backgroundColor: c.surface, borderRadius: 16,
    marginHorizontal: 16, padding: 16, marginBottom: 16,
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  cardEmoji: { fontSize: 32 },
  cardInfo: { flex: 1 },
  cardId: { fontSize: 16, fontWeight: '900', color: c.textPrimary, marginBottom: 2 },
  cardDate: { fontSize: 12, color: c.textMuted },
  cardItems: { fontSize: 13, color: c.textSecondary, marginBottom: 8, lineHeight: 19 },
  cardTotal: { fontSize: 18, fontWeight: '900', color: c.accent },

  flowContainer: {
    marginHorizontal: 16, marginBottom: 16,
    backgroundColor: c.surface, borderRadius: 16,
    padding: 20, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  flowTitle: {
    fontSize: 16, fontWeight: '900', color: c.textPrimary,
    marginBottom: 20, textAlign: 'center',
  },
  flowLine: {
    position: 'absolute', left: 44, top: 64, bottom: 40,
    width: 2, backgroundColor: c.surfaceBorder,
  },

  stageRow: { flexDirection: 'row', marginBottom: 4 },
  stageLeft: { alignItems: 'center', width: 44 },
  circle: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
    zIndex: 1,
  },
  circleDone: {
    backgroundColor: '#10b981',
  },
  circleActive: {
    backgroundColor: c.accent,
    borderWidth: 3, borderColor: c.accent + '60',
  },
  circlePending: {
    backgroundColor: c.surfaceBorder,
    borderWidth: 1.5, borderColor: c.textMuted + '40',
  },
  circleIcon: { fontSize: 16 },
  circleIconDone: { color: '#fff', fontWeight: '900' },
  circleIconActive: { color: '#fff' },
  circleIconPending: { color: c.textMuted, opacity: 0.5 },

  connector: {
    width: 2, flex: 1, minHeight: 24, marginVertical: 2,
  },
  lineDone: { backgroundColor: '#10b981' },
  lineActive: { backgroundColor: c.accent },
  linePending: { backgroundColor: c.surfaceBorder },

  stageContent: {
    flex: 1, paddingLeft: 12, paddingTop: 6, paddingBottom: 20,
  },
  stageLabel: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  stageLabelDone: { color: '#10b981' },
  stageLabelActive: { color: c.accent },
  stageLabelPending: { color: c.textMuted, opacity: 0.5 },
  stageBadge: {
    alignSelf: 'flex-start', backgroundColor: c.accent + '20',
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
  },
  stageBadgeText: { fontSize: 11, fontWeight: '700', color: c.accent },
  stageDate: { fontSize: 11, color: c.textMuted },

  cancelBox: {
    marginHorizontal: 16, marginBottom: 16,
    backgroundColor: '#ef4444' + '10', borderRadius: 16,
    padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#ef4444' + '30',
  },
  cancelIcon: { fontSize: 40, marginBottom: 10 },
  cancelTitle: { fontSize: 16, fontWeight: '900', color: '#ef4444', marginBottom: 6 },
  cancelDesc: { fontSize: 13, color: c.textMuted, textAlign: 'center', lineHeight: 19 },

  backBtn: { marginTop: 16, padding: 12 },
  backBtnText: { color: c.accent, fontWeight: '700', fontSize: 15 },

  prosesBtn: {
    marginHorizontal: 16, marginBottom: 14,
    backgroundColor: c.accent, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center',
  },
  prosesBtnText: { color: c.white, fontWeight: '800', fontSize: 15 },

  doneBox: {
    marginHorizontal: 16, marginBottom: 14,
    backgroundColor: '#10b981' + '15', borderRadius: 16,
    padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#10b981' + '30',
  },
  doneIcon: { fontSize: 44, marginBottom: 8 },
  doneTitle: { fontSize: 17, fontWeight: '900', color: '#10b981', marginBottom: 4 },
  doneDesc: { fontSize: 13, color: c.textMuted, textAlign: 'center', marginBottom: 16 },
  deleteBtn: {
    backgroundColor: '#ef4444', borderRadius: 10,
    paddingVertical: 10, paddingHorizontal: 20,
  },
  deleteBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },

  infoBox: {
    marginHorizontal: 16, marginBottom: 16,
    backgroundColor: c.surface, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  infoTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  infoText: { fontSize: 12, color: c.textSecondary, lineHeight: 18 },
}));

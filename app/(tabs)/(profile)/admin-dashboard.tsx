import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import {
  getDashboardStats,
  getTransactions,
  createTransaction,
  deleteTransaction,
  type DashboardStats,
  type Transaction,
} from '../../../services/finance';

type TabFilter = 'semua' | 'income' | 'expense';

function fmtPrice(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

// ── Bar chart mini ──
function MonthlyChart({ data, c }: { data: DashboardStats['monthly']; c: any }) {
  const max = Math.max(...data.map(m => Math.max(m.income, m.expense)), 1);
  const barW = Math.max(8, (Dimensions.get('window').width - 120) / data.length - 4);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, paddingTop: 8 }}>
      {data.map(m => {
        const ih = (m.income / max) * 100;
        const eh = (m.expense / max) * 100;
        return (
          <View key={m.month} style={{ alignItems: 'center', gap: 2 }}>
            <View style={{ alignItems: 'center', gap: 1 }}>
              <View style={{ width: barW, height: Math.max(ih * 0.8, 2), backgroundColor: c.green, borderRadius: 4 }} />
              <View style={{ width: barW, height: Math.max(eh * 0.8, 2), backgroundColor: c.red, borderRadius: 4 }} />
            </View>
            <Text style={{ fontSize: 8, color: c.textMuted, fontWeight: '600' }}>
              {m.month.slice(5)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export default function AdminDashboardScreen() {
  const c = useColors();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<TabFilter>('semua');

  // Modal tambah transaksi
  const [modalVisible, setModalVisible] = useState(false);
  const [formType, setFormType] = useState<'income' | 'expense'>('income');
  const [formAmount, setFormAmount] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const loadAll = useCallback(async () => {
    setError('');
    try {
      const [statsRes, txRes] = await Promise.all([
        getDashboardStats(),
        getTransactions(tab !== 'semua' ? tab : undefined),
      ]);
      setStats(statsRes.stats);
      setTransactions(txRes.transactions);
    } catch (e: any) {
      setError(e?.message ?? 'Gagal memuat data');
    }
  }, [tab]);

  useEffect(() => {
    setLoading(true);
    loadAll().finally(() => setLoading(false));
  }, [loadAll]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadAll();
    setRefreshing(false);
  }, [loadAll]);

  const openAddModal = (type: 'income' | 'expense') => {
    setFormType(type);
    setFormAmount('');
    setFormDesc('');
    setFormCategory('');
    setSendError('');
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    if (!formAmount.trim() || isNaN(Number(formAmount)) || Number(formAmount) <= 0) {
      setSendError('Jumlah harus angka positif'); return;
    }
    if (!formDesc.trim()) { setSendError('Deskripsi wajib diisi'); return; }
    setSending(true); setSendError('');
    try {
      await createTransaction({
        type: formType,
        amount: Number(formAmount),
        description: formDesc.trim(),
        category: formCategory.trim() || 'Umum',
      });
      setModalVisible(false);
      loadAll();
    } catch (e: any) {
      setSendError(e?.message ?? 'Gagal menyimpan');
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTransaction(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message ?? 'Gagal menghapus');
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={s.heroTitle}>📊 Dashboard Keuangan</Text>
        <Text style={s.heroSub}>Pantau pemasukan & pengeluaran toko</Text>
      </View>

      {loading ? (
        <View style={s.center}><ActivityIndicator color={c.accent} size="large" /></View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={() => { setLoading(true); loadAll().finally(() => setLoading(false)); }}>
            <Text style={s.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : !stats ? null : (
        <ScrollView
          style={s.list} contentContainerStyle={s.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[c.accent]} tintColor={c.accent} />}
        >
          {/* Summary Cards */}
          <View style={s.summaryRow}>
            <View style={[s.summaryCard, { borderColor: c.green }]}>
              <Text style={s.summaryIcon}>📈</Text>
              <Text style={s.summaryLabel}>Pemasukan</Text>
              <Text style={[s.summaryValue, { color: c.green }]}>{fmtPrice(stats.totalIncome)}</Text>
            </View>
            <View style={[s.summaryCard, { borderColor: c.red }]}>
              <Text style={s.summaryIcon}>📉</Text>
              <Text style={s.summaryLabel}>Pengeluaran</Text>
              <Text style={[s.summaryValue, { color: c.red }]}>{fmtPrice(stats.totalExpense)}</Text>
            </View>
          </View>

          <View style={[s.balanceCard, { borderColor: stats.balance >= 0 ? c.green : c.red }]}>
            <Text style={s.balanceLabel}>💰 Saldo Bersih</Text>
            <Text style={[s.balanceValue, { color: stats.balance >= 0 ? c.green : c.red }]}>
              {fmtPrice(stats.balance)}
            </Text>
            <Text style={s.balanceSub}>{stats.transactionCount} transaksi tercatat</Text>
          </View>

          {/* Grafik Bulanan */}
          <View style={s.chartCard}>
            <Text style={s.sectionTitle}>📅 Pemasukan vs Pengeluaran (6 bulan)</Text>
            <MonthlyChart data={stats.monthly} c={c} />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: c.green }} />
                <Text style={{ fontSize: 11, color: c.textMuted }}>Pemasukan</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: c.red }} />
                <Text style={{ fontSize: 11, color: c.textMuted }}>Pengeluaran</Text>
              </View>
            </View>
          </View>

          {/* Tombol tambah */}
          <View style={s.addRow}>
            <TouchableOpacity style={[s.addBtn, { backgroundColor: c.green }]} onPress={() => openAddModal('income')} activeOpacity={0.85}>
              <Text style={s.addBtnText}>+ Pemasukan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.addBtn, { backgroundColor: c.red }]} onPress={() => openAddModal('expense')} activeOpacity={0.85}>
              <Text style={s.addBtnText}>- Pengeluaran</Text>
            </TouchableOpacity>
          </View>

          {/* Filter tabs */}
          <View style={s.tabRow}>
            {(['semua', 'income', 'expense'] as TabFilter[]).map(t => (
              <TouchableOpacity
                key={t}
                style={[s.tab, tab === t && s.tabActive]}
                onPress={() => setTab(t)}
              >
                <Text style={[s.tabText, tab === t && s.tabTextActive]}>
                  {t === 'semua' ? 'Semua' : t === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Daftar transaksi */}
          {transactions.length === 0 ? (
            <View style={s.emptyWrap}>
              <Text style={{ fontSize: 36, marginBottom: 8 }}>📭</Text>
              <Text style={s.emptyTitle}>Belum Ada Transaksi</Text>
            </View>
          ) : (
            transactions.map(tx => (
              <View key={tx.id} style={[s.txCard, { borderLeftColor: tx.type === 'income' ? c.green : c.red }]}>
                <View style={s.txTop}>
                  <View style={s.txLeft}>
                    <Text style={s.txType}>{tx.type === 'income' ? '📈' : '📉'}</Text>
                    <View>
                      <Text style={s.txDesc}>{tx.description}</Text>
                      <Text style={s.txMeta}>{fmtDate(tx.date)} · {tx.category}</Text>
                    </View>
                  </View>
                  <Text style={[s.txAmount, { color: tx.type === 'income' ? c.green : c.red }]}>
                    {tx.type === 'income' ? '+' : '-'}{fmtPrice(tx.amount)}
                  </Text>
                </View>
                <TouchableOpacity style={s.deleteBtn} onPress={() => handleDelete(tx.id)}>
                  <Text style={s.deleteText}>Hapus</Text>
                </TouchableOpacity>
              </View>
            ))
          )}

          <View style={{ height: 32 }} />
        </ScrollView>
      )}

      {/* Modal Tambah */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={s.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={s.modalWrap}>
            <View style={s.modal}>
              <View style={s.modalHeader}>
                <Text style={s.modalTitle}>
                  {formType === 'income' ? '💰 Tambah Pemasukan' : '💸 Tambah Pengeluaran'}
                </Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={s.modalClose}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text style={s.modalLabel}>Jumlah (Rp) *</Text>
              <TextInput
                style={s.modalInput}
                value={formAmount}
                onChangeText={setFormAmount}
                placeholder="50000"
                placeholderTextColor={c.textMuted}
                keyboardType="numeric"
              />

              <Text style={s.modalLabel}>Deskripsi *</Text>
              <TextInput
                style={s.modalInput}
                value={formDesc}
                onChangeText={setFormDesc}
                placeholder="Penjualan buku..."
                placeholderTextColor={c.textMuted}
              />

              <Text style={s.modalLabel}>Kategori</Text>
              <TextInput
                style={s.modalInput}
                value={formCategory}
                onChangeText={setFormCategory}
                placeholder="Penjualan, Stok, Operasional..."
                placeholderTextColor={c.textMuted}
              />

              {sendError !== '' && (
                <View style={s.errBox}><Text style={s.errText}>⚠️  {sendError}</Text></View>
              )}

              <View style={s.modalButtons}>
                <TouchableOpacity style={s.cancelBtn} onPress={() => setModalVisible(false)}>
                  <Text style={s.cancelBtnText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[s.submitBtn, sending && s.submitBtnDisabled]}
                  onPress={handleSubmit} disabled={sending} activeOpacity={0.85}
                >
                  {sending
                    ? <ActivityIndicator color={c.white} size="small" />
                    : <Text style={s.submitBtnText}>Simpan</Text>
                  }
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const s = useStyles((c) => ({
  hero: {
    backgroundColor: c.purpleLight,
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start',
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, marginBottom: 12,
  },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 13 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 3 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  errorText: { color: c.red, fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: c.white, fontWeight: '700' },

  list: { flex: 1 },
  listContent: { padding: 16 },

  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  summaryCard: {
    flex: 1, backgroundColor: c.surface, borderRadius: 16, padding: 14,
    borderWidth: 1.5, alignItems: 'center',
  },
  summaryIcon: { fontSize: 24, marginBottom: 4 },
  summaryLabel: { fontSize: 11, fontWeight: '700', color: c.textMuted, marginBottom: 4 },
  summaryValue: { fontSize: 16, fontWeight: '900' },

  balanceCard: {
    backgroundColor: c.surface, borderRadius: 16, padding: 16, marginBottom: 10,
    borderWidth: 1.5, alignItems: 'center',
  },
  balanceLabel: { fontSize: 12, fontWeight: '700', color: c.textMuted, marginBottom: 6 },
  balanceValue: { fontSize: 24, fontWeight: '900', marginBottom: 4 },
  balanceSub: { fontSize: 11, color: c.textSecondary },

  chartCard: {
    backgroundColor: c.surface, borderRadius: 16, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  sectionTitle: { fontSize: 12, fontWeight: '800', color: c.textSecondary, marginBottom: 4 },

  addRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  addBtn: {
    flex: 1, paddingVertical: 12, borderRadius: 14, alignItems: 'center',
    elevation: 3,
  },
  addBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },

  tabRow: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  tab: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: c.surface, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  tabActive: { backgroundColor: c.accent, borderColor: c.accent },
  tabText: { fontSize: 12, fontWeight: '700', color: c.textMuted },
  tabTextActive: { color: c.white },

  emptyWrap: { alignItems: 'center', paddingVertical: 32 },
  emptyTitle: { fontSize: 15, fontWeight: '700', color: c.textMuted },

  txCard: {
    backgroundColor: c.surface, borderRadius: 14, padding: 12, marginBottom: 8,
    borderWidth: 1, borderColor: c.surfaceBorder, borderLeftWidth: 4,
  },
  txTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  txType: { fontSize: 20 },
  txDesc: { fontSize: 13, fontWeight: '600', color: c.textPrimary },
  txMeta: { fontSize: 10, color: c.textMuted, marginTop: 1 },
  txAmount: { fontSize: 14, fontWeight: '900' },
  deleteBtn: { alignSelf: 'flex-end', marginTop: 4 },
  deleteText: { fontSize: 11, color: c.red, fontWeight: '600' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalWrap: { justifyContent: 'flex-end' },
  modal: {
    backgroundColor: c.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 20, paddingBottom: 32, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 17, fontWeight: '900', color: c.textPrimary },
  modalClose: { fontSize: 18, color: c.textMuted, padding: 4 },
  modalLabel: { fontSize: 12, fontWeight: '700', color: c.textSecondary, marginBottom: 7 },
  modalInput: {
    backgroundColor: c.purpleDark, borderRadius: 12, padding: 12,
    fontSize: 13, color: c.textPrimary, marginBottom: 12,
    borderWidth: 1.5, borderColor: c.surfaceBorder,
  },
  errBox: {
    backgroundColor: c.surface, borderRadius: 10, padding: 10,
    marginBottom: 10, borderWidth: 1, borderColor: c.redBg,
  },
  errText: { color: c.red, fontSize: 12, fontWeight: '600' },
  modalButtons: { flexDirection: 'row', gap: 10 },
  cancelBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 14, alignItems: 'center',
    backgroundColor: c.purpleDark, borderWidth: 1.5, borderColor: c.surfaceBorder,
  },
  cancelBtnText: { color: c.textSecondary, fontWeight: '700' },
  submitBtn: {
    flex: 1.8, backgroundColor: c.accent, paddingVertical: 13,
    borderRadius: 14, alignItems: 'center',
    elevation: 4,
    boxShadow: '0 3px 6px rgba(0,0,0,0.4)',
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { color: c.white, fontWeight: '900', fontSize: 14 },
}));

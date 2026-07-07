import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { getQnA, type QnAItem } from '../../../services/qna';

const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

async function answerQuestion(id: string, answer: string) {
  const res = await fetch(`${API_BASE}/qna/${id}/answer`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answer }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal menjawab');
  return data;
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export default function AdminQnAScreen() {
  const c = useColors();
  const [items, setItems] = useState<QnAItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // Modal jawab
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<QnAItem | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await getQnA();
      setItems(res.qna);
    } catch (e: any) {
      setError(e?.message ?? 'Gagal memuat data');
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const openModal = (item: QnAItem) => {
    setSelected(item);
    setAnswerText(item.answer ?? '');
    setSendError('');
    setModalVisible(true);
  };

  const handleSend = async () => {
    if (!answerText.trim()) { setSendError('Jawaban tidak boleh kosong'); return; }
    if (!selected) return;
    setSending(true); setSendError('');
    try {
      await answerQuestion(selected.id, answerText.trim());
      setModalVisible(false);
      load();
    } catch (e: any) {
      setSendError(e?.message ?? 'Gagal menjawab');
    } finally {
      setSending(false);
    }
  };

  const unanswered = items.filter(i => !i.answer);
  const answered   = items.filter(i =>  i.answer);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={s.heroTitle}>💬 Kelola QnA</Text>
        <Text style={s.heroSub}>Jawab pertanyaan dari pengguna</Text>
        <View style={s.heroBadges}>
          <View style={s.badge}><Text style={s.badgeText}>⏳ {unanswered.length} belum dijawab</Text></View>
          <View style={[s.badge, s.badgeGreen]}><Text style={s.badgeText}>✅ {answered.length} terjawab</Text></View>
        </View>
      </View>

      {loading ? (
        <View style={s.center}><ActivityIndicator color={c.accent} size="large" /></View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={() => { setLoading(true); load().finally(() => setLoading(false)); }}>
            <Text style={s.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : items.length === 0 ? (
        <View style={s.center}>
          <Text style={{ fontSize: 48, marginBottom: 12 }}>💬</Text>
          <Text style={s.emptyTitle}>Belum Ada Pertanyaan</Text>
          <Text style={s.emptyText}>Pertanyaan dari pengguna akan muncul di sini.</Text>
        </View>
      ) : (
        <ScrollView
          style={s.list} contentContainerStyle={s.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[c.accent]} tintColor={c.accent} />}
        >
          {/* Belum dijawab */}
          {unanswered.length > 0 && (
            <>
              <Text style={s.groupLabel}>⏳  BELUM DIJAWAB ({unanswered.length})</Text>
              {unanswered.map(item => (
                <View key={item.id} style={[s.card, s.cardUnanswered]}>
                  <View style={s.cardTop}>
                    <View style={s.avatar}>
                      <Text style={s.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.name}>{item.name}</Text>
                      <Text style={s.date}>{fmtDate(item.created_at)}</Text>
                    </View>
                    <View style={s.statusDot} />
                  </View>
                  <Text style={s.questionText}>{item.question}</Text>
                  <TouchableOpacity style={s.answerBtn} onPress={() => openModal(item)} activeOpacity={0.85}>
                    <Text style={s.answerBtnText}>✏️  Tulis Jawaban</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </>
          )}

          {/* Sudah dijawab */}
          {answered.length > 0 && (
            <>
              <Text style={[s.groupLabel, { marginTop: 8 }]}>✅  SUDAH DIJAWAB ({answered.length})</Text>
              {answered.map(item => (
                <View key={item.id} style={[s.card, s.cardAnswered]}>
                  <View style={s.cardTop}>
                    <View style={[s.avatar, s.avatarAnswered]}>
                      <Text style={s.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.name}>{item.name}</Text>
                      <Text style={s.date}>{fmtDate(item.created_at)}</Text>
                    </View>
                  </View>
                  <Text style={s.questionText}>{item.question}</Text>
                  <View style={s.answerPreview}>
                    <Text style={s.answerPreviewLabel}>Jawaban:</Text>
                    <Text style={s.answerPreviewText}>{item.answer}</Text>
                  </View>
                  <TouchableOpacity style={s.editBtn} onPress={() => openModal(item)} activeOpacity={0.85}>
                    <Text style={s.editBtnText}>✏️  Edit Jawaban</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </>
          )}

          <View style={{ height: 32 }} />
        </ScrollView>
      )}

      {/* Modal Jawab */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={s.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={s.modalWrap}>
            <View style={s.modal}>
              <View style={s.modalHeader}>
                <Text style={s.modalTitle}>Tulis Jawaban</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={s.modalClose}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={s.modalQuestion}>
                <Text style={s.modalQLabel}>Pertanyaan dari <Text style={{ color: c.accentLight }}>{selected?.name}</Text>:</Text>
                <Text style={s.modalQText}>{selected?.question}</Text>
              </View>

              <Text style={s.modalInputLabel}>Jawaban *</Text>
              <TextInput
                style={s.modalInput}
                value={answerText}
                onChangeText={setAnswerText}
                placeholder="Tulis jawaban di sini..."
                placeholderTextColor={c.textMuted}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                autoFocus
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
                  onPress={handleSend} disabled={sending} activeOpacity={0.85}
                >
                  {sending
                    ? <ActivityIndicator color={c.white} size="small" />
                    : <Text style={s.submitBtnText}>Kirim Jawaban</Text>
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
  heroBadges: { flexDirection: 'row', gap: 8 },
  badge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  badgeGreen: { backgroundColor: 'rgba(74,222,128,0.15)' },
  badgeText: { color: c.textPrimary, fontSize: 12, fontWeight: '700' },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  errorText: { color: c.red, fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: c.white, fontWeight: '700' },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  emptyText: { color: c.textSecondary, fontSize: 13, textAlign: 'center' },

  list: { flex: 1 },
  listContent: { padding: 16 },

  groupLabel: {
    fontSize: 11, fontWeight: '800', color: c.textMuted,
    textTransform: 'uppercase', letterSpacing: 1,
    marginBottom: 10,
  },

  card: {
    borderRadius: 16, padding: 14, marginBottom: 10,
    borderWidth: 1,
  },
  cardUnanswered: { backgroundColor: c.surface, borderColor: c.orange },
  cardAnswered: { backgroundColor: c.surface, borderColor: c.surfaceBorder },

  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center',
  },
  avatarAnswered: { backgroundColor: c.green },
  avatarText: { color: c.white, fontSize: 14, fontWeight: '800' },
  name: { fontSize: 13, fontWeight: '700', color: c.textPrimary },
  date: { fontSize: 11, color: c.textMuted, marginTop: 1 },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: c.orange },

  questionText: { fontSize: 13, color: c.textSecondary, lineHeight: 19, marginBottom: 12 },

  answerBtn: {
    backgroundColor: c.accent, paddingVertical: 10, borderRadius: 12, alignItems: 'center',
    shadowColor: c.accent, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 3, boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
  },
  answerBtnText: { color: c.white, fontWeight: '800', fontSize: 13 },

  answerPreview: {
    backgroundColor: c.purpleDark, borderRadius: 10, padding: 10,
    marginBottom: 10, borderWidth: 1, borderColor: c.navyLight,
  },
  answerPreviewLabel: { fontSize: 10, color: c.textMuted, fontWeight: '700', marginBottom: 4, textTransform: 'uppercase' },
  answerPreviewText: { fontSize: 12, color: c.textSecondary, lineHeight: 18 },

  editBtn: {
    borderWidth: 1.5, borderColor: c.accent, paddingVertical: 9, borderRadius: 12, alignItems: 'center',
  },
  editBtnText: { color: c.accentLight, fontWeight: '700', fontSize: 13 },

  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalWrap: { justifyContent: 'flex-end' },
  modal: {
    backgroundColor: c.surface,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 20, paddingBottom: 32,
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 17, fontWeight: '900', color: c.textPrimary },
  modalClose: { fontSize: 18, color: c.textMuted, padding: 4 },

  modalQuestion: {
    backgroundColor: c.purpleDark, borderRadius: 12, padding: 12,
    marginBottom: 16, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  modalQLabel: { fontSize: 11, color: c.textMuted, fontWeight: '600', marginBottom: 5 },
  modalQText: { fontSize: 13, color: c.textSecondary, lineHeight: 19 },

  modalInputLabel: { fontSize: 12, fontWeight: '700', color: c.textSecondary, marginBottom: 7 },
  modalInput: {
    backgroundColor: c.purpleDark, borderRadius: 12, padding: 12,
    fontSize: 13, color: c.textPrimary, marginBottom: 12,
    borderWidth: 1.5, borderColor: c.surfaceBorder,
    minHeight: 110,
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
    shadowColor: c.accent, shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4, shadowRadius: 6, elevation: 4,
    boxShadow: '0 3px 6px rgba(0,0,0,0.4)',
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { color: c.white, fontWeight: '900', fontSize: 14 },
}));

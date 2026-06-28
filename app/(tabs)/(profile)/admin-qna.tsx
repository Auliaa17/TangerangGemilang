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
import { C } from '../../../constants/theme';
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
        <View style={s.center}><ActivityIndicator color={C.accent} size="large" /></View>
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
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[C.accent]} tintColor={C.accent} />}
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
                <Text style={s.modalQLabel}>Pertanyaan dari <Text style={{ color: C.accentLight }}>{selected?.name}</Text>:</Text>
                <Text style={s.modalQText}>{selected?.question}</Text>
              </View>

              <Text style={s.modalInputLabel}>Jawaban *</Text>
              <TextInput
                style={s.modalInput}
                value={answerText}
                onChangeText={setAnswerText}
                placeholder="Tulis jawaban di sini..."
                placeholderTextColor="#3a5a7a"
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
                    ? <ActivityIndicator color="#fff" size="small" />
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

const s = StyleSheet.create({
  hero: {
    backgroundColor: C.purpleLight,
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start',
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, marginBottom: 12,
  },
  backText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 3 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },
  heroBadges: { flexDirection: 'row', gap: 8 },
  badge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  badgeGreen: { backgroundColor: 'rgba(74,222,128,0.15)' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  errorText: { color: C.red, fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  retryBtn: { backgroundColor: C.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: '#fff', fontWeight: '700' },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: '#fff', marginBottom: 6 },
  emptyText: { color: '#7a9ab8', fontSize: 13, textAlign: 'center' },

  list: { flex: 1 },
  listContent: { padding: 16 },

  groupLabel: {
    fontSize: 11, fontWeight: '800', color: '#5a7a9a',
    textTransform: 'uppercase', letterSpacing: 1,
    marginBottom: 10,
  },

  card: {
    borderRadius: 16, padding: 14, marginBottom: 10,
    borderWidth: 1,
  },
  cardUnanswered: { backgroundColor: '#111c2d', borderColor: '#f59e0b' },
  cardAnswered: { backgroundColor: '#111c2d', borderColor: '#1e2d42' },

  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center',
  },
  avatarAnswered: { backgroundColor: '#16a34a' },
  avatarText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  name: { fontSize: 13, fontWeight: '700', color: '#e8f0fe' },
  date: { fontSize: 11, color: '#3a5a7a', marginTop: 1 },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#f59e0b' },

  questionText: { fontSize: 13, color: '#cdd9e5', lineHeight: 19, marginBottom: 12 },

  answerBtn: {
    backgroundColor: C.accent, paddingVertical: 10, borderRadius: 12, alignItems: 'center',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 3,
  },
  answerBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },

  answerPreview: {
    backgroundColor: '#0d2040', borderRadius: 10, padding: 10,
    marginBottom: 10, borderWidth: 1, borderColor: '#1e3a6a',
  },
  answerPreviewLabel: { fontSize: 10, color: '#5a7a9a', fontWeight: '700', marginBottom: 4, textTransform: 'uppercase' },
  answerPreviewText: { fontSize: 12, color: '#adc8e8', lineHeight: 18 },

  editBtn: {
    borderWidth: 1.5, borderColor: C.accent, paddingVertical: 9, borderRadius: 12, alignItems: 'center',
  },
  editBtnText: { color: C.accentLight, fontWeight: '700', fontSize: 13 },

  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalWrap: { justifyContent: 'flex-end' },
  modal: {
    backgroundColor: '#111c2d',
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 20, paddingBottom: 32,
    borderWidth: 1, borderColor: '#1e2d42',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 17, fontWeight: '900', color: '#fff' },
  modalClose: { fontSize: 18, color: '#5a7a9a', padding: 4 },

  modalQuestion: {
    backgroundColor: '#0d1829', borderRadius: 12, padding: 12,
    marginBottom: 16, borderWidth: 1, borderColor: '#1e3050',
  },
  modalQLabel: { fontSize: 11, color: '#5a7a9a', fontWeight: '600', marginBottom: 5 },
  modalQText: { fontSize: 13, color: '#cdd9e5', lineHeight: 19 },

  modalInputLabel: { fontSize: 12, fontWeight: '700', color: '#9ab4cc', marginBottom: 7 },
  modalInput: {
    backgroundColor: '#0d1829', borderRadius: 12, padding: 12,
    fontSize: 13, color: '#fff', marginBottom: 12,
    borderWidth: 1.5, borderColor: '#1e3050',
    minHeight: 110,
  },
  errBox: {
    backgroundColor: '#1a0e0e', borderRadius: 10, padding: 10,
    marginBottom: 10, borderWidth: 1, borderColor: '#5a1a1a',
  },
  errText: { color: '#ff7a7a', fontSize: 12, fontWeight: '600' },

  modalButtons: { flexDirection: 'row', gap: 10 },
  cancelBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 14, alignItems: 'center',
    backgroundColor: '#0d1829', borderWidth: 1.5, borderColor: '#1e3050',
  },
  cancelBtnText: { color: '#7a9ab8', fontWeight: '700' },
  submitBtn: {
    flex: 1.8, backgroundColor: C.accent, paddingVertical: 13,
    borderRadius: 14, alignItems: 'center',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4, shadowRadius: 6, elevation: 4,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { color: '#fff', fontWeight: '900', fontSize: 14 },
});

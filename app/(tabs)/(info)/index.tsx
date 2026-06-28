import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Logo from '../../../components/Logo';
import { C } from '../../../constants/theme';
import { getQnA, submitQuestion, type QnAItem } from '../../../services/qna';

const COACHES = [
  { name: 'Bambang Siswantoro',  cat: 'Senior / Putri A', role: 'Pelatih Kepala' },
  { name: 'Muhammad Rifki',      cat: 'Putri B / Putri C', role: 'Pelatih' },
  { name: 'Arif Rohman Habibie', cat: 'Putra/Putri C',    role: 'Pelatih' },
];

const PRESET_QUESTIONS = [
  'Berapa biaya pendaftaran?',
  'Kapan jadwal latihan dimulai?',
  'Apa saja syarat untuk mendaftar?',
  'Di mana lokasi latihan?',
  'Bagaimana cara mengetahui hasil seleksi?',
];

function SectionHead({ title }: { title: string }) {
  return (
    <View style={s.sectionHead}>
      <View style={s.bar} />
      <Text style={s.sectionTitle}>{title}</Text>
    </View>
  );
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function QnASection() {
  const [items, setItems] = useState<QnAItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [name, setName] = useState('');
  const [selectedQ, setSelectedQ] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const loadQnA = useCallback(async () => {
    try {
      const res = await getQnA();
      setItems(res.qna);
    } catch {
      // tetap kosong jika gagal
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => { loadQnA(); }, [loadQnA]);

  const handleSend = async () => {
    setError('');
    if (!name.trim()) { setError('Nama wajib diisi'); return; }
    if (!selectedQ) { setError('Pilih salah satu pertanyaan'); return; }
    setSending(true);
    try {
      await submitQuestion(name.trim(), selectedQ);
      setSent(true);
      setName('');
      setSelectedQ('');
      loadQnA();
      setTimeout(() => setSent(false), 3000);
    } catch (e: any) {
      setError(e?.message ?? 'Gagal mengirim pertanyaan');
    } finally {
      setSending(false);
    }
  };

  const canSend = name.trim().length > 0 && selectedQ !== '';

  return (
    <View style={s.card}>
      <SectionHead title="💬 Sesi QnA" />
      <Text style={s.qnaFormTitle}>Ada yang ingin ditanyakan? Pilih pertanyaan di bawah:</Text>

      {/* Nama */}
      <Text style={s.inputLabel}>Nama Kamu *</Text>
      <TextInput
        style={s.qnaInput}
        value={name}
        onChangeText={setName}
        placeholder="Masukkan nama kamu"
        placeholderTextColor="#3a5a7a"
      />

      {/* Pilihan pertanyaan */}
      <Text style={s.inputLabel}>Pilih Pertanyaan *</Text>
      <View style={s.presetList}>
        {PRESET_QUESTIONS.map((q) => (
          <TouchableOpacity
            key={q}
            style={[s.presetItem, selectedQ === q && s.presetItemActive]}
            onPress={() => setSelectedQ(selectedQ === q ? '' : q)}
            activeOpacity={0.8}
          >
            <View style={[s.radio, selectedQ === q && s.radioActive]}>
              {selectedQ === q && <View style={s.radioDot} />}
            </View>
            <Text style={[s.presetText, selectedQ === q && s.presetTextActive]}>
              {q}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {error !== '' && (
        <View style={s.errBox}><Text style={s.errText}>⚠️  {error}</Text></View>
      )}
      {sent && (
        <View style={s.sentBox}><Text style={s.sentText}>✅  Pertanyaan terkirim! Kami akan segera menjawab.</Text></View>
      )}

      <TouchableOpacity
        style={[s.sendBtn, (!canSend || sending) && s.sendBtnDisabled]}
        onPress={handleSend}
        disabled={!canSend || sending}
        activeOpacity={0.85}
      >
        {sending
          ? <ActivityIndicator color="#fff" size="small" />
          : <Text style={s.sendBtnText}>Kirim Pertanyaan  →</Text>
        }
      </TouchableOpacity>

      {/* Daftar Q&A */}
      <View style={s.qnaDivider} />
      <Text style={s.qnaListTitle}>Pertanyaan & Jawaban</Text>

      {loadingList && <ActivityIndicator color={C.accent} style={{ marginVertical: 12 }} />}
      {!loadingList && items.length === 0 && (
        <Text style={s.qnaEmpty}>Belum ada pertanyaan. Jadilah yang pertama!</Text>
      )}

      {items.map((item, i) => (
        <View key={item.id} style={[s.qnaItem, i < items.length - 1 && s.qnaItemBorder]}>
          <View style={s.qnaQ}>
            <View style={s.qnaAvatar}>
              <Text style={s.qnaAvatarText}>{item.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.qnaName}>{item.name}</Text>
              <Text style={s.qnaDate}>{fmtDate(item.created_at)}</Text>
            </View>
          </View>
          <Text style={s.qnaQuestionText}>❓  {item.question}</Text>
          {item.answer ? (
            <View style={s.answerBox}>
              <Text style={s.answerBadge}>🏐 Tim Tangerang Gemilang</Text>
              <Text style={s.answerText}>{item.answer}</Text>
            </View>
          ) : (
            <View style={s.waitingBox}>
              <Text style={s.waitingText}>⏳  Menunggu jawaban...</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

export default function InfoScreen() {
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <Logo size={90} />
        <Text style={s.heroTitle}>Tangerang Gemilang</Text>
        <Text style={s.heroSub}>Sekolah Bola Voli  ·  Est. 2015</Text>
      </View>

      <View style={s.body}>
        {/* Tentang */}
        <View style={s.card}>
          <SectionHead title="Tentang Kami" />
          <Text style={s.desc}>Sekolah Bola Voli Tangerang Gemilang adalah lembaga olahraga yang berdedikasi mencetak atlet berprestasi dari Tangerang dan sekitarnya, membina dari U-12 hingga Senior dengan program terstruktur dan pelatih bersertifikat.</Text>
          <View style={s.statsRow}>
            {[['200+','Atlet'],['5','Kategori'],['10+','Prestasi'],['3','Pelatih']].map(([v,l]) => (
              <View key={l} style={s.statItem}>
                <Text style={s.statVal}>{v}</Text>
                <Text style={s.statLabel}>{l}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Kontak */}
        <View style={s.card}>
          <SectionHead title="Kontak & Lokasi" />
          {[
            { icon: '📍', label: 'Alamat',   val: 'Jl. Nn, Blok AN33 No.23\nKadu Agung, Banten', fn: () => Linking.openURL('https://maps.google.com/?q=Kadu+Agung+Banten') },
            { icon: '📞', label: 'Telepon',  val: '0813-2079-396',                                 fn: () => Linking.openURL('tel:08132079396') },
            { icon: '💬', label: 'WhatsApp', val: '0851-7811-8443',                                fn: () => Linking.openURL('https://wa.me/6285178118443') },
            { icon: '✉️', label: 'Email',    val: 'tangeranggemilangvlyball@gmail.com',            fn: () => Linking.openURL('mailto:tangeranggemilangvlyball@gmail.com') },
          ].map((c, i, arr) => (
            <TouchableOpacity key={c.label}
              style={[s.row, i === arr.length - 1 && { borderBottomWidth: 0 }]}
              onPress={c.fn} activeOpacity={0.75}>
              <Text style={s.rowIcon}>{c.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.rowLabel}>{c.label}</Text>
                <Text style={s.rowVal}>{c.val}</Text>
              </View>
              <Text style={s.rowArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pelatih */}
        <View style={s.card}>
          <SectionHead title="Tim Pelatih" />
          {COACHES.map((c, i) => (
            <View key={c.name} style={[s.coachRow, i < COACHES.length - 1 && s.rowBorder]}>
              <View style={s.coachIcon}><Text style={{ fontSize: 18 }}>🏐</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.coachName}>{c.name}</Text>
                <Text style={s.coachRole}>{c.role}</Text>
              </View>
              <View style={s.catBadge}><Text style={s.catBadgeText}>{c.cat}</Text></View>
            </View>
          ))}
        </View>

        {/* QnA */}
        <QnASection />

        {/* CTA */}
        <TouchableOpacity style={s.cta}
          onPress={() => router.push('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
          <Logo size={42} />
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>Daftar Sekarang</Text>
            <Text style={s.ctaSub}>Gratis & cepat, hanya 2 langkah</Text>
          </View>
          <Text style={s.ctaArrow}>→</Text>
        </TouchableOpacity>

        <Text style={s.version}>Tangerang Gemilang v1.0.0  ·  © 2025</Text>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },
  hero: {
    backgroundColor: C.purpleLight,
    paddingTop: 52, paddingBottom: 22, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    alignItems: 'center', gap: 4,
  },
  heroTitle: { fontSize: 21, fontWeight: '900', color: '#fff', marginTop: 4 },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)' },
  body: { padding: 16, paddingTop: 16 },
  card: {
    backgroundColor: '#111c2d', borderRadius: 16, padding: 15,
    marginBottom: 12, borderWidth: 1, borderColor: '#1e2d42',
  },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  bar: { width: 4, height: 15, backgroundColor: C.accent, borderRadius: 2, marginRight: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: '#e8f0fe' },
  desc: { fontSize: 13, color: '#7a9ab8', lineHeight: 20, marginBottom: 12 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: '#0d1829', borderRadius: 12, paddingVertical: 11,
  },
  statItem: { alignItems: 'center', flex: 1 },
  statVal: { fontSize: 15, fontWeight: '900', color: C.accentLight },
  statLabel: { fontSize: 10, color: '#5a7a9a', fontWeight: '600', marginTop: 1 },
  row: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#1e2d42', gap: 11,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#1e2d42' },
  rowIcon: { fontSize: 18, width: 28, textAlign: 'center' },
  rowLabel: { fontSize: 10, color: '#3a5a7a', fontWeight: '600', marginBottom: 1 },
  rowVal: { fontSize: 12, fontWeight: '600', color: '#cdd9e5', lineHeight: 17 },
  rowArrow: { fontSize: 16, color: '#1e3050' },
  coachRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 },
  coachIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#0d1829', alignItems: 'center', justifyContent: 'center' },
  coachName: { fontSize: 13, fontWeight: '800', color: '#e8f0fe', marginBottom: 1 },
  coachRole: { fontSize: 11, color: '#7a9ab8' },
  catBadge: { backgroundColor: C.accent, borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3 },
  catBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },

  // QnA
  qnaFormTitle: { fontSize: 13, color: '#7a9ab8', marginBottom: 14, lineHeight: 18 },
  inputLabel: { fontSize: 12, fontWeight: '700', color: '#9ab4cc', marginBottom: 6 },
  qnaInput: {
    backgroundColor: '#0d1829', borderRadius: 12, padding: 12,
    fontSize: 13, color: '#fff', marginBottom: 14,
    borderWidth: 1.5, borderColor: '#1e3050',
  },
  presetList: { gap: 8, marginBottom: 14 },
  presetItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#0d1829', borderRadius: 12, padding: 13,
    borderWidth: 1.5, borderColor: '#1e3050',
  },
  presetItemActive: { borderColor: C.accent, backgroundColor: 'rgba(30,144,255,0.08)' },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: '#3a5a7a',
    alignItems: 'center', justifyContent: 'center',
  },
  radioActive: { borderColor: C.accent },
  radioDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: C.accent },
  presetText: { flex: 1, fontSize: 13, color: '#7a9ab8', lineHeight: 18 },
  presetTextActive: { color: '#e8f0fe', fontWeight: '600' },

  errBox: {
    backgroundColor: '#1a0e0e', borderRadius: 10, padding: 11,
    marginBottom: 10, borderWidth: 1, borderColor: '#5a1a1a',
  },
  errText: { color: '#ff7a7a', fontSize: 12, fontWeight: '600' },
  sentBox: {
    backgroundColor: '#0a1f14', borderRadius: 10, padding: 11,
    marginBottom: 10, borderWidth: 1, borderColor: '#1a5a30',
  },
  sentText: { color: '#4ade80', fontSize: 12, fontWeight: '600' },
  sendBtn: {
    backgroundColor: C.accent, paddingVertical: 13, borderRadius: 14,
    alignItems: 'center',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35, shadowRadius: 6, elevation: 4,
  },
  sendBtnDisabled: { opacity: 0.4 },
  sendBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },

  qnaDivider: { height: 1, backgroundColor: '#1e2d42', marginVertical: 16 },
  qnaListTitle: { fontSize: 12, fontWeight: '700', color: '#5a7a9a', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 },
  qnaEmpty: { fontSize: 13, color: '#3a5a7a', textAlign: 'center', paddingVertical: 10 },
  qnaItem: { paddingVertical: 13 },
  qnaItemBorder: { borderBottomWidth: 1, borderBottomColor: '#1e2d42' },
  qnaQ: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 7 },
  qnaAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center',
  },
  qnaAvatarText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  qnaName: { fontSize: 13, fontWeight: '700', color: '#e8f0fe' },
  qnaDate: { fontSize: 11, color: '#3a5a7a', marginTop: 1 },
  qnaQuestionText: { fontSize: 13, color: '#cdd9e5', lineHeight: 19, marginBottom: 9, marginLeft: 42 },
  answerBox: {
    backgroundColor: '#0d2040', borderRadius: 11, padding: 11,
    marginLeft: 42, borderWidth: 1, borderColor: '#1e3a6a',
  },
  answerBadge: { fontSize: 11, fontWeight: '800', color: C.accentLight, marginBottom: 5 },
  answerText: { fontSize: 13, color: '#adc8e8', lineHeight: 19 },
  waitingBox: {
    backgroundColor: '#1a1a0d', borderRadius: 10, padding: 9,
    marginLeft: 42, borderWidth: 1, borderColor: '#3a3a1a',
  },
  waitingText: { fontSize: 12, color: '#7a7a3a' },

  cta: {
    backgroundColor: '#111c2d', borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12,
    borderWidth: 1, borderColor: C.accent,
  },
  ctaTitle: { fontSize: 14, fontWeight: '800', color: '#fff', marginBottom: 1 },
  ctaSub: { fontSize: 12, color: '#7a9ab8' },
  ctaArrow: { fontSize: 20, color: C.accent, fontWeight: '800' },
  version: { textAlign: 'center', fontSize: 11, color: '#1e3050', marginBottom: 4 },
});

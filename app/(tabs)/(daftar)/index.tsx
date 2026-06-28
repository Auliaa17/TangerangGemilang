import { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { C } from '../../../constants/theme';
import { submitRegistration } from '../../../services/registrations';

const CATEGORIES  = ['U-12', 'U-14', 'U-16', 'U-18', 'Senior'];
const POSITIONS   = ['Setter', 'Libero', 'Spiker', 'Blocker', 'Universal'];
const EXPERIENCES = ['Pemula', 'Menengah', 'Lanjutan'];

function Chips({
  options, value, onChange,
}: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <View style={s.chips}>
      {options.map(opt => (
        <TouchableOpacity
          key={opt}
          style={[s.chip, value === opt && s.chipActive]}
          onPress={() => onChange(opt)}
          activeOpacity={0.75}
        >
          <Text style={[s.chipText, value === opt && s.chipTextActive]}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────────
export default function DaftarScreen() {
  const [step, setStep] = useState(1); // 1 = pribadi, 2 = teknis, 3 = selesai

  // Step 1
  const [nama, setNama] = useState('');
  const [tglLahir, setTglLahir] = useState('');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan' | ''>('');
  const [noHp, setNoHp] = useState('');
  const [alamat, setAlamat] = useState('');
  const [namaOrtu, setNamaOrtu] = useState('');
  const [hpOrtu, setHpOrtu] = useState('');

  // Step 2
  const [category, setCategory] = useState('');
  const [position, setPosition] = useState('');
  const [experience, setExperience] = useState('Pemula');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nextStep = () => {
    setError('');
    if (!nama.trim()) { setError('Nama wajib diisi'); return; }
    if (!tglLahir.trim()) { setError('Tanggal lahir wajib diisi'); return; }
    if (!gender) { setError('Pilih jenis kelamin'); return; }
    if (!noHp.trim()) { setError('Nomor HP wajib diisi'); return; }
    if (!alamat.trim()) { setError('Alamat wajib diisi'); return; }
    if (!namaOrtu.trim()) { setError('Nama orang tua wajib diisi'); return; }
    if (!hpOrtu.trim()) { setError('HP orang tua wajib diisi'); return; }
    setStep(2);
  };

  const submit = async () => {
    setError('');
    if (!category) { setError('Pilih kategori usia'); return; }
    if (!position) { setError('Pilih posisi'); return; }
    setLoading(true);
    try {
      await submitRegistration({
        full_name: nama.trim(),
        birth_date: tglLahir.trim(),
        gender,
        address: alamat.trim(),
        phone: noHp.trim(),
        parent_name: namaOrtu.trim(),
        parent_phone: hpOrtu.trim(),
        category,
        position,
        experience,
        school: null,
        notes: null,
      });
      setStep(3);
    } catch (e: any) {
      setError(e?.message ?? 'Gagal mengirim pendaftaran');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setNama(''); setTglLahir(''); setGender(''); setNoHp('');
    setAlamat(''); setNamaOrtu(''); setHpOrtu('');
    setCategory(''); setPosition(''); setExperience('Pemula');
    setError(''); setStep(1);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.container} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={s.hero}>
          <Text style={s.heroTitle}>📝  Pendaftaran Atlet</Text>
          <Text style={s.heroSub}>Sekolah Bola Voli Tangerang Gemilang</Text>
          {/* Progress */}
          {step < 3 && (
            <View style={s.progress}>
              {[1, 2].map(n => (
                <View key={n} style={s.progressItem}>
                  <View style={[s.progressDot, step >= n && s.progressDotActive]}>
                    <Text style={[s.progressNum, step >= n && s.progressNumActive]}>{n}</Text>
                  </View>
                  <Text style={[s.progressLabel, step >= n && s.progressLabelActive]}>
                    {n === 1 ? 'Data Diri' : 'Info Teknis'}
                  </Text>
                  {n < 2 && <View style={[s.progressLine, step >= 2 && s.progressLineActive]} />}
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={s.body}>
          {/* ── STEP 3 SUCCESS ── */}
          {step === 3 && (
            <View style={s.successBox}>
              <Text style={s.successEmoji}>🎉</Text>
              <Text style={s.successTitle}>Pendaftaran Berhasil!</Text>
              <Text style={s.successText}>
                Terima kasih, <Text style={{ color: C.accentLight, fontWeight: '800' }}>{nama}</Text>!{'\n'}
                Pendaftaran Anda telah dikirim. Tim kami akan menghubungi Anda melalui WhatsApp <Text style={{ color: C.accentLight }}>{noHp}</Text> untuk konfirmasi lebih lanjut.
              </Text>
              <View style={s.successCard}>
                <Row label="Nama" value={nama} />
                <Row label="Kategori" value={category} />
                <Row label="Posisi" value={position} />
                <Row label="Pengalaman" value={experience} />
              </View>
              <TouchableOpacity style={s.btnPrimary} onPress={reset}>
                <Text style={s.btnPrimaryText}>Daftar Lagi</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <View>
              <Text style={s.stepTitle}>Data Diri Atlet</Text>

              <Label text="Nama Lengkap *" />
              <TextInput style={s.input} value={nama} onChangeText={setNama} placeholder="Nama lengkap atlet" placeholderTextColor="#3a5a7a" />

              <Label text="Tanggal Lahir *" />
              <TextInput style={s.input} value={tglLahir} onChangeText={setTglLahir} placeholder="YYYY-MM-DD  (cth: 2012-03-15)" placeholderTextColor="#3a5a7a" />

              <Label text="Jenis Kelamin *" />
              <View style={s.genderRow}>
                {(['Laki-laki', 'Perempuan'] as const).map(g => (
                  <TouchableOpacity
                    key={g}
                    style={[s.genderBtn, gender === g && s.genderBtnActive]}
                    onPress={() => setGender(g)}
                    activeOpacity={0.8}
                  >
                    <Text style={[s.genderText, gender === g && s.genderTextActive]}>
                      {g === 'Laki-laki' ? '♂  Laki-laki' : '♀  Perempuan'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Label text="Nomor HP / WhatsApp *" />
              <TextInput style={s.input} value={noHp} onChangeText={setNoHp} placeholder="08xxxxxxxxxx" placeholderTextColor="#3a5a7a" keyboardType="phone-pad" />

              <Label text="Alamat *" />
              <TextInput style={[s.input, s.textarea]} value={alamat} onChangeText={setAlamat} placeholder="Alamat lengkap" placeholderTextColor="#3a5a7a" multiline numberOfLines={3} textAlignVertical="top" />

              <Text style={s.dividerLabel}>─── Data Orang Tua / Wali ───</Text>

              <Label text="Nama Orang Tua *" />
              <TextInput style={s.input} value={namaOrtu} onChangeText={setNamaOrtu} placeholder="Nama orang tua atau wali" placeholderTextColor="#3a5a7a" />

              <Label text="HP Orang Tua *" />
              <TextInput style={s.input} value={hpOrtu} onChangeText={setHpOrtu} placeholder="08xxxxxxxxxx" placeholderTextColor="#3a5a7a" keyboardType="phone-pad" />

              {error !== '' && <View style={s.errBox}><Text style={s.errText}>⚠️  {error}</Text></View>}

              <TouchableOpacity style={s.btnPrimary} onPress={nextStep} activeOpacity={0.85}>
                <Text style={s.btnPrimaryText}>Lanjut  →</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <View>
              <Text style={s.stepTitle}>Informasi Teknis</Text>

              <Label text="Kategori Usia *" />
              <Chips options={CATEGORIES} value={category} onChange={setCategory} />

              <Label text="Posisi Bermain *" />
              <Chips options={POSITIONS} value={position} onChange={setPosition} />

              <Label text="Tingkat Pengalaman" />
              <Chips options={EXPERIENCES} value={experience} onChange={setExperience} />

              {/* Info box posisi */}
              <View style={s.infoBox}>
                <Text style={s.infoText}>💡  <Text style={{ fontWeight: '700' }}>Setter</Text> — pengumpan bola.  <Text style={{ fontWeight: '700' }}>Libero</Text> — bertahan.  <Text style={{ fontWeight: '700' }}>Spiker</Text> — penyerang.  <Text style={{ fontWeight: '700' }}>Blocker</Text> — pemblok.  <Text style={{ fontWeight: '700' }}>Universal</Text> — serba bisa.</Text>
              </View>

              {error !== '' && <View style={s.errBox}><Text style={s.errText}>⚠️  {error}</Text></View>}

              <View style={s.btnRow}>
                <TouchableOpacity style={s.btnSecondary} onPress={() => { setStep(1); setError(''); }} activeOpacity={0.8}>
                  <Text style={s.btnSecondaryText}>←  Kembali</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[s.btnPrimary, { flex: 1.6 }, loading && s.btnDisabled]}
                  onPress={submit} disabled={loading} activeOpacity={0.85}
                >
                  {loading
                    ? <ActivityIndicator color="#fff" size="small" />
                    : <Text style={s.btnPrimaryText}>Kirim Pendaftaran 🏐</Text>}
                </TouchableOpacity>
              </View>
            </View>
          )}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Label({ text }: { text: string }) {
  return <Text style={s.label}>{text}</Text>;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={s.successRow}>
      <Text style={s.successRowLabel}>{label}</Text>
      <Text style={s.successRowValue}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },

  hero: {
    backgroundColor: C.purpleLight,
    paddingTop: 52, paddingBottom: 24, paddingHorizontal: 20,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
  },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 20 },

  progress: { flexDirection: 'row', alignItems: 'center', gap: 0 },
  progressItem: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  progressDot: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)',
  },
  progressDotActive: { backgroundColor: C.accent, borderColor: C.accent },
  progressNum: { fontSize: 12, fontWeight: '800', color: 'rgba(255,255,255,0.5)' },
  progressNumActive: { color: '#fff' },
  progressLabel: { fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.45)' },
  progressLabelActive: { color: 'rgba(255,255,255,0.85)' },
  progressLine: { flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.15)', marginHorizontal: 4 },
  progressLineActive: { backgroundColor: C.accent },

  body: { padding: 16, paddingTop: 20 },
  stepTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 20 },

  label: { fontSize: 13, fontWeight: '700', color: '#9ab4cc', marginBottom: 7, marginTop: 4 },
  input: {
    backgroundColor: '#111c2d', borderRadius: 12, padding: 14,
    fontSize: 14, color: '#fff', marginBottom: 14,
    borderWidth: 1.5, borderColor: '#1e3050',
  },
  textarea: { height: 86, paddingTop: 12 },

  genderRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  genderBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 12,
    borderWidth: 1.5, borderColor: '#1e3050',
    alignItems: 'center', backgroundColor: '#111c2d',
  },
  genderBtnActive: { backgroundColor: C.accent, borderColor: C.accent },
  genderText: { fontSize: 14, fontWeight: '700', color: '#5a7a9a' },
  genderTextActive: { color: '#fff' },

  dividerLabel: { fontSize: 12, color: '#3a5a7a', textAlign: 'center', marginVertical: 16, letterSpacing: 1 },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: {
    paddingVertical: 9, paddingHorizontal: 18, borderRadius: 24,
    backgroundColor: '#111c2d', borderWidth: 1.5, borderColor: '#1e3050',
  },
  chipActive: { backgroundColor: C.accent, borderColor: C.accent },
  chipText: { fontSize: 13, fontWeight: '700', color: '#5a7a9a' },
  chipTextActive: { color: '#fff' },

  infoBox: {
    backgroundColor: '#0d1829', borderRadius: 12, padding: 14,
    marginBottom: 20, borderWidth: 1, borderColor: '#1e3050',
  },
  infoText: { fontSize: 12, color: '#7a9ab8', lineHeight: 19 },

  errBox: {
    backgroundColor: '#1a0e0e', borderRadius: 12, padding: 13,
    marginBottom: 14, borderWidth: 1, borderColor: '#5a1a1a',
  },
  errText: { color: '#ff7a7a', fontSize: 13, fontWeight: '600' },

  btnPrimary: {
    backgroundColor: C.accent, paddingVertical: 15, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 8, elevation: 5,
  },
  btnDisabled: { opacity: 0.6 },
  btnPrimaryText: { color: '#fff', fontWeight: '900', fontSize: 15 },
  btnSecondary: {
    flex: 1, paddingVertical: 15, borderRadius: 16, alignItems: 'center',
    backgroundColor: '#111c2d', borderWidth: 1.5, borderColor: '#1e3050',
  },
  btnSecondaryText: { color: '#9ab4cc', fontWeight: '700', fontSize: 14 },
  btnRow: { flexDirection: 'row', gap: 10 },

  // Success
  successBox: { alignItems: 'center', paddingVertical: 10 },
  successEmoji: { fontSize: 64, marginBottom: 16 },
  successTitle: { fontSize: 24, fontWeight: '900', color: '#fff', marginBottom: 10 },
  successText: { fontSize: 14, color: '#9ab4cc', textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  successCard: {
    width: '100%', backgroundColor: '#111c2d', borderRadius: 16,
    padding: 16, marginBottom: 24, borderWidth: 1, borderColor: '#1e2d42',
  },
  successRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#1e2d42',
  },
  successRowLabel: { fontSize: 13, color: '#5a7a9a', fontWeight: '600' },
  successRowValue: { fontSize: 13, color: '#fff', fontWeight: '700' },
});

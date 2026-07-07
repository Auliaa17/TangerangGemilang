import { router } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Logo from '../components/Logo';
import { useColors, type ThemeColors } from '../contexts/ThemeContext';
import { useStyles } from '../utils/useStyles';
import { register } from '../services/auth';

export default function RegisterScreen() {
  const c = useColors();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) { setError('Nama, email, dan password wajib diisi'); return; }
    setLoading(true); setError('');
    try {
      await register({ name, email, password, phone });
      router.replace('/(tabs)/(home)' as any);
    } catch (e: any) {
      setError(e?.message ?? 'Pendaftaran akun gagal');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Logo size={80} />
          <Text style={s.heroTitle}>Daftar Akun</Text>
          <Text style={s.heroSub}>Toko Buku Aul</Text>
        </View>

        <View style={s.form}>
          <Text style={s.formTitle}>Buat Akun Baru</Text>
          <Text style={s.formSub}>Isi data untuk membuat akun dan mulai berbelanja buku</Text>

          {[
            { label: 'Nama Lengkap *', value: name, set: setName, ph: 'Nama lengkap Anda', type: 'default' as const, ac: 'name' },
            { label: 'Email *', value: email, set: setEmail, ph: 'contoh@email.com', type: 'email-address' as const, ac: 'email' },
            { label: 'Nomor HP', value: phone, set: setPhone, ph: 'Contoh: 0812-3456-7890', type: 'phone-pad' as const, ac: 'tel' },
            { label: 'Password *', value: password, set: setPassword, ph: 'Min. 6 karakter', type: 'default' as const, secure: true, ac: 'new-password' },
          ].map((f) => (
            <View key={f.label}>
              <Text style={s.label}>{f.label}</Text>
              <TextInput
                style={s.input}
                value={f.value}
                onChangeText={f.set}
                placeholder={f.ph}
                placeholderTextColor={c.textSecondary}
                keyboardType={f.type}
                secureTextEntry={f.secure}
                autoCapitalize="none"
                autoComplete={f.ac as any}
              />
            </View>
          ))}

          {error !== '' && (
            <View style={s.errorBox}>
              <Text style={s.errorText}>⚠️  {error}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[s.btn, loading && s.btnDisabled]}
            onPress={handleRegister} disabled={loading}
          >
            <Text style={s.btnText}>{loading ? 'Memproses...' : 'Buat Akun'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
            <Text style={s.backBtnText}>← Sudah punya akun? Masuk</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.navy },
  content: { flexGrow: 1 },
  hero: {
    alignItems: 'center', paddingTop: 56, paddingBottom: 28,
    backgroundColor: c.navy,
  },

  heroTitle: { fontSize: 24, fontWeight: '900', color: c.textPrimary },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 3 },
  form: {
    backgroundColor: c.black,
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    padding: 28, flex: 1,
  },
  formTitle: { fontSize: 20, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  formSub: { fontSize: 13, color: c.textSecondary, marginBottom: 22, lineHeight: 19 },
  label: { fontSize: 13, fontWeight: '700', color: c.textSecondary, marginBottom: 6 },
  input: {
    backgroundColor: c.navyLight, borderRadius: 14, padding: 14,
    fontSize: 14, color: c.textPrimary, marginBottom: 16,
    borderWidth: 1.5, borderColor: c.textMuted,
  },
  errorBox: {
    backgroundColor: c.redBg, borderRadius: 10, padding: 12,
    marginBottom: 14, borderWidth: 1, borderColor: c.redBg,
  },
  errorText: { color: c.red, fontSize: 13, fontWeight: '600' },
  btn: {
    backgroundColor: c.accent, padding: 16, borderRadius: 16,
    alignItems: 'center', marginBottom: 12,
    shadowColor: c.accent, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 5,
    boxShadow: '0 4px 8px rgba(0,0,0,0.35)',
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: c.white, fontWeight: '800', fontSize: 16 },
  backBtn: { alignItems: 'center', paddingVertical: 10 },
  backBtnText: { color: c.accentLight, fontWeight: '700', fontSize: 14 },
}));

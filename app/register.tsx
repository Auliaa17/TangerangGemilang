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
import { C } from '../constants/theme';
import { register } from '../services/auth';

export default function RegisterScreen() {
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
          <View style={s.logoWrap}><Text style={s.logoEmoji}>🏐</Text></View>
          <Text style={s.heroTitle}>Daftar Akun</Text>
          <Text style={s.heroSub}>Tangerang Gemilang Volleyball</Text>
        </View>

        <View style={s.form}>
          <Text style={s.formTitle}>Buat Akun Baru</Text>
          <Text style={s.formSub}>Isi data untuk membuat akun, lalu lengkapi formulir pendaftaran atlet</Text>

          {[
            { label: 'Nama Lengkap *', value: name, set: setName, ph: 'Nama lengkap Anda', type: 'default' as const },
            { label: 'Email *', value: email, set: setEmail, ph: 'contoh@email.com', type: 'email-address' as const },
            { label: 'Nomor HP', value: phone, set: setPhone, ph: '08xxxxxxxxxx', type: 'phone-pad' as const },
            { label: 'Password *', value: password, set: setPassword, ph: 'Min. 6 karakter', type: 'default' as const, secure: true },
          ].map((f) => (
            <View key={f.label}>
              <Text style={s.label}>{f.label}</Text>
              <TextInput
                style={s.input}
                value={f.value}
                onChangeText={f.set}
                placeholder={f.ph}
                placeholderTextColor="#7a9ab8"
                keyboardType={f.type}
                secureTextEntry={f.secure}
                autoCapitalize="none"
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

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.navy },
  content: { flexGrow: 1 },
  hero: {
    alignItems: 'center', paddingTop: 56, paddingBottom: 28,
    backgroundColor: C.navy,
  },
  logoWrap: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12, borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  logoEmoji: { fontSize: 38 },
  heroTitle: { fontSize: 24, fontWeight: '900', color: '#fff' },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 3 },
  form: {
    backgroundColor: C.black,
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    padding: 28, flex: 1,
  },
  formTitle: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 6 },
  formSub: { fontSize: 13, color: '#7a9ab8', marginBottom: 22, lineHeight: 19 },
  label: { fontSize: 13, fontWeight: '700', color: '#9ab4cc', marginBottom: 6 },
  input: {
    backgroundColor: '#1a2744', borderRadius: 14, padding: 14,
    fontSize: 14, color: '#fff', marginBottom: 16,
    borderWidth: 1.5, borderColor: '#2a3f5f',
  },
  errorBox: {
    backgroundColor: C.redBg, borderRadius: 10, padding: 12,
    marginBottom: 14, borderWidth: 1, borderColor: '#fecaca',
  },
  errorText: { color: C.red, fontSize: 13, fontWeight: '600' },
  btn: {
    backgroundColor: C.accent, padding: 16, borderRadius: 16,
    alignItems: 'center', marginBottom: 12,
    shadowColor: C.accent, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 5,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  backBtn: { alignItems: 'center', paddingVertical: 10 },
  backBtnText: { color: C.accentLight, fontWeight: '700', fontSize: 14 },
});

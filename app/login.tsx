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
import { login } from '../services/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) { setError('Email dan password wajib diisi'); return; }
    setLoading(true); setError('');
    try {
      await login(email, password);
      router.replace('/(tabs)/(home)' as any);
    } catch (e: any) {
      setError(e?.message ?? 'Login gagal');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={s.hero}>
          <View style={s.logoWrap}>
            <Text style={s.logoEmoji}>🏐</Text>
          </View>
          <Text style={s.heroTitle}>Tangerang Gemilang</Text>
          <Text style={s.heroSub}>Sekolah Bola Voli</Text>
          <View style={s.heroDivider} />
          <Text style={s.heroTagline}>Cetak Atlet Berprestasi Bersama Kami</Text>
        </View>

        {/* Form */}
        <View style={s.form}>
          <Text style={s.formTitle}>Masuk ke Akun</Text>

          <Text style={s.label}>Email</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Masukkan email Anda"
            placeholderTextColor="#7a9ab8"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={s.label}>Password</Text>
          <TextInput
            style={s.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan password"
            placeholderTextColor="#7a9ab8"
            secureTextEntry
          />

          {error !== '' && (
            <View style={s.errorBox}>
              <Text style={s.errorText}>⚠️  {error}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[s.btn, loading && s.btnDisabled]}
            onPress={handleLogin} disabled={loading}
          >
            <Text style={s.btnText}>{loading ? 'Memproses...' : 'Masuk'}</Text>
          </TouchableOpacity>

          <View style={s.dividerRow}>
            <View style={s.dividerLine} />
            <Text style={s.dividerText}>atau</Text>
            <View style={s.dividerLine} />
          </View>

          <TouchableOpacity style={s.btnOutline} onPress={() => router.push('/register')}>
            <Text style={s.btnOutlineText}>Daftar Akun Baru</Text>
          </TouchableOpacity>

          <View style={s.demoBox}>
            <Text style={s.demoTitle}>🔑  Akun Demo</Text>
            <Text style={s.demoText}>Admin: admin@voligemilang.id / admin123</Text>
            <Text style={s.demoText}>User: sandra@gmail.com / user123</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.purpleLight },
  content: { flexGrow: 1 },

  hero: {
    alignItems: 'center', paddingTop: 64, paddingBottom: 36, paddingHorizontal: 24,
    backgroundColor: C.purpleLight,
  },
  logoWrap: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16, borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  logoEmoji: { fontSize: 44 },
  heroTitle: { fontSize: 26, fontWeight: '900', color: '#fff', letterSpacing: 0.5 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4, marginBottom: 14 },
  heroDivider: { width: 40, height: 3, backgroundColor: C.accent, borderRadius: 2, marginBottom: 12 },
  heroTagline: { fontSize: 13, color: 'rgba(255,255,255,0.6)', textAlign: 'center' },

  form: {
    backgroundColor: C.black,
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    padding: 28, flex: 1,
  },
  formTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 24, textAlign: 'center' },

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
    alignItems: 'center', marginBottom: 14,
    shadowColor: C.accent, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 8, elevation: 5,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },

  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 14, gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#2a3f5f' },
  dividerText: { color: '#5a7a9a', fontSize: 13 },

  btnOutline: {
    borderWidth: 2, borderColor: C.accent, padding: 14,
    borderRadius: 16, alignItems: 'center', marginBottom: 20,
  },
  btnOutlineText: { color: C.accent, fontWeight: '700', fontSize: 15 },

  demoBox: {
    backgroundColor: '#1a2744', borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: '#2a3f5f',
  },
  demoTitle: { fontSize: 13, fontWeight: '700', color: C.accentLight, marginBottom: 4 },
  demoText: { fontSize: 12, color: '#7a9ab8', marginBottom: 2 },
});

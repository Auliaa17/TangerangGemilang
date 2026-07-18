import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Logo from '../components/Logo';
import { useColors } from '../contexts/ThemeContext';
import { login } from '../services/auth';
import { useStyles } from '../utils/useStyles';

export default function LoginScreen() {
  const c = useColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Email dan password wajib diisi');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Format email tidak valid');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await login(email.trim().toLowerCase(), password);
      router.replace('/(tabs)/(home)' as any);
    } catch (e: any) {
      setError(e?.message ?? 'Login gagal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.container} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={s.hero}>
          <Logo size={90} />
          <Text style={s.heroTitle}>Toko Buku Aul</Text>
          <Text style={s.heroSub}>Toko Buku Online</Text>
          <View style={s.heroDivider} />
          <Text style={s.heroTagline}>Temukan Buku Favoritmu di Sini</Text>
        </View>

        {/* Form */}
        <View style={s.form}>
          <Text style={s.formTitle}>Masuk ke Akun</Text>

          <Text style={s.label}>Email</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={(text) => {
              setError('');
              setEmail(text);
            }}
            placeholder="Masukkan email Anda"
            placeholderTextColor={c.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Text style={s.label}>Password</Text>
          <View style={s.pwWrapper}>
            <TextInput
              style={s.pwInput}
              value={password}
              onChangeText={(text) => {
                setError('');
                setPassword(text);
              }}
              placeholder="Masukkan password"
              placeholderTextColor={c.textSecondary}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
            />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPassword((prev) => !prev)}>
              <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20} color={c.textSecondary} />
            </TouchableOpacity>
          </View>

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

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.purpleLight },
  content: { flexGrow: 1 },

  hero: {
    alignItems: 'center', paddingTop: 64, paddingBottom: 36, paddingHorizontal: 24,
    backgroundColor: c.purpleLight,
  },

  heroTitle: { fontSize: 26, fontWeight: '900', color: c.textPrimary, letterSpacing: 0.5 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4, marginBottom: 14 },
  heroDivider: { width: 40, height: 3, backgroundColor: c.accent, borderRadius: 2, marginBottom: 12 },
  heroTagline: { fontSize: 13, color: 'rgba(255,255,255,0.6)', textAlign: 'center' },

  form: {
    backgroundColor: c.black,
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    padding: 28, flex: 1,
  },
  formTitle: { fontSize: 22, fontWeight: '800', color: c.textPrimary, marginBottom: 24, textAlign: 'center' },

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
    alignItems: 'center', marginBottom: 14,
    elevation: 5,
    boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: c.white, fontWeight: '800', fontSize: 16 },

  pwWrapper: {
    position: 'relative', marginBottom: 16,
  },
  pwInput: {
    backgroundColor: c.navyLight, borderRadius: 14, padding: 14,
    paddingRight: 48, fontSize: 14, color: c.textPrimary,
    borderWidth: 1.5, borderColor: c.textMuted,
  },
  eyeBtn: {
    position: 'absolute', right: 12, top: 0, bottom: 0,
    justifyContent: 'center', paddingHorizontal: 6,
  },

  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 14, gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: c.textMuted },
  dividerText: { color: c.textMuted, fontSize: 13 },

  btnOutline: {
    borderWidth: 2, borderColor: c.accent, padding: 14,
    borderRadius: 16, alignItems: 'center', marginBottom: 20,
  },
  btnOutlineText: { color: c.accent, fontWeight: '700', fontSize: 15 },

}));

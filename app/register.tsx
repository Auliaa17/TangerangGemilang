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
import { register } from '../services/auth';
import { useStyles } from '../utils/useStyles';

export default function RegisterScreen() {
  const c = useColors();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const getPasswordStrength = (pw: string): { label: string; color: string; width: number } => {
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score <= 1) return { label: 'Lemah', color: '#ef4444', width: '20%' as any };
    if (score <= 2) return { label: 'Sedang', color: '#f59e0b', width: '50%' as any };
    if (score <= 3) return { label: 'Kuat', color: '#10b981', width: '80%' as any };
    return { label: 'Sangat Kuat', color: '#059669', width: '100%' as any };
  };

  const formatPhone = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    if (cleaned.length <= 4) return cleaned;
    if (cleaned.length <= 8) return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8, 12)}`;
  };

  const handleRegister = async () => {
    if (!name.trim()) { setError('Nama lengkap wajib diisi'); return; }
    if (name.trim().length < 3) { setError('Nama minimal 3 karakter'); return; }
    if (!email) { setError('Email wajib diisi'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Format email tidak valid'); return; }
    if (!password) { setError('Password wajib diisi'); return; }
    if (password.length < 6) { setError('Password minimal 6 karakter'); return; }
    if (password !== confirmPassword) { setError('Konfirmasi password tidak cocok'); return; }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone && (cleanPhone.length < 10 || cleanPhone.length > 13)) {
      setError('Nomor HP harus 10-13 digit'); return;
    }

    setLoading(true);
    setError('');
    try {
      await register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: cleanPhone || undefined,
      });
      setSuccess(true);
      setTimeout(() => router.replace('/(tabs)/(home)' as any), 1500);
    } catch (e: any) {
      setError(e?.message ?? 'Pendaftaran akun gagal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <View style={[s.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <View style={s.successBox}>
          <Text style={s.successIcon}>🎉</Text>
          <Text style={s.successTitle}>Pendaftaran Berhasil!</Text>
          <Text style={s.successDesc}>Akun Anda telah berhasil dibuat. Mengalihkan ke beranda...</Text>
        </View>
      </View>
    );
  }

  const pwStrength = getPasswordStrength(password);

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

          <Text style={s.label}>Nama Lengkap *</Text>
          <TextInput
            style={s.input}
            value={name}
            onChangeText={(text) => {
              setError('');
              setName(text);
            }}
            placeholder="Nama lengkap Anda"
            placeholderTextColor={c.textSecondary}
            keyboardType="default"
            autoCapitalize="words"
            autoComplete="name"
          />

          <Text style={s.label}>Email *</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={(text) => {
              setError('');
              setEmail(text);
            }}
            placeholder="contoh@email.com"
            placeholderTextColor={c.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Text style={s.label}>Nomor HP (opsional)</Text>
          <TextInput
            style={s.input}
            value={phone}
            onChangeText={(t) => {
              setError('');
              setPhone(formatPhone(t));
            }}
            placeholder="0812-3456-7890"
            placeholderTextColor={c.textSecondary}
            keyboardType="phone-pad"
            autoCapitalize="none"
            autoComplete="tel"
            maxLength={14}
          />

          <Text style={s.label}>Password *</Text>
          <View style={s.pwWrapper}>
            <TextInput
              style={s.pwInput}
              value={password}
              onChangeText={(text) => {
                setError('');
                setPassword(text);
              }}
              placeholder="Minimal 6 karakter"
              placeholderTextColor={c.textSecondary}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="new-password"
            />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={22} color={c.textSecondary} />
            </TouchableOpacity>
          </View>

          {password.length > 0 && (
            <View style={s.strengthRow}>
              <View style={s.strengthBar}>
                <View style={[s.strengthFill, { width: pwStrength.width, backgroundColor: pwStrength.color }]} />
              </View>
              <Text style={[s.strengthLabel, { color: pwStrength.color }]}>{pwStrength.label}</Text>
            </View>
          )}

          <Text style={s.label}>Konfirmasi Password *</Text>
          <View style={s.pwWrapper}>
            <TextInput
              style={s.pwInput}
              value={confirmPassword}
              onChangeText={(text) => {
                setError('');
                setConfirmPassword(text);
              }}
              placeholder="Ulangi password"
              placeholderTextColor={c.textSecondary}
              secureTextEntry={!showConfirm}
              autoCapitalize="none"
              autoComplete="new-password"
            />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowConfirm(!showConfirm)}>
              <Ionicons name={showConfirm ? 'eye-off' : 'eye'} size={22} color={c.textSecondary} />
            </TouchableOpacity>
          </View>

          {confirmPassword.length > 0 && (
            <View style={[s.matchBox, { backgroundColor: password === confirmPassword ? '#10b981' + '15' : '#ef4444' + '15' }]}>
              <Ionicons
                name={password === confirmPassword ? 'checkmark-circle' : 'close-circle'}
                size={16}
                color={password === confirmPassword ? '#10b981' : '#ef4444'}
              />
              <Text style={[s.matchText, { color: password === confirmPassword ? '#10b981' : '#ef4444' }]}>
                {password === confirmPassword ? 'Password cocok' : 'Password tidak cocok'}
              </Text>
            </View>
          )}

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
  label: { fontSize: 13, fontWeight: '700', color: c.textSecondary, marginBottom: 6, marginTop: 4 },
  input: {
    backgroundColor: c.navyLight, borderRadius: 14, padding: 14,
    fontSize: 14, color: c.textPrimary, marginBottom: 12,
    borderWidth: 1.5, borderColor: c.textMuted,
  },
  pwWrapper: {
    position: 'relative', marginBottom: 8,
  },
  pwInput: {
    backgroundColor: c.navyLight, borderRadius: 14, padding: 14,
    fontSize: 14, color: c.textPrimary, paddingRight: 48,
    borderWidth: 1.5, borderColor: c.textMuted,
  },
  eyeBtn: {
    position: 'absolute', right: 12, top: 0, bottom: 0,
    justifyContent: 'center', paddingHorizontal: 4,
  },
  strengthRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 8,
  },
  strengthBar: {
    flex: 1, height: 4, backgroundColor: c.surfaceBorder, borderRadius: 2,
  },
  strengthFill: {
    height: 4, borderRadius: 2,
  },
  strengthLabel: {
    fontSize: 11, fontWeight: '700',
  },
  matchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6,
    marginBottom: 14,
  },
  matchText: { fontSize: 12, fontWeight: '600' },
  errorBox: {
    backgroundColor: c.redBg, borderRadius: 10, padding: 12,
    marginBottom: 14, borderWidth: 1, borderColor: c.redBg,
  },
  errorText: { color: c.red, fontSize: 13, fontWeight: '600' },
  btn: {
    backgroundColor: c.accent, padding: 16, borderRadius: 16,
    alignItems: 'center', marginBottom: 12, marginTop: 8,
    elevation: 5,
    boxShadow: '0 4px 8px rgba(0,0,0,0.35)',
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: c.white, fontWeight: '800', fontSize: 16 },
  backBtn: { alignItems: 'center', paddingVertical: 10 },
  backBtnText: { color: c.accentLight, fontWeight: '700', fontSize: 14 },
  successBox: {
    backgroundColor: c.surface, borderRadius: 24, padding: 40,
    alignItems: 'center', marginHorizontal: 32,
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  successIcon: { fontSize: 56, marginBottom: 16 },
  successTitle: { fontSize: 20, fontWeight: '900', color: '#10b981', marginBottom: 8 },
  successDesc: { fontSize: 13, color: c.textSecondary, textAlign: 'center', lineHeight: 19 },
}));

import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { changePassword } from '../../../services/auth';

export default function GantiPasswordScreen() {
  const c = useColors();
  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSave = async () => {
    if (!current || !newPass || !confirm) { setIsError(true); setMessage('Semua field wajib diisi'); return; }
    if (newPass.length < 6) { setIsError(true); setMessage('Password baru minimal 6 karakter'); return; }
    if (newPass !== confirm) { setIsError(true); setMessage('Konfirmasi password tidak cocok'); return; }
    setLoading(true); setMessage('');
    try {
      await changePassword(current, newPass);
      setIsError(false); setMessage('✅  Password berhasil diperbarui!');
      setCurrent(''); setNewPass(''); setConfirm('');
      setTimeout(() => router.back(), 1500);
    } catch (e: any) {
      setIsError(true); setMessage(e?.message ?? 'Gagal mengubah password');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <TouchableOpacity style={s.backBtn} onPress={() => router.back()}><Text style={s.backText}>← Kembali</Text></TouchableOpacity>
          <View style={s.heroIcon}><Text style={s.heroEmoji}>🔒</Text></View>
          <Text style={s.heroTitle}>Ganti Password</Text>
          <Text style={s.heroSub}>Perbarui keamanan akun Anda</Text>
        </View>
        <View style={s.body}>
          <View style={s.card}>
            {[
              { label: 'Password Saat Ini *', val: current, set: setCurrent, ph: 'Masukkan password lama' },
              { label: 'Password Baru *', val: newPass, set: setNewPass, ph: 'Min. 6 karakter' },
              { label: 'Konfirmasi Password Baru *', val: confirm, set: setConfirm, ph: 'Ulangi password baru' },
            ].map((f) => (
              <View key={f.label}>
                <Text style={s.label}>{f.label}</Text>
                <TextInput style={s.input} value={f.val} onChangeText={f.set} placeholder={f.ph} placeholderTextColor={c.textMuted} secureTextEntry />
              </View>
            ))}
          </View>
          {message !== '' && (
            <View style={[s.msgBox, isError ? s.msgError : s.msgSuccess]}>
              <Text style={[s.msgText, { color: isError ? c.red : c.green }]}>{message}</Text>
            </View>
          )}
          <TouchableOpacity style={[s.saveBtn, loading && s.saveBtnDisabled]} onPress={handleSave} disabled={loading} activeOpacity={0.85}>
            <Text style={s.saveBtnText}>{loading ? 'Menyimpan...' : 'Simpan Password'}</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 32 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.navy, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: c.accent },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  body: { padding: 16 },
  card: { backgroundColor: c.surface, borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: c.surfaceBorder },
  label: { fontSize: 13, fontWeight: '700', color: c.textSecondary, marginBottom: 7 },
  input: { backgroundColor: c.purpleDark, borderRadius: 12, padding: 13, fontSize: 14, color: c.textPrimary, marginBottom: 16, borderWidth: 1.5, borderColor: c.surfaceBorder },
  msgBox: { borderRadius: 12, padding: 14, marginBottom: 14, borderWidth: 1 },
  msgError: { backgroundColor: c.redBg, borderColor: c.redBg },
  msgSuccess: { backgroundColor: c.greenBg, borderColor: c.greenBg },
  msgText: { fontSize: 13, fontWeight: '600' },
  saveBtn: { backgroundColor: c.accent, paddingVertical: 16, borderRadius: 18, alignItems: 'center', shadowColor: c.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 5, boxShadow: '0 4px 8px rgba(0,0,0,0.4)' },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: c.white, fontWeight: '900', fontSize: 16 },
}));

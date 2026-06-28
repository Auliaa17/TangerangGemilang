import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';
import { useProfile } from './_layout';

function fmtDate(iso?: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function ProfilScreen() {
  const { user } = useProfile();

  const rows = [
    { icon: '👤', label: 'Nama Lengkap', value: user?.name },
    { icon: '📧', label: 'Email', value: user?.email },
    { icon: '📱', label: 'Nomor Telepon', value: (user as any)?.phone },
    { icon: '🛡️', label: 'Role', value: user?.role === 'admin' ? 'Administrator' : 'Atlet / User' },
    { icon: '📅', label: 'Terdaftar Sejak', value: fmtDate(user?.created_at) },
  ];

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.avatarWrap}><Text style={s.avatarEmoji}>👤</Text></View>
        <Text style={s.heroName}>{user?.name ?? '—'}</Text>
        <View style={s.heroBadge}>
          <Text style={s.heroBadgeText}>{user?.role === 'admin' ? '🛡️  Admin' : '🏐  Atlet'}</Text>
        </View>
      </View>

      <View style={s.body}>
        <View style={s.card}>
          {rows.map((row, i) => (
            <View key={row.label}>
              <View style={s.row}>
                <View style={s.rowIconWrap}><Text style={s.rowIcon}>{row.icon}</Text></View>
                <View style={s.rowContent}>
                  <Text style={s.rowLabel}>{row.label}</Text>
                  <Text style={s.rowValue}>{row.value || '—'}</Text>
                </View>
              </View>
              {i < rows.length - 1 && <View style={s.divider} />}
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.editBtn} onPress={() => router.push('/(tabs)/(profile)/editprofil' as any)}>
          <Text style={s.editBtnText}>✏️  Edit Profil</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },
  hero: {
    backgroundColor: C.purpleLight, alignItems: 'center',
    paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20,
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
  },
  backBtn: {
    position: 'absolute', top: 52, left: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8,
  },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  avatarWrap: {
    width: 86, height: 86, borderRadius: 43,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12, marginTop: 20,
    borderWidth: 3, borderColor: C.accent,
  },
  avatarEmoji: { fontSize: 42 },
  heroName: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 10 },
  heroBadge: { backgroundColor: C.accent, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5 },
  heroBadgeText: { color: '#fff', fontSize: 12, fontWeight: '800' },

  body: { padding: 16 },
  card: {
    backgroundColor: '#111c2d', borderRadius: 20,
    borderWidth: 1, borderColor: '#1e2d42', overflow: 'hidden',
    marginBottom: 16,
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  rowIconWrap: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: '#0d1829', alignItems: 'center', justifyContent: 'center',
  },
  rowIcon: { fontSize: 18 },
  rowContent: { flex: 1 },
  rowLabel: {
    fontSize: 11, color: '#5a7a9a', fontWeight: '600', marginBottom: 3,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  rowValue: { fontSize: 14, fontWeight: '700', color: '#fff' },
  divider: { height: 1, backgroundColor: '#1e2d42', marginLeft: 64 },

  editBtn: {
    backgroundColor: C.accent, padding: 15, borderRadius: 18, alignItems: 'center',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 5,
  },
  editBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});

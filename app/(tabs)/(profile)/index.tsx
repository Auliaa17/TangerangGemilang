import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';
import { logout } from '../../../services/auth';
import { useProfile } from './_layout';

const MENU_GROUPS = [
  { title: 'Akun', items: [
    { icon: '👤', label: 'Profil Saya',      route: '/(tabs)/(profile)/profil',       desc: 'Lihat data lengkap akun' },
    { icon: '✏️', label: 'Edit Profil',      route: '/(tabs)/(profile)/editprofil',   desc: 'Ubah nama dan telepon' },
    { icon: '🔒', label: 'Ganti Password',   route: '/(tabs)/(profile)/gantipassword', desc: 'Perbarui keamanan akun' },
  ]},
  { title: 'Pendaftaran', items: [
    { icon: '📊', label: 'Status Pendaftaran', route: '/(tabs)/(profile)/status', desc: 'Pantau status pendaftaran Anda' },
  ]},
  { title: 'Lainnya', items: [
    { icon: 'ℹ️', label: 'Tentang Aplikasi', route: '/(tabs)/(profile)/tentangaplikasi', desc: 'Versi & info aplikasi' },
  ]},
];

const ADMIN_MENU = [
  { icon: '💬', label: 'Kelola QnA',          route: '/(tabs)/(profile)/admin-qna', desc: 'Jawab pertanyaan pengguna' },
];

export default function ProfileScreen() {
  const { user, loading } = useProfile();

  const handleLogout = async () => {
    try { await logout(); } catch {}
    router.replace('/login');
  };

  if (loading) return <View style={s.center}><ActivityIndicator color={C.accent} size="large" /></View>;

  const isAdmin = user?.role === 'admin';

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={s.hero}>
        <View style={s.avatarWrap}><Text style={s.avatarEmoji}>👤</Text></View>
        <Text style={s.heroName}>{user?.name ?? 'Pengguna'}</Text>
        <Text style={s.heroEmail}>{user?.email ?? ''}</Text>
        <View style={s.heroBadge}>
          <Text style={s.heroBadgeText}>{isAdmin ? '🛡️  Admin' : '🏐  Atlet'}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={s.statsCard}>
        {[{ icon: '📝', val: '-', label: 'Pendaftaran' }, { icon: '🏐', val: '5', label: 'Kategori' }, { icon: '🏆', val: '10+', label: 'Prestasi' }].map((item, i) => (
          <View key={item.label} style={s.statItem}>
            <Text style={s.statIcon}>{item.icon}</Text>
            <Text style={s.statVal}>{item.val}</Text>
            <Text style={s.statLabel}>{item.label}</Text>
            {i < 2 && <View style={s.statDivider} />}
          </View>
        ))}
      </View>

      {/* Menu Admin — hanya tampil jika admin */}
      {isAdmin && (
        <View style={s.menuGroup}>
          <View style={s.adminLabelRow}>
            <View style={s.adminDot} />
            <Text style={s.groupTitle}>PANEL ADMIN</Text>
          </View>
          <View style={s.groupCard}>
            {ADMIN_MENU.map((item, idx) => (
              <TouchableOpacity
                key={item.route}
                style={[s.menuItem, idx < ADMIN_MENU.length - 1 && s.menuItemBorder]}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.7}
              >
                <View style={[s.menuIconWrap, s.menuIconAdmin]}>
                  <Text style={s.menuIcon}>{item.icon}</Text>
                </View>
                <View style={s.menuTextWrap}>
                  <Text style={s.menuLabel}>{item.label}</Text>
                  <Text style={s.menuDesc}>{item.desc}</Text>
                </View>
                <Text style={s.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Menu biasa */}
      {MENU_GROUPS.map((group) => (
        <View key={group.title} style={s.menuGroup}>
          <Text style={s.groupTitle}>{group.title}</Text>
          <View style={s.groupCard}>
            {group.items.map((item, idx) => (
              <TouchableOpacity
                key={item.route}
                style={[s.menuItem, idx < group.items.length - 1 && s.menuItemBorder]}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.7}
              >
                <View style={s.menuIconWrap}><Text style={s.menuIcon}>{item.icon}</Text></View>
                <View style={s.menuTextWrap}>
                  <Text style={s.menuLabel}>{item.label}</Text>
                  <Text style={s.menuDesc}>{item.desc}</Text>
                </View>
                <Text style={s.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* Logout */}
      <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
        <Text style={s.logoutIcon}>🚪</Text>
        <Text style={s.logoutText}>Keluar dari Akun</Text>
      </TouchableOpacity>
      <Text style={s.version}>Tangerang Gemilang v1.0.0</Text>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.black },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  hero: { backgroundColor: C.purpleLight, alignItems: 'center', paddingTop: 56, paddingBottom: 32, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  avatarWrap: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 3, borderColor: C.accent },
  avatarEmoji: { fontSize: 44 },
  heroName: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 4 },
  heroEmail: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },
  heroBadge: { backgroundColor: C.accent, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  heroBadgeText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  statsCard: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#111c2d', marginHorizontal: 16, marginTop: -18, borderRadius: 20, paddingVertical: 18, borderWidth: 1, borderColor: '#1e2d42', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5, marginBottom: 24 },
  statItem: { alignItems: 'center', flex: 1 },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statVal: { fontSize: 18, fontWeight: '900', color: C.accentLight },
  statLabel: { fontSize: 11, color: '#5a7a9a', fontWeight: '600', marginTop: 2 },
  statDivider: { position: 'absolute', right: 0, width: 1, height: 40, backgroundColor: '#1e2d42' },
  menuGroup: { paddingHorizontal: 16, marginBottom: 16 },
  adminLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  adminDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.accent },
  groupTitle: { fontSize: 11, fontWeight: '800', color: '#5a7a9a', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 },
  groupCard: { backgroundColor: '#111c2d', borderRadius: 18, borderWidth: 1, borderColor: '#1e2d42', overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#1e2d42' },
  menuIconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#0d1829', alignItems: 'center', justifyContent: 'center' },
  menuIconAdmin: { backgroundColor: 'rgba(30,144,255,0.15)' },
  menuIcon: { fontSize: 20 },
  menuTextWrap: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '700', color: '#fff', marginBottom: 2 },
  menuDesc: { fontSize: 11, color: '#5a7a9a' },
  menuArrow: { fontSize: 22, color: '#2a3f5f' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginHorizontal: 16, marginBottom: 12, borderWidth: 1.5, borderColor: '#3a1f1f', borderRadius: 16, padding: 14, backgroundColor: '#1a0e0e' },
  logoutIcon: { fontSize: 18 },
  logoutText: { color: C.red, fontWeight: '700', fontSize: 15 },
  version: { textAlign: 'center', fontSize: 11, color: '#2a3f5f', marginBottom: 4 },
});

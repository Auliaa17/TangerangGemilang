import { router } from 'expo-router';
import { ActivityIndicator, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import WebContainer from '../../../components/WebContainer';
import { useColors, useTheme } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { logout } from '../../../services/auth';
import { useProfile } from './_layout';

const MENU_GROUPS = [
  { title: 'Akun', items: [
    { icon: '👤', label: 'Profil Saya',      route: '/(tabs)/(profile)/profil',       desc: 'Lihat data lengkap akun' },
    { icon: '✏️', label: 'Edit Profil',      route: '/(tabs)/(profile)/editprofil',   desc: 'Ubah nama dan telepon' },
    { icon: '🔒', label: 'Ganti Password',   route: '/(tabs)/(profile)/gantipassword', desc: 'Perbarui keamanan akun' },
  ]},
  { title: 'Belanja', items: [
    { icon: '📦', label: 'Pesanan Saya', route: '/(tabs)/(jadwal)', desc: 'Lihat status pesanan' },
    { icon: '❤️', label: 'Wishlist', route: '/(tabs)/(home)/wishlist', desc: 'Buku yang kamu sukai' },
  ]},
  { title: 'Lainnya', items: [
    { icon: 'ℹ️', label: 'Tentang Aplikasi', route: '/(tabs)/(profile)/tentangaplikasi', desc: 'Versi & info aplikasi' },
    { icon: '📜', label: 'Syarat & Ketentuan', route: '/(tabs)/(profile)/syaratketentuan', desc: 'Ketentuan penggunaan aplikasi' },
    { icon: '🔐', label: 'Kebijakan Privasi', route: '/(tabs)/(profile)/kebijakanprivasi', desc: 'Perlindungan data pribadi' },
  ]},
];

const ADMIN_MENU = [
  { icon: '📊', label: 'Dashboard Keuangan',  route: '/(tabs)/(profile)/admin-dashboard', desc: 'Pemasukan & pengeluaran' },
  { icon: '💬', label: 'Kelola QnA',          route: '/(tabs)/(profile)/admin-qna', desc: 'Jawab pertanyaan pengguna' },
];

export default function ProfileScreen() {
  const c = useColors();
  const { isDark, toggleTheme } = useTheme();
  const { user, loading } = useProfile();

  const handleLogout = async () => {
    try { await logout(); } catch {}
    router.replace('/login');
  };

  if (loading) return <View style={s.center}><ActivityIndicator color={c.accent} size="large" /></View>;

  const isAdmin = user?.role === 'admin';

  return (
    <View style={s.wrapper}>
    <WebContainer>
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={s.hero}>
        <View style={s.heroGlow} />
        <View style={s.avatarWrap}><Text style={s.avatarEmoji}>📚</Text></View>
        <Text style={s.heroName}>{user?.name ?? 'Pembaca'}</Text>
        <Text style={s.heroEmail}>{user?.email ?? ''}</Text>
        <View style={s.heroBadge}>
          <Text style={s.heroBadgeText}>{isAdmin ? '🛡️  Admin' : '📖  Pembaca'}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={s.statsCard}>
        {[{ icon: '📦', val: '4', label: 'Pesanan' }, { icon: '❤️', val: '3', label: 'Wishlist' }, { icon: '⭐', val: '4.8', label: 'Rating' }].map((item, i) => (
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
                onPress={() => router.navigate(item.route as any)}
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
                onPress={() => router.navigate(item.route as any)}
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

      {/* Toggle Tema */}
      <View style={s.menuGroup}>
        <Text style={s.groupTitle}>TAMPILAN</Text>
        <View style={s.groupCard}>
          <TouchableOpacity style={s.menuItem} onPress={toggleTheme} activeOpacity={0.7}>
            <View style={s.menuIconWrap}>
              <Text style={s.menuIcon}>{isDark ? '☀️' : '🌙'}</Text>
            </View>
            <View style={s.menuTextWrap}>
              <Text style={s.menuLabel}>{isDark ? 'Mode Terang' : 'Mode Gelap'}</Text>
              <Text style={s.menuDesc}>Sesuaikan tampilan aplikasi</Text>
            </View>
            <View style={[s.toggleDot, { backgroundColor: isDark ? c.textMuted : c.accent }]}>
              <View style={[s.toggleCircle, { alignSelf: isDark ? 'flex-start' : 'flex-end' }]} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Logout */}
      <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
        <Text style={s.logoutIcon}>🚪</Text>
        <Text style={s.logoutText}>Keluar dari Akun</Text>
      </TouchableOpacity>
      <Text style={s.version}>Toko Buku Aul v1.0.0</Text>
      <View style={{ height: 32 }} />
    </ScrollView>
    </WebContainer>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  hero: { backgroundColor: c.purpleLight, alignItems: 'center', paddingTop: 56, paddingBottom: 32, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, position: 'relative', overflow: 'hidden' },
  heroGlow: { position: 'absolute', top: -60, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: c.accent, opacity: 0.08 },
  avatarWrap: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 3, borderColor: c.accent },
  avatarEmoji: { fontSize: 44 },
  heroName: { fontSize: 20, fontWeight: '800', color: c.textPrimary, marginBottom: 4 },
  heroEmail: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },
  heroBadge: { backgroundColor: c.accent, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  heroBadgeText: { color: c.white, fontSize: 12, fontWeight: '800' },
  statsCard: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: c.surface, marginHorizontal: 16, marginTop: -18, borderRadius: 20, paddingVertical: 18, borderWidth: 1, borderColor: c.surfaceBorder, elevation: 5, marginBottom: 24, boxShadow: '0 4px 8px rgba(0,0,0,0.3)' },
  statItem: { alignItems: 'center', flex: 1 },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statVal: { fontSize: 18, fontWeight: '900', color: c.accentLight },
  statLabel: { fontSize: 11, color: c.textMuted, fontWeight: '600', marginTop: 2 },
  statDivider: { position: 'absolute', right: 0, width: 1, height: 40, backgroundColor: c.surfaceBorder },
  menuGroup: { paddingHorizontal: 16, marginBottom: 16 },
  adminLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  adminDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.accent },
  groupTitle: { fontSize: 11, fontWeight: '800', color: c.textMuted, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 },
  groupCard: { backgroundColor: c.surface, borderRadius: 18, borderWidth: 1, borderColor: c.surfaceBorder, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12, ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}) },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: c.surfaceBorder },
  menuIconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: c.purpleDark, alignItems: 'center', justifyContent: 'center' },
  menuIconAdmin: { backgroundColor: 'rgba(233,30,99,0.15)' },
  menuIcon: { fontSize: 20 },
  menuTextWrap: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '700', color: c.textPrimary, marginBottom: 2 },
  menuDesc: { fontSize: 11, color: c.textMuted },
  menuArrow: { fontSize: 22, color: c.textMuted },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginHorizontal: 16, marginBottom: 12, borderWidth: 1.5, borderColor: c.redBg, borderRadius: 16, padding: 14, backgroundColor: c.surface, ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}) },
  logoutIcon: { fontSize: 18 },
  logoutText: { color: c.red, fontWeight: '700', fontSize: 15 },
  version: { textAlign: 'center', fontSize: 11, color: c.textMuted, marginBottom: 4 },
  toggleDot: { width: 44, height: 24, borderRadius: 12, padding: 2, justifyContent: 'center' },
  toggleCircle: { width: 20, height: 20, borderRadius: 10, backgroundColor: c.white },
}));

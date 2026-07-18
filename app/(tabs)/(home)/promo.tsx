import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const PROMOS = (c: ThemeColors) => [
  { id: '1', icon: '🎉', title: 'Diskon 20% Buku Fiksi!', desc: 'Dapatkan diskon 20% untuk semua buku fiksi selama bulan Juli 2026. Gunakan kode: FIKSI20.', badge: 'DISKON', color: c.accent },
  { id: '2', icon: '📚', title: 'Beli 3 Gratis 1', desc: 'Beli 3 buku anak dapatkan 1 buku cerita gratis. Promo berlaku untuk semua buku anak.', badge: 'PROMO', color: c.purple },
  { id: '3', icon: '🚚', title: 'Gratis Ongkir', desc: 'Gratis ongkir untuk pembelian minimal Rp 150.000. Berlaku untuk area Jabodetabek.', badge: 'GRATIS', color: c.navy },
];

export default function PromoScreen() {
  const c = useColors();
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>🎉</Text></View>
        <Text style={s.heroTitle}>Promo & Penawaran</Text>
        <Text style={s.heroSub}>Dapatkan penawaran terbaik dari kami</Text>
      </View>

      <View style={s.body}>
        {PROMOS(c).map((p) => (
          <View key={p.id} style={s.card}>
            <View style={[s.cardTop, { backgroundColor: p.color }]}>
              <Text style={s.cardIcon}>{p.icon}</Text>
              <View style={s.badgeWrap}><Text style={s.badgeText}>{p.badge}</Text></View>
            </View>
            <View style={s.cardBody}>
              <Text style={s.cardTitle}>{p.title}</Text>
              <Text style={s.cardDesc}>{p.desc}</Text>
              <TouchableOpacity style={[s.beliBtn, { backgroundColor: p.color }]} onPress={() => router.navigate('/(tabs)/(daftar)' as any)}>
                <Text style={s.beliBtnText}>Belanja Sekarang →</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.purple, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)', textAlign: 'center' },
  body: { padding: 16 },
  card: { backgroundColor: c.surface, borderRadius: 20, marginBottom: 14, overflow: 'hidden', borderWidth: 1, borderColor: c.surfaceBorder },
  cardTop: { height: 80, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  cardIcon: { fontSize: 40 },
  badgeWrap: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { color: c.textPrimary, fontSize: 11, fontWeight: '800' },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: c.textPrimary, marginBottom: 8 },
  cardDesc: { fontSize: 13, color: c.textSecondary, lineHeight: 19, marginBottom: 14 },
  beliBtn: { paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  beliBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
}));

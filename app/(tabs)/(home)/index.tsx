import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Logo from '../../../components/Logo';
import WebContainer from '../../../components/WebContainer';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { getAnnouncements, type Announcement } from '../../../services/announcements';

const CATEGORIES = (c: ThemeColors) => [
  { label: 'Fiksi', sub: 'Novel & Cerita', color: c.purple, icon: '📖' },
  { label: 'Non-Fiksi', sub: 'Pengetahuan', color: c.navy, icon: '📚' },
  { label: 'Anak', sub: 'Buku Anak', color: c.purpleDark, icon: '🧸' },
  { label: 'Pendidikan', sub: 'Pelajar & Umum', color: c.navyLight, icon: '🎓' },
  { label: 'Komik', sub: 'Manga & Grafis', color: c.accent, icon: '💬' },
];

const IMG_LASKAR = require('../../../assets/images/laskar pelangi.jpg');
const IMG_BUMI = require('../../../assets/images/bumi manusia.jpg');
const IMG_ATOMIC = require('../../../assets/images/atomic habits.jpg');
const IMG_PULANG = require('../../../assets/images/pulangtereliye.jpg');
const IMG_KISAHJAWA = require('../../../assets/images/Kisah Tanah Jawa.jpg');
const IMG_DONGENG = require('../../../assets/images/dongeng anak nusantara.jpg');
const IMG_RONGGENG = require('../../../assets/images/ronggeng dukuh paruk.jpg');
const IMG_SAPIENS = require('../../../assets/images/sapiens.jpg');
const IMG_KANCIL = require('../../../assets/images/sikancil dan buaya.jpg');
const IMG_ONEPIECE = require('../../../assets/images/onepiece.jpg');

const FEATURED = (c: ThemeColors) => [
  { title: 'Laskar Pelangi', author: 'Andrea Hirata', price: 'Rp 85.000', img: IMG_LASKAR },
  { title: 'Bumi Manusia', author: 'Pramoedya A', price: 'Rp 95.000', img: IMG_BUMI },
  { title: 'Atomic Habits', author: 'James Clear', price: 'Rp 120.000', img: IMG_ATOMIC },
  { title: 'Pulang', author: 'Tere Liye', price: 'Rp 78.000', img: IMG_PULANG },
  { title: 'Kisah Tanah Jawa', author: 'Bonaventura G', price: 'Rp 92.000', img: IMG_KISAHJAWA },
  { title: 'Dongeng Anak Nusantara', author: 'Tim GMS', price: 'Rp 65.000', img: IMG_DONGENG },
  { title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari', price: 'Rp 88.000', img: IMG_RONGGENG },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: 'Rp 135.000', img: IMG_SAPIENS },
  { title: 'Si Kancil & Buaya', author: 'Buku Cerita', price: 'Rp 35.000', img: IMG_KANCIL },
  { title: 'One Piece Vol.1', author: 'Eiichiro Oda', price: 'Rp 42.000', img: IMG_ONEPIECE },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function HomeScreen() {
  const c = useColors();
  const [promos, setPromos] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnnouncements()
      .then(r => setPromos(r.announcements.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={s.wrapper}>
    <WebContainer>
    <ScrollView showsVerticalScrollIndicator={false}>

      {/* Hero */}
      <View style={s.hero}>
        <Image source={require('../../../assets/images/buku fiksi.jpg')} style={s.heroBg} resizeMode="cover" />
        <View style={s.heroOverlay} />
        <View style={s.heroGlow} />
        <Logo size={80} />
        <Text style={s.heroTitle}>Toko Buku Aul</Text>
        <Text style={s.heroSub}>Toko Buku Online  ·  Sejak 2025</Text>
        <View style={s.statsRow}>
          {[['1000+','Judul Buku'],['50+','Kategori'],['500+','Pembeli'],['⭐ 4.8','Rating']].map(([v,l]) => (
            <View key={l} style={s.statItem}>
              <Text style={s.statVal}>{v}</Text>
              <Text style={s.statLabel}>{l}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={s.body}>

        {/* Quick Actions */}
        <View style={s.quickRow}>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.navigate('/(tabs)/(daftar)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>📚</Text>
            <Text style={s.quickLabel}>Lihat{'\n'}Katalog</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.navigate('/(tabs)/(jadwal)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>📦</Text>
            <Text style={s.quickLabel}>Pesanan{'\n'}Saya</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => router.navigate('/(tabs)/(info)' as any)} activeOpacity={0.8}>
            <Text style={s.quickIcon}>ℹ️</Text>
            <Text style={s.quickLabel}>Tentang{'\n'}Kami</Text>
          </TouchableOpacity>
        </View>

        {/* Kategori */}
        <Text style={s.sectionTitle}>Kategori Buku</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={s.catScroll} contentContainerStyle={s.catContent}>
          {CATEGORIES(c).map(cat => (
            <TouchableOpacity key={cat.label}
              style={[s.catCard, { backgroundColor: cat.color }]}
              onPress={() => router.navigate('/(tabs)/(daftar)' as any)}
              activeOpacity={0.85}>
              <Text style={s.catIcon}>{cat.icon}</Text>
              <Text style={s.catLabel}>{cat.label}</Text>
              <Text style={s.catSub}>{cat.sub}</Text>
              <Text style={s.catArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Buku Populer */}
        <Text style={s.sectionTitle}>⭐ Buku Populer</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={s.featuredScroll} contentContainerStyle={s.featuredContent}>
          {FEATURED(c).map((book, i) => (
            <TouchableOpacity key={i} style={s.featuredCard} activeOpacity={0.85}
              onPress={() => router.navigate('/(tabs)/(daftar)' as any)}>
              <View style={s.featuredTop}>
                <Image source={book.img} style={s.featuredCoverImg} resizeMode="cover" />
              </View>
              <View style={s.featuredBody}>
                <Text style={s.featuredTitle} numberOfLines={1}>{book.title}</Text>
                <Text style={s.featuredAuthor}>{book.author}</Text>
                <Text style={s.featuredPrice}>{book.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Promo */}
        <Text style={s.sectionTitle}>🎉 Promo Spesial</Text>
        {loading && <ActivityIndicator color={c.accent} style={{ marginVertical: 20 }} />}
        {!loading && promos.length === 0 && (
          <Text style={s.emptyText}>Belum ada promo saat ini.</Text>
        )}
        {promos.map(a => (
          <TouchableOpacity key={a.id} style={[s.promoCard]} activeOpacity={0.85}
            onPress={() => router.navigate('/(tabs)/(home)/promo' as any)}>
            <Text style={s.promoLabel}>PROMO</Text>
            <Text style={s.promoTitle}>{a.title}</Text>
            <Text style={s.promoBody} numberOfLines={3}>{a.content}</Text>
            <Text style={s.promoDate}>{fmtDate(a.created_at)}</Text>
          </TouchableOpacity>
        ))}

        {/* CTA */}
        <TouchableOpacity style={s.cta}
          onPress={() => router.navigate('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
          <Logo size={44} />
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>Jelajahi Koleksi Buku</Text>
            <Text style={s.ctaSub}>Temukan buku favoritmu dengan harga terbaik</Text>
          </View>
          <Text style={s.ctaArrow}>→</Text>
        </TouchableOpacity>

      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
    </WebContainer>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },

  hero: {
    backgroundColor: c.purpleLight,
    paddingTop: 52, paddingBottom: 24, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    alignItems: 'center', gap: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  heroBg: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    width: '100%', height: '100%',
  },
  heroOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: c.purpleLight,
    opacity: 0.85,
  },
  heroGlow: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: c.accent,
    opacity: 0.08,
  },
  heroTitle: { fontSize: 21, fontWeight: '900', color: c.textPrimary, letterSpacing: 0.3 },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 14 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 14,
    paddingVertical: 12, width: '100%',
  },
  statItem: { alignItems: 'center', flex: 1 },
  statVal: { fontSize: 16, fontWeight: '900', color: c.textPrimary },
  statLabel: { fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: '600', marginTop: 1 },

  body: { padding: 16, paddingTop: 18 },

  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  quickBtn: {
    flex: 1, backgroundColor: c.surface, borderRadius: 14,
    padding: 14, alignItems: 'center', gap: 6,
    borderWidth: 1, borderColor: c.surfaceBorder,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}),
  },
  quickIcon: { fontSize: 22 },
  quickLabel: { fontSize: 11, fontWeight: '700', color: c.textSecondary, textAlign: 'center', lineHeight: 16 },

  sectionTitle: { fontSize: 15, fontWeight: '800', color: c.textPrimary, marginBottom: 12 },

  catScroll: { marginHorizontal: -16, marginBottom: 22 },
  catContent: { paddingHorizontal: 16, gap: 10 },
  catCard: {
    width: 110, borderRadius: 16, padding: 14,
    minHeight: 92, justifyContent: 'space-between',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}),
  },
  catIcon: { fontSize: 24, marginBottom: 4 },
  catLabel: { fontSize: 14, fontWeight: '900', color: c.textPrimary },
  catSub: { fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
  catArrow: { fontSize: 12, color: c.accentLight, marginTop: 6 },

  featuredScroll: { marginHorizontal: -16, marginBottom: 22 },
  featuredContent: { paddingHorizontal: 16, gap: 12 },
  featuredCard: {
    width: 140, borderRadius: 16, overflow: 'hidden',
    backgroundColor: c.surface, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  featuredTop: { height: 100 },
  featuredCoverImg: { width: '100%', height: 100, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  featuredBody: { padding: 10 },
  featuredTitle: { fontSize: 13, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  featuredAuthor: { fontSize: 11, color: c.textMuted, marginBottom: 4 },
  featuredPrice: { fontSize: 13, fontWeight: '900', color: c.accent },

  promoCard: {
    backgroundColor: c.surface, borderRadius: 14, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: c.accent,
  },
  promoLabel: {
    alignSelf: 'flex-start', backgroundColor: c.accent,
    borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, marginBottom: 7,
    color: c.white, fontSize: 10, fontWeight: '800', overflow: 'hidden',
  },
  promoTitle: { fontSize: 13, fontWeight: '800', color: c.textPrimary, marginBottom: 5 },
  promoBody: { fontSize: 12, color: c.textSecondary, lineHeight: 18, marginBottom: 5 },
  promoDate: { fontSize: 11, color: c.textMuted },

  emptyText: { color: c.textMuted, textAlign: 'center', marginBottom: 16, fontSize: 13 },

  cta: {
    backgroundColor: c.surface, borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4,
    borderWidth: 1, borderColor: c.accent,
  },
  ctaTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  ctaSub: { fontSize: 12, color: c.textSecondary },
  ctaArrow: { fontSize: 20, color: c.accent, fontWeight: '800' },
}));

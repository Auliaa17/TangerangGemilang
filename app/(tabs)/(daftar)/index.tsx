import { useState } from 'react';
import {
    Image,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { router } from 'expo-router';
import WebContainer from '../../../components/WebContainer';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { useCart } from '../../../contexts/CartContext';

const CATEGORIES = ['Semua', 'Fiksi', 'Non-Fiksi', 'Anak', 'Pendidikan', 'Komik', 'Novel'];

const COVER_COLORS = ['#5D4037','#4E342E','#6D4C41','#3E2723','#4A148C','#311B92','#1A237E','#01579B','#00695C','#33691E','#827717','#E65100'];

const IMG_ANAK = require('../../../assets/images/buku anak.jpg');
const IMG_LASKAR = require('../../../assets/images/laskar pelangi.jpg');
const IMG_BUMI = require('../../../assets/images/bumi manusia.jpg');
const IMG_ATOMIC = require('../../../assets/images/atomic habits.jpg');
const IMG_PULANG = require('../../../assets/images/pulangtereliye.jpg');
const IMG_KISAHJAWA = require('../../../assets/images/Kisah Tanah Jawa.jpg');
const IMG_IPA = require('../../../assets/images/Buku anak ipa.jpg');
const IMG_DONGENG = require('../../../assets/images/dongeng anak nusantara.jpg');
const IMG_RONGGENG = require('../../../assets/images/ronggeng dukuh paruk.jpg');
const IMG_SAPIENS = require('../../../assets/images/sapiens.jpg');
const IMG_KANCIL = require('../../../assets/images/sikancil dan buaya.jpg');
const IMG_ONEPIECE = require('../../../assets/images/onepiece.jpg');
const IMG_MATEMATIKA = require('../../../assets/images/buku matematika.jpg');

const BOOKS = [
  { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', price: 'Rp 85.000', category: 'Fiksi', cc: COVER_COLORS[0], rating: '4.8', img: IMG_LASKAR },
  { id: '2', title: 'Bumi Manusia', author: 'Pramoedya A', price: 'Rp 95.000', category: 'Fiksi', cc: COVER_COLORS[1], rating: '4.7', img: IMG_BUMI },
  { id: '3', title: 'Atomic Habits', author: 'James Clear', price: 'Rp 120.000', category: 'Non-Fiksi', cc: COVER_COLORS[2], rating: '4.9', img: IMG_ATOMIC },
  { id: '4', title: 'Pulang', author: 'Tere Liye', price: 'Rp 78.000', category: 'Novel', cc: COVER_COLORS[3], rating: '4.6', img: IMG_PULANG },
  { id: '5', title: 'Kisah Tanah Jawa', author: 'Bonaventura G', price: 'Rp 92.000', category: 'Komik', cc: COVER_COLORS[4], rating: '4.5', img: IMG_KISAHJAWA },
  { id: '6', title: 'IPA Kelas 6 SD', author: 'Kemendikbud', price: 'Rp 45.000', category: 'Pendidikan', cc: COVER_COLORS[5], rating: '4.3', img: IMG_IPA },
  { id: '7', title: 'Dongeng Anak Nusantara', author: 'Tim GMS', price: 'Rp 65.000', category: 'Anak', cc: COVER_COLORS[6], rating: '4.8', img: IMG_DONGENG },
  { id: '8', title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari', price: 'Rp 88.000', category: 'Fiksi', cc: COVER_COLORS[7], rating: '4.6', img: IMG_RONGGENG },
  { id: '9', title: 'Sapiens', author: 'Yuval Noah Harari', price: 'Rp 135.000', category: 'Non-Fiksi', cc: COVER_COLORS[8], rating: '4.7', img: IMG_SAPIENS },
  { id: '10', title: 'Si Kancil & Buaya', author: 'Buku Cerita', price: 'Rp 35.000', category: 'Anak', cc: COVER_COLORS[9], rating: '4.4', img: IMG_KANCIL },
  { id: '11', title: 'One Piece Vol.1', author: 'Eiichiro Oda', price: 'Rp 42.000', category: 'Komik', cc: COVER_COLORS[10], rating: '4.9', img: IMG_ONEPIECE },
  { id: '12', title: 'Matematika SMA', author: 'Kemendikbud', price: 'Rp 55.000', category: 'Pendidikan', cc: COVER_COLORS[11], rating: '4.2', img: IMG_MATEMATIKA },
];

export default function CatalogScreen() {
  const c = useColors();
  const [activeCat, setActiveCat] = useState('Semua');
  const [search, setSearch] = useState('');
  const { addItem, count } = useCart();

  const parsePrice = (p: string) => Number(p.replace(/[^0-9]/g, ''));

  const filtered = BOOKS.filter(b => {
    const matchCat = activeCat === 'Semua' || b.category === activeCat;
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={s.wrapper}>
    <WebContainer>
      <View style={s.container}>
      <View style={s.hero}>
        <View style={s.heroGlow} />
        <View style={s.heroTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.heroTitle}>📚 Katalog Buku</Text>
            <Text style={s.heroSub}>Temukan buku favoritmu</Text>
          </View>
          <TouchableOpacity style={s.cartBtn} onPress={() => router.navigate('/(tabs)/(daftar)/checkout' as any)} activeOpacity={0.8}>
            <Text style={s.cartIcon}>🛒</Text>
            {count > 0 && (
              <View style={s.cartBadge}>
                <Text style={s.cartBadgeText}>{count}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <TextInput
          style={s.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Cari judul atau penulis..."
          placeholderTextColor={c.textMuted}
        />
      </View>

      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={s.filterBar} contentContainerStyle={s.filterContent}
      >
        {CATEGORIES.map(f => (
          <TouchableOpacity
            key={f}
            style={[s.chip, activeCat === f && s.chipActive]}
            onPress={() => setActiveCat(f)}
            activeOpacity={0.75}
          >
            <Text style={[s.chipText, activeCat === f && s.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={s.list} contentContainerStyle={s.listContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.grid}>
          {filtered.length === 0 ? (
            <View style={s.center}>
              <Text style={{ fontSize: 48, marginBottom: 12 }}>📭</Text>
              <Text style={s.emptyTitle}>Buku Tidak Ditemukan</Text>
              <Text style={s.emptyText}>Coba kata kunci lain atau pilih kategori berbeda</Text>
            </View>
          ) : (
            filtered.map(book => (
              <TouchableOpacity key={book.id} style={s.bookCard} activeOpacity={0.85}
                onPress={() => alert(`📖 ${book.title}\nRp ${book.price}\nPenulis: ${book.author}`)}>
                {book.img ? (
                  <Image source={book.img} style={s.bookCoverImg} resizeMode="cover" />
                ) : (
                  <View style={[s.bookCoverWrap, { backgroundColor: book.cc }]}>
                    <View style={s.bookCoverDeco} />
                    <Text style={s.bookCoverTitle} numberOfLines={2}>{book.title}</Text>
                    <Text style={s.bookCoverAuthor} numberOfLines={1}>{book.author}</Text>
                  </View>
                )}
                <View style={s.bookInfo}>
                  <Text style={s.bookTitle} numberOfLines={1}>{book.title}</Text>
                  <Text style={s.bookAuthor} numberOfLines={1}>{book.author}</Text>
                  <View style={s.bookBottom}>
                    <Text style={s.bookPrice}>{book.price}</Text>
                    <View style={s.ratingBadge}>
                      <Text style={s.ratingText}>⭐ {book.rating}</Text>
                    </View>
                  </View>
                  <View style={s.bookActions}>
                    <TouchableOpacity style={s.beliBtn} onPress={() => {
                      addItem({
                        id: book.id, title: book.title,
                        author: book.author, price: book.price,
                        priceNum: parsePrice(book.price),
                      });
                      router.navigate('/(tabs)/(daftar)/checkout' as any);
                    }} activeOpacity={0.85}>
                      <Text style={s.beliBtnText}>Beli Sekarang</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={s.addBtn} onPress={() => {
                      addItem({
                        id: book.id, title: book.title,
                        author: book.author, price: book.price,
                        priceNum: parsePrice(book.price),
                      });
                    }} activeOpacity={0.7}>
                      <Text style={s.addBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
    </WebContainer>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  container: { flex: 1 },

  hero: {
    backgroundColor: c.purpleLight,
    paddingTop: 52, paddingBottom: 16, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  heroTopRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    marginBottom: 14,
  },
  cartBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  cartIcon: { fontSize: 20 },
  cartBadge: {
    position: 'absolute', top: -4, right: -4,
    backgroundColor: '#ef4444', borderRadius: 10,
    width: 20, height: 20, alignItems: 'center', justifyContent: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 11, fontWeight: '900' },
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
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 14 },
  searchInput: {
    backgroundColor: c.surface, borderRadius: 14, padding: 12,
    fontSize: 14, color: c.textPrimary,
    borderWidth: 1.5, borderColor: c.surfaceBorder,
  },

  filterBar: { maxHeight: 50, marginVertical: 12 },
  filterContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: {
    paddingVertical: 7, paddingHorizontal: 18, borderRadius: 20,
    backgroundColor: c.surface, borderWidth: 1, borderColor: c.surfaceBorder,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as any) : {}),
  },
  chipActive: { backgroundColor: c.accent, borderColor: c.accent },
  chipText: { fontSize: 13, fontWeight: '600', color: c.textMuted },
  chipTextActive: { color: c.white, fontWeight: '700' },

  center: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: c.textPrimary, marginBottom: 6 },
  emptyText: { color: c.textSecondary, fontSize: 13, textAlign: 'center' },

  list: { flex: 1 },
  listContent: { paddingHorizontal: 12, paddingTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },

  bookCard: {
    width: '48%', backgroundColor: c.surface, borderRadius: 16,
    overflow: 'hidden', borderWidth: 1, borderColor: c.surfaceBorder,
    marginBottom: 4,
    position: 'relative',
  },
  bookCoverWrap: {
    height: 120, padding: 10,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  bookCoverDeco: {
    position: 'absolute', top: 8, left: 0, right: 0,
    height: 2, backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 8,
  },
  bookCoverTitle: {
    fontSize: 14, fontWeight: '800', color: '#FFF8E1',
    lineHeight: 17, marginBottom: 2,
  },
  bookCoverAuthor: {
    fontSize: 10, color: 'rgba(255,248,225,0.6)',
    fontWeight: '600', marginBottom: 2,
  },
  bookCoverImg: {
    width: '100%', height: 140,
  },
  bookInfo: { padding: 10 },
  bookTitle: { fontSize: 13, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  bookAuthor: { fontSize: 11, color: c.textMuted, marginBottom: 6 },
  bookBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bookPrice: { fontSize: 13, fontWeight: '900', color: c.accent },
  ratingBadge: {
    backgroundColor: c.purpleDark, borderRadius: 6,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  ratingText: { fontSize: 10, color: c.textSecondary, fontWeight: '700' },

  bookActions: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    marginTop: 8,
  },
  beliBtn: {
    flex: 1, backgroundColor: c.accent, borderRadius: 8,
    paddingVertical: 7, alignItems: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  beliBtnText: { color: c.white, fontSize: 11, fontWeight: '800' },
  addBtn: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: c.surfaceBorder, alignItems: 'center', justifyContent: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  addBtnText: { color: c.textPrimary, fontWeight: '800', fontSize: 16, lineHeight: 18 },
}));

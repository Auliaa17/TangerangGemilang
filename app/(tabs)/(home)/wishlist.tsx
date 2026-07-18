import { useState } from 'react';
import { router } from 'expo-router';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { useCart, type CartItem } from '../../../contexts/CartContext';

const IMG_LASKAR = require('../../../assets/images/laskar pelangi.jpg');
const IMG_ATOMIC = require('../../../assets/images/atomic habits.jpg');
const IMG_BUMI = require('../../../assets/images/bumi manusia.jpg');
const IMG_PULANG = require('../../../assets/images/pulangtereliye.jpg');
const IMG_KISAHJAWA = require('../../../assets/images/Kisah Tanah Jawa.jpg');
const IMG_DONGENG = require('../../../assets/images/dongeng anak nusantara.jpg');
const IMG_RONGGENG = require('../../../assets/images/ronggeng dukuh paruk.jpg');
const IMG_SAPIENS = require('../../../assets/images/sapiens.jpg');
const IMG_KANCIL = require('../../../assets/images/sikancil dan buaya.jpg');
const IMG_ONEPIECE = require('../../../assets/images/onepiece.jpg');

type WishlistBook = {
  id: string;
  title: string;
  author: string;
  price: string;
  priceNum: number;
  rating: string;
  img: any;
};

const SAVED: WishlistBook[] = [
  { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', price: 'Rp 85.000', priceNum: 85000, rating: '4.8', img: IMG_LASKAR },
  { id: '3', title: 'Atomic Habits', author: 'James Clear', price: 'Rp 120.000', priceNum: 120000, rating: '4.9', img: IMG_ATOMIC },
  { id: '2', title: 'Bumi Manusia', author: 'Pramoedya A', price: 'Rp 95.000', priceNum: 95000, rating: '4.7', img: IMG_BUMI },
  { id: '4', title: 'Pulang', author: 'Tere Liye', price: 'Rp 78.000', priceNum: 78000, rating: '4.6', img: IMG_PULANG },
  { id: '5', title: 'Kisah Tanah Jawa', author: 'Bonaventura G', price: 'Rp 92.000', priceNum: 92000, rating: '4.5', img: IMG_KISAHJAWA },
  { id: '6', title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari', price: 'Rp 88.000', priceNum: 88000, rating: '4.6', img: IMG_RONGGENG },
  { id: '7', title: 'Sapiens', author: 'Yuval Noah Harari', price: 'Rp 135.000', priceNum: 135000, rating: '4.7', img: IMG_SAPIENS },
  { id: '8', title: 'Dongeng Anak Nusantara', author: 'Tim GMS', price: 'Rp 65.000', priceNum: 65000, rating: '4.8', img: IMG_DONGENG },
  { id: '9', title: 'Si Kancil & Buaya', author: 'Buku Cerita', price: 'Rp 35.000', priceNum: 35000, rating: '4.4', img: IMG_KANCIL },
  { id: '10', title: 'One Piece Vol.1', author: 'Eiichiro Oda', price: 'Rp 42.000', priceNum: 42000, rating: '4.9', img: IMG_ONEPIECE },
];

export default function WishlistScreen() {
  const c = useColors();
  const { addItem, count } = useCart();
  const [wishlist, setWishlist] = useState<WishlistBook[]>(SAVED);

  const removeItem = (id: string) => {
    setWishlist(prev => prev.filter(b => b.id !== id));
  };

  const addToCart = (book: WishlistBook) => {
    addItem({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      priceNum: book.priceNum,
    });
  };

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>❤️</Text></View>
        <Text style={s.heroTitle}>Wishlist</Text>
        <Text style={s.heroSub}>{wishlist.length} buku tersimpan</Text>
      </View>

      <View style={s.body}>
        {wishlist.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>💡</Text>
            <Text style={s.emptyTitle}>Wishlist Masih Kosong</Text>
            <Text style={s.emptyText}>Jelajahi katalog dan tambahkan buku favoritmu ke wishlist.</Text>
            <TouchableOpacity style={s.exploreBtn} onPress={() => router.navigate('/(tabs)/(daftar)' as any)}>
              <Text style={s.exploreBtnText}>Lihat Katalog →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={s.grid}>
              {wishlist.map((item) => (
                <View key={item.id} style={s.card}>
                  <TouchableOpacity
                    style={s.removeBtn}
                    onPress={() => {
                      Alert.alert(
                        'Hapus dari Wishlist',
                        `Hapus "${item.title}" dari wishlist?`,
                        [
                          { text: 'Batal', style: 'cancel' },
                          { text: 'Hapus', style: 'destructive', onPress: () => removeItem(item.id) },
                        ]
                      );
                    }}
                  >
                    <Text style={s.removeBtnText}>✕</Text>
                  </TouchableOpacity>

                  <View style={s.cardImageWrap}>
                    <Image source={item.img} style={s.cardImage} resizeMode="cover" />
                  </View>

                  <View style={s.cardBody}>
                    <Text style={s.cardTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={s.cardAuthor} numberOfLines={1}>{item.author}</Text>

                    <View style={s.cardMeta}>
                      <Text style={s.cardPrice}>{item.price}</Text>
                      <View style={s.ratingBadge}>
                        <Text style={s.ratingText}>⭐ {item.rating}</Text>
                      </View>
                    </View>

                    <TouchableOpacity style={s.keranjangBtn} onPress={() => addToCart(item)} activeOpacity={0.8}>
                      <Text style={s.keranjangBtnText}>+ Keranjang</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity style={s.beliCard} onPress={() => router.navigate('/(tabs)/(daftar)' as any)}>
              <Text style={s.beliTitle}>Cari buku lain?</Text>
              <Text style={s.beliSub}>Jelajahi koleksi lengkap kami</Text>
              <View style={s.beliBtn}><Text style={s.beliBtnText}>Katalog →</Text></View>
            </TouchableOpacity>
          </>
        )}
        <View style={{ height: 32 }} />
      </View>
    </ScrollView>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },

  hero: {
    backgroundColor: c.purple, alignItems: 'center',
    paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20,
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
  },
  backBtn: {
    position: 'absolute', top: 52, left: 20,
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 8,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center',
    justifyContent: 'center', marginBottom: 12, marginTop: 20,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)',
  },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },

  body: { padding: 16 },
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { fontSize: 56, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: c.textPrimary, marginBottom: 8 },
  emptyText: { fontSize: 13, color: c.textSecondary, textAlign: 'center', lineHeight: 19, marginBottom: 24 },
  exploreBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  exploreBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },

  card: {
    width: '47%', backgroundColor: c.surface, borderRadius: 18,
    borderWidth: 1, borderColor: c.surfaceBorder,
    position: 'relative',
  },
  removeBtn: {
    position: 'absolute', top: 6, right: 6, zIndex: 10,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center', justifyContent: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  removeBtnText: { color: '#fff', fontSize: 14, fontWeight: '800' },

  cardImageWrap: { height: 130, backgroundColor: c.purpleDark, borderTopLeftRadius: 18, borderTopRightRadius: 18, overflow: 'hidden' },
  cardImage: { width: '100%', height: '100%' },

  cardBody: { padding: 10 },
  cardTitle: { fontSize: 13, fontWeight: '800', color: c.textPrimary, marginBottom: 2 },
  cardAuthor: { fontSize: 11, color: c.textMuted, marginBottom: 6 },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardPrice: { fontSize: 13, fontWeight: '900', color: c.accent },
  ratingBadge: { backgroundColor: c.purpleDark, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  ratingText: { fontSize: 10, color: c.textSecondary, fontWeight: '700' },

  keranjangBtn: {
    backgroundColor: c.accent, borderRadius: 8,
    paddingVertical: 7, alignItems: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  keranjangBtnText: { color: c.white, fontSize: 12, fontWeight: '800' },

  beliCard: {
    backgroundColor: c.navy, borderRadius: 20, padding: 20,
    alignItems: 'center', marginTop: 12,
  },
  beliTitle: { fontSize: 16, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  beliSub: { fontSize: 13, color: c.textMuted, marginBottom: 14 },
  beliBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  beliBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
}));
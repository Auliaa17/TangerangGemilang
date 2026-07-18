import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

const FAQS = [
  { q: 'Bagaimana cara memesan buku?', a: 'Pilih buku yang kamu suka dari katalog, klik tombol +, lalu lanjutkan ke halaman pesanan untuk checkout.' },
  { q: 'Berapa lama waktu pengiriman?', a: 'Pengiriman dalam kota 1-2 hari, luar kota 3-7 hari kerja tergantung lokasi dan ekspedisi.' },
  { q: 'Apakah ada minimal pembelian?', a: 'Tidak ada minimal pembelian. Kamu bisa beli 1 buku pun akan kami proses.' },
  { q: 'Metode pembayaran apa saja?', a: 'Kami menerima transfer bank (BCA, Mandiri, BRI), GoPay, OVO, dan COD untuk area tertentu.' },
  { q: 'Bisa retur jika buku rusak?', a: 'Bisa. Laporkan dalam 2x24 jam setelah diterima dengan foto bukti, kami akan ganti dengan buku baru.' },
  { q: 'Apakah ada diskon untuk pembelian banyak?', a: 'Ya, kami memberikan diskon khusus untuk pembelian grosir minimal 10 buku. Hubungi kami untuk detailnya.' },
  { q: 'Bagaimana cara melacak pesanan?', a: 'Cek tab Pesanan di aplikasi. Nomor resi akan dikirim via WhatsApp setelah paket dikirim.' },
  { q: 'Apakah buku yang dijual orisinal?', a: '100% orisinal. Kami hanya menjual buku dari penerbit resmi dan distributor terpercaya.' },
];

export default function FAQScreen() {
  const c = useColors();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={s.heroIcon}><Text style={s.heroEmoji}>❓</Text></View>
        <Text style={s.heroTitle}>FAQ</Text>
        <Text style={s.heroSub}>Pertanyaan yang sering ditanyakan</Text>
      </View>

      <View style={s.body}>
        {FAQS.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[s.card, open === i && s.cardOpen]}
            onPress={() => setOpen(open === i ? null : i)}
            activeOpacity={0.85}
          >
            <View style={s.cardHeader}>
              <Text style={s.question}>{item.q}</Text>
              <Text style={s.chevron}>{open === i ? '▲' : '▼'}</Text>
            </View>
            {open === i && (
              <View style={s.answerWrap}>
                <View style={s.answerDivider} />
                <Text style={s.answer}>{item.a}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        <View style={s.ctaCard}>
          <Text style={s.ctaText}>Masih ada pertanyaan lain?</Text>
          <TouchableOpacity style={s.ctaBtn} onPress={() => router.navigate('/(tabs)/(home)/kontakkami' as any)}>
            <Text style={s.ctaBtnText}>Hubungi Kami →</Text>
          </TouchableOpacity>
        </View>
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
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  card: { backgroundColor: c.surface, borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: c.surfaceBorder },
  cardOpen: { borderColor: c.purpleLight, backgroundColor: c.navyLight },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  question: { flex: 1, fontSize: 14, fontWeight: '700', color: c.textPrimary, lineHeight: 20 },
  chevron: { fontSize: 12, color: c.accent, marginTop: 2 },
  answerWrap: { marginTop: 12 },
  answerDivider: { height: 1, backgroundColor: c.purpleLight, marginBottom: 12 },
  answer: { fontSize: 13, color: c.textSecondary, lineHeight: 20 },
  ctaCard: { backgroundColor: c.navy, borderRadius: 18, padding: 20, alignItems: 'center', marginTop: 8 },
  ctaText: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 },
  ctaBtn: { backgroundColor: c.accent, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  ctaBtnText: { color: c.white, fontWeight: '800', fontSize: 14 },
}));

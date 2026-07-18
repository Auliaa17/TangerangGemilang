import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    Linking,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Logo from '../../../components/Logo';
import WebContainer from '../../../components/WebContainer';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { getQnA, type QnAItem } from '../../../services/qna';

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Bagaimana cara memesan buku?',
    a: 'Pilih buku yang kamu suka di halaman Katalog, tap "Beli Sekarang" atau tambah ke keranjang. Lanjut ke Checkout, isi data pemesanan, pilih metode pembayaran, lalu konfirmasi pesanan.',
  },
  {
    q: 'Berapa lama waktu pengiriman?',
    a: 'Estimasi pengiriman 3-5 hari kerja untuk area Jawa, dan 5-7 hari kerja untuk luar Jawa.',
  },
  {
    q: 'Apakah ada minimal pembelian?',
    a: 'Tidak ada minimal pembelian. Kamu bisa membeli 1 buku pun tetap kami proses.',
  },
  {
    q: 'Bagaimana cara pembayaran?',
    a: 'Kami menerima pembayaran via Transfer Bank (BCA, Mandiri, BRI), Tunai (COD), dan Kartu Kredit.',
  },
  {
    q: 'Bisa retur jika buku rusak?',
    a: 'Bisa. Laporkan dalam 1x24 jam setelah barang diterima dengan menyertakan foto/video bukti kerusakan. Kami akan mengganti buku yang rusak.',
  },
  {
    q: 'Apakah tersedia buku digital (ebook)?',
    a: 'Saat ini kami hanya menjual buku fisik. Untuk ebook belum tersedia.',
  },
];

function SectionHead({ title }: { title: string }) {
  return (
    <View style={s.sectionHead}>
      <View style={s.bar} />
      <Text style={s.sectionTitle}>{title}</Text>
    </View>
  );
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function QnASection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [items, setItems] = useState<QnAItem[]>([]);

  const loadQnA = useCallback(async () => {
    try {
      const res = await getQnA();
      setItems(res.qna);
    } catch {}
  }, []);

  useEffect(() => { loadQnA(); }, [loadQnA]);

  return (
    <View style={s.card}>
      <SectionHead title="❓ FAQ — Pertanyaan Umum" />
      {FAQ.map((faq, i) => {
        const isOpen = openIdx === i;
        return (
          <TouchableOpacity key={i} style={[s.faqItem, i < FAQ.length - 1 && s.faqBorder]}
            onPress={() => setOpenIdx(isOpen ? null : i)} activeOpacity={0.8}>
            <View style={s.faqHeader}>
              <Text style={s.faqQuestion}>{faq.q}</Text>
              <Text style={s.faqArrow}>{isOpen ? '−' : '+'}</Text>
            </View>
            {isOpen && (
              <View style={s.faqAnswer}>
                <Text style={s.faqAnswerText}>{faq.a}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}

      {items.length > 0 && (
        <>
          <View style={s.qnaDivider} />
          <Text style={s.qnaListTitle}>Pertanyaan dari Pengunjung</Text>
          {items.map((item, i) => (
            <View key={item.id} style={[s.qnaItem, i < items.length - 1 && s.qnaItemBorder]}>
              <View style={s.qnaQ}>
                <View style={s.qnaAvatar}>
                  <Text style={s.qnaAvatarText}>{item.name.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.qnaName}>{item.name}</Text>
                  <Text style={s.qnaDate}>{fmtDate(item.created_at)}</Text>
                </View>
              </View>
              <Text style={s.qnaQuestionText}>❓  {item.question}</Text>
              {item.answer ? (
                <View style={s.answerBox}>
                  <Text style={s.answerBadge}>📚 Toko Buku Aul</Text>
                  <Text style={s.answerText}>{item.answer}</Text>
                </View>
              ) : (
                <View style={s.waitingBox}>
                  <Text style={s.waitingText}>⏳  Menunggu jawaban...</Text>
                </View>
              )}
            </View>
          ))}
        </>
      )}
    </View>
  );
}

export default function InfoScreen() {
  const c = useColors();
  return (
    <View style={s.wrapper}>
    <WebContainer>
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <View style={s.heroGlow} />
        <Logo size={80} />
        <Text style={s.heroTitle}>Toko Buku Aul</Text>
        <Text style={s.heroSub}>Toko Buku Online  ·  Sejak 2025</Text>
      </View>

      <View style={s.body}>
        {/* Tentang */}
        <View style={s.card}>
          <SectionHead title="Tentang Kami" />
          <Text style={s.desc}>Toko Buku Aul adalah toko buku online yang menyediakan berbagai macam buku berkualitas dengan harga terbaik. Kami berkomitmen untuk memudahkan pecinta buku dalam menemukan dan membeli buku favorit mereka.</Text>
          <View style={s.statsRow}>
            {[['1000+','Judul'],['50+','Kategori'],['500+','Pembeli'],['⭐ 4.8','Rating']].map(([v,l]) => (
              <View key={l} style={s.statItem}>
                <Text style={s.statVal}>{v}</Text>
                <Text style={s.statLabel}>{l}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Kontak */}
        <View style={s.card}>
          <SectionHead title="Kontak & Lokasi" />
          {[
            { icon: '📍', label: 'Alamat',   val: 'Gramedia Tangerang City\nJl. Jend. Sudirman No.1, Tanah Tinggi\nTangerang, Banten 15113', fn: () => Linking.openURL('https://maps.google.com/?q=Gramedia+Tangerang+City') },
            { icon: '📞', label: 'Telepon',  val: '0812-3456-7890', fn: () => Linking.openURL('tel:081234567890') },
            { icon: '💬', label: 'WhatsApp', val: '0851-7811-8443', fn: () => Linking.openURL('https://wa.me/6285178118443') },
            { icon: '✉️', label: 'Email',    val: 'tokobukuaul@gmail.com', fn: () => Linking.openURL('mailto:tokobukuaul@gmail.com') },
          ].map((c, i, arr) => (
            <TouchableOpacity key={c.label}
              style={[s.row, i === arr.length - 1 && { borderBottomWidth: 0 }]}
              onPress={c.fn} activeOpacity={0.75}>
              <Text style={s.rowIcon}>{c.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.rowLabel}>{c.label}</Text>
                <Text style={s.rowVal}>{c.val}</Text>
              </View>
              <Text style={s.rowArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* QnA */}
        <QnASection />

        {/* CTA */}
        <TouchableOpacity style={s.cta}
          onPress={() => router.navigate('/(tabs)/(daftar)' as any)} activeOpacity={0.85}>
          <Logo size={42} />
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>Mulai Belanja</Text>
            <Text style={s.ctaSub}>Temukan buku favoritmu sekarang</Text>
          </View>
          <Text style={s.ctaArrow}>→</Text>
        </TouchableOpacity>

        <Text style={s.version}>Toko Buku Aul v1.0.0  ·  © 2026</Text>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
    </WebContainer>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  container: { flex: 1 },
  hero: {
    backgroundColor: c.purpleLight,
    paddingTop: 52, paddingBottom: 22, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    alignItems: 'center', gap: 4,
    position: 'relative',
    overflow: 'hidden',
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
  heroTitle: { fontSize: 21, fontWeight: '900', color: c.textPrimary, marginTop: 4 },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)' },
  body: { padding: 16, paddingTop: 16 },
  card: {
    backgroundColor: c.surface, borderRadius: 16, padding: 15,
    marginBottom: 12, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  bar: { width: 4, height: 15, backgroundColor: c.accent, borderRadius: 2, marginRight: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary },
  desc: { fontSize: 13, color: c.textSecondary, lineHeight: 20, marginBottom: 12 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: c.purpleDark, borderRadius: 12, paddingVertical: 11,
  },
  statItem: { alignItems: 'center', flex: 1 },
  statVal: { fontSize: 15, fontWeight: '900', color: c.accentLight },
  statLabel: { fontSize: 10, color: c.textMuted, fontWeight: '600', marginTop: 1 },
  row: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: c.surfaceBorder, gap: 11,
  },
  rowIcon: { fontSize: 18, width: 28, textAlign: 'center' },
  rowLabel: { fontSize: 10, color: c.textMuted, fontWeight: '600', marginBottom: 1 },
  rowVal: { fontSize: 12, fontWeight: '600', color: c.textPrimary, lineHeight: 17 },
  rowArrow: { fontSize: 16, color: c.textMuted },

  // FAQ
  faqItem: { paddingVertical: 14 },
  faqBorder: { borderBottomWidth: 1, borderBottomColor: c.surfaceBorder },
  faqHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: { fontSize: 13, fontWeight: '700', color: c.textPrimary, flex: 1, lineHeight: 19 },
  faqArrow: { fontSize: 18, color: c.accent, fontWeight: '800', marginLeft: 12 },
  faqAnswer: {
    marginTop: 10, backgroundColor: c.navy, borderRadius: 10,
    padding: 12, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  faqAnswerText: { fontSize: 12, color: c.textSecondary, lineHeight: 19 },

  qnaDivider: { height: 1, backgroundColor: c.surfaceBorder, marginVertical: 16 },
  qnaListTitle: { fontSize: 12, fontWeight: '700', color: c.textMuted, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 },
  qnaItem: { paddingVertical: 13 },
  qnaItemBorder: { borderBottomWidth: 1, borderBottomColor: c.surfaceBorder },
  qnaQ: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 7 },
  qnaAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center',
  },
  qnaAvatarText: { color: c.white, fontSize: 13, fontWeight: '800' },
  qnaName: { fontSize: 13, fontWeight: '700', color: c.textPrimary },
  qnaDate: { fontSize: 11, color: c.textMuted, marginTop: 1 },
  qnaQuestionText: { fontSize: 13, color: c.textPrimary, lineHeight: 19, marginBottom: 9, marginLeft: 42 },
  answerBox: {
    backgroundColor: c.navy, borderRadius: 11, padding: 11,
    marginLeft: 42, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  answerBadge: { fontSize: 11, fontWeight: '800', color: c.accentLight, marginBottom: 5 },
  answerText: { fontSize: 13, color: c.textSecondary, lineHeight: 19 },
  waitingBox: {
    backgroundColor: c.surface, borderRadius: 10, padding: 9,
    marginLeft: 42, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  waitingText: { fontSize: 12, color: c.textMuted },

  // QnA from API

  cta: {
    backgroundColor: c.surface, borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12,
    borderWidth: 1, borderColor: c.accent,
  },
  ctaTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 1 },
  ctaSub: { fontSize: 12, color: c.textSecondary },
  ctaArrow: { fontSize: 20, color: c.accent, fontWeight: '800' },
  version: { textAlign: 'center', fontSize: 11, color: c.textMuted, marginBottom: 4 },
}));

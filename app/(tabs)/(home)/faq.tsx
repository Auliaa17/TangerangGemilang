import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../../../constants/theme';

const FAQS = [
  { q: 'Apa itu Sekolah Bola Voli Tangerang Gemilang?', a: 'Sekolah Bola Voli Tangerang Gemilang adalah lembaga pendidikan olahraga yang berdedikasi mencetak atlet bola voli berprestasi. Kami membina atlet dari kategori U-12 hingga Senior.' },
  { q: 'Berapa biaya pendaftaran?', a: 'Biaya pendaftaran bervariasi tergantung kategori usia. Hubungi kami di info@voligemilang.id atau datang langsung ke GOR Tangerang Gemilang untuk informasi biaya terkini.' },
  { q: 'Dimana lokasi latihan?', a: 'Semua sesi latihan dilaksanakan di GOR Tangerang Gemilang, Jl. Bola Voli No. 1, Tangerang. Fasilitas lengkap dengan lapangan standar nasional.' },
  { q: 'Apakah ada tes masuk?', a: 'Ya, ada sesi seleksi untuk menentukan kategori dan kelompok latihan yang sesuai. Seleksi bersifat ramah dan tidak menghalangi calon atlet untuk bergabung.' },
  { q: 'Bagaimana cara mendaftar?', a: 'Klik tab "Daftar" di aplikasi ini, isi formulir pendaftaran secara lengkap, dan tunggu konfirmasi dari tim kami. Pendaftaran juga bisa dilakukan langsung di sekretariat.' },
  { q: 'Berapa lama durasi latihan?', a: 'Setiap sesi latihan berlangsung 2 jam. Frekuensi latihan 2–3 kali seminggu tergantung kategori. Lihat jadwal lengkap di tab "Jadwal".' },
  { q: 'Apakah ada seragam khusus?', a: 'Atlet yang diterima akan mendapatkan seragam latihan resmi Tangerang Gemilang. Untuk pendaftar 50 pertama, seragam diberikan gratis.' },
  { q: 'Siapa saja pelatih kami?', a: 'Tim pelatih kami terdiri dari: Coach Budi Santoso (U-12/U-14), Coach Hendra Prasetyo (U-16), Coach Dewi Anggraini (U-18), dan Coach Agus Wijaya (Senior). Semua berpengalaman di kompetisi nasional.' },
];

export default function FAQScreen() {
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
          <TouchableOpacity style={s.ctaBtn} onPress={() => router.push('/(tabs)/(home)/kontakkami' as any)}>
            <Text style={s.ctaBtnText}>Hubungi Kami →</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.purpleBg },
  hero: { backgroundColor: C.purple, alignItems: 'center', paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  heroIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12, marginTop: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)' },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.82)' },
  body: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: C.grayBorder, shadowColor: C.purple, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardOpen: { borderColor: C.purpleLight, backgroundColor: C.purpleSoft },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  question: { flex: 1, fontSize: 14, fontWeight: '700', color: C.navy, lineHeight: 20 },
  chevron: { fontSize: 12, color: C.purple, marginTop: 2 },
  answerWrap: { marginTop: 12 },
  answerDivider: { height: 1, backgroundColor: C.purpleLight, marginBottom: 12 },
  answer: { fontSize: 13, color: C.gray, lineHeight: 20 },
  ctaCard: { backgroundColor: C.navy, borderRadius: 18, padding: 20, alignItems: 'center', marginTop: 8 },
  ctaText: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 },
  ctaBtn: { backgroundColor: C.purple, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  ctaBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});

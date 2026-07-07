import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

export default function SyaratKetentuanScreen() {
  const c = useColors();
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={s.heroIcon}>📜</Text>
        <Text style={s.heroTitle}>Syarat & Ketentuan</Text>
        <Text style={s.heroSub}>Terakhir diperbarui: 1 Juli 2026</Text>
      </View>

      <View style={s.body}>
        <Section title="1. Penerimaan Ketentuan">
          <Text style={s.text}>
            Dengan menggunakan aplikasi Toko Buku Aul, Anda menyetujui syarat dan ketentuan yang berlaku. Jika Anda tidak setuju, harap tidak menggunakan aplikasi ini.
          </Text>
        </Section>

        <Section title="2. Pendaftaran Akun">
          <Text style={s.text}>
            • Anda harus memberikan informasi yang akurat dan lengkap{'\n'}
            • Anda bertanggung jawab menjaga kerahasiaan kata sandi{'\n'}
            • Satu orang hanya boleh memiliki satu akun{'\n'}
            • Usia minimal pendaftaran adalah 12 tahun{'\n'}
            • Untuk peserta di bawah 18 tahun, diperlukan izin orang tua/wali
          </Text>
        </Section>

        <Section title="3. Pemesanan & Pembayaran">
          <Text style={s.text}>
            • Pesanan akan diproses setelah pembayaran dikonfirmasi{'\n'}
            • Harga dapat berubah sewaktu-waktu tanpa pemberitahuan{'\n'}
            • Data pemesanan harus benar dan dapat dipertanggungjawabkan{'\n'}
            • Pembatalan pesanan dikenakan biaya administrasi
          </Text>
        </Section>

        <Section title="4. Pengiriman">
          <Text style={s.text}>
            • Waktu pengiriman tergantung lokasi dan ekspedisi{'\n'}
            • Ongkos kirim ditanggung pembeli kecuali ada promo{'\n'}
            • Kerusakan akibat pengiriman harus dilaporkan maksimal 2x24 jam
          </Text>
        </Section>

        <Section title="5. Penggunaan Aplikasi">
          <Text style={s.text}>
            • Dilarang menyalahgunakan fitur aplikasi{'\n'}
            • Dilarang menyebarkan konten tidak pantas melalui QnA{'\n'}
            • Admin berhak menghapus pertanyaan yang melanggar
          </Text>
        </Section>

        <Section title="6. Batasan Tanggung Jawab">
          <Text style={s.text}>
            Toko Buku Aul tidak bertanggung jawab atas:{'\n\n'}
            • Kerugian akibat penggunaan aplikasi{'\n'}
            • Gangguan teknis di luar kendali kami{'\n'}
            • Akurasi informasi dari pihak ketiga
          </Text>
        </Section>

        <Section title="7. Perubahan Ketentuan">
          <Text style={s.text}>
            Kami berhak mengubah syarat dan ketentuan ini. Pengguna akan diberitahu melalui aplikasi.
          </Text>
        </Section>

        <Section title="8. Hukum yang Berlaku">
          <Text style={s.text}>
            Syarat dan ketentuan ini diatur oleh hukum Indonesia.
          </Text>
        </Section>

        <View style={s.footer}>
          <Text style={s.footerText}>© 2026 Toko Buku Aul. All rights reserved.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const s = useStyles((c) => ({
  container: { flex: 1, backgroundColor: c.black },
  hero: { backgroundColor: c.purpleLight, paddingTop: 52, paddingBottom: 28, paddingHorizontal: 24, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { position: 'absolute', top: 52, left: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
  heroIcon: { fontSize: 40, marginBottom: 10 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: c.textPrimary, textAlign: 'center' },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 6, textAlign: 'center' },
  body: { padding: 16, paddingTop: 20 },
  section: { marginBottom: 22 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: c.accentLight, marginBottom: 8 },
  text: { fontSize: 13, color: c.textSecondary, lineHeight: 21 },
  footer: { borderTopWidth: 1, borderTopColor: c.surfaceBorder, paddingVertical: 16, marginTop: 8 },
  footerText: { textAlign: 'center', fontSize: 11, color: c.textMuted },
}));

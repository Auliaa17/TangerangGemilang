import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors, type ThemeColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';

export default function KebijakanPrivasiScreen() {
  const c = useColors();
  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.hero}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={s.heroIcon}>🔒</Text>
        <Text style={s.heroTitle}>Kebijakan Privasi</Text>
        <Text style={s.heroSub}>Terakhir diperbarui: 1 Juli 2026</Text>
      </View>

      <View style={s.body}>
        <Section title="1. Informasi yang Kami Kumpulkan">
          <Text style={s.text}>
            Kami mengumpulkan informasi berikut saat Anda mendaftar dan menggunakan aplikasi:{'\n\n'}
            • Data pribadi: nama lengkap, email, nomor telepon, alamat{'\n'}
            • Data alamat pengiriman{'\n'}
            • Riwayat pesanan dan pembelian{'\n'}
            • Data penggunaan: interaksi dengan fitur aplikasi{'\n'}
          </Text>
        </Section>

        <Section title="2. Cara Kami Menggunakan Data">
          <Text style={s.text}>
            Data Anda digunakan untuk:{'\n\n'}
            • Memproses dan mengirim pesanan{'\n'}
            • Mengelola akun dan preferensi Anda{'\n'}
            • Mengirim promo dan informasi buku terbaru{'\n'}
            • Meningkatkan kualitas layanan{'\n'}
            • Komunikasi terkait pesanan dan pengiriman{'\n'}
          </Text>
        </Section>

        <Section title="3. Penyimpanan & Keamanan">
          <Text style={s.text}>
            Data Anda disimpan di server yang aman dengan akses terbatas. Kata sandi dienkripsi menggunakan bcrypt. Kami menggunakan token JWT untuk menjaga sesi login Anda tetap aman.
          </Text>
        </Section>

        <Section title="4. Pembagian Data">
          <Text style={s.text}>
            Kami tidak menjual, menukar, atau membagikan data pribadi Anda kepada pihak ketiga, kecuali diwajibkan oleh hukum.
          </Text>
        </Section>

        <Section title="5. Hak Anda">
          <Text style={s.text}>
            Anda berhak untuk:{'\n\n'}
            • Mengakses data pribadi Anda{'\n'}
            • Memperbaiki data yang tidak akurat{'\n'}
            • Menghapus akun dan data Anda{'\n'}
            • Menarik izin penggunaan data{'\n'}
          </Text>
        </Section>

        <Section title="6. Perubahan Kebijakan">
          <Text style={s.text}>
            Kebijakan privasi ini dapat diperbarui sewaktu-waktu. Perubahan akan diinformasikan melalui aplikasi.
          </Text>
        </Section>

        <Section title="7. Kontak">
          <Text style={s.text}>
            Jika ada pertanyaan tentang kebijakan privasi ini, hubungi kami di:{'\n\n'}
            Email: tokobukuaul@gmail.com{'\n'}
            WhatsApp: 0851-7811-8443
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

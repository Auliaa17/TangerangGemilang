/**
 * Komponen Logo Tangerang Gemilang
 * - Jika assets/images/logo.png ada → tampilkan gambar asli
 * - Jika belum ada → tampilkan emblem placeholder yang mirip logo
 *
 * Cara pasang logo asli:
 *   1. Simpan gambar logo ke: assets/images/logo.png
 *   2. Restart: npx expo start --clear
 */
import { Image, StyleSheet, Text, View } from 'react-native';

let LOGO_SRC: any = null;
try {
  LOGO_SRC = require('../assets/images/logo.png');
} catch {
  LOGO_SRC = null;
}

type Props = { size?: number };

export default function Logo({ size = 90 }: Props) {
  if (LOGO_SRC) {
    return (
      <Image
        source={LOGO_SRC}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    );
  }

  // ── Fallback emblem ──────────────────────────────────────────────
  const r = size / 2;
  const fontSize = size * 0.2;
  const subSize = size * 0.12;

  return (
    <View style={[s.outer, { width: size, height: size, borderRadius: r }]}>
      {/* Ring abu */}
      <View style={[s.ring, { width: size * 0.82, height: size * 0.82, borderRadius: size * 0.41 }]}>
        {/* Lingkaran dalam */}
        <View style={[s.inner, { width: size * 0.62, height: size * 0.62, borderRadius: size * 0.31 }]}>
          {/* Bola voli (simpel) */}
          <Text style={[s.ball, { fontSize: size * 0.32 }]}>🏐</Text>
        </View>
      </View>
      {/* Teks atas */}
      <View style={[s.textTop, { top: size * 0.06 }]}>
        <Text style={[s.textTopLabel, { fontSize: subSize }]}>TANGERANG</Text>
      </View>
      {/* Teks bawah */}
      <View style={[s.textBottom, { bottom: size * 0.06 }]}>
        <Text style={[s.textBottomLabel, { fontSize: subSize }]}>GEMILANG</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  outer: {
    backgroundColor: '#1a2f5e',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#3a5a9a',
    overflow: 'hidden',
  },
  ring: {
    backgroundColor: '#8a9ab8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    backgroundColor: '#8a9ab8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ball: {
    lineHeight: undefined,
  },
  textTop: {
    position: 'absolute',
    alignSelf: 'center',
  },
  textTopLabel: {
    color: '#fff',
    fontWeight: '900',
    letterSpacing: 1,
  },
  textBottom: {
    position: 'absolute',
    alignSelf: 'center',
  },
  textBottomLabel: {
    color: '#fff',
    fontWeight: '900',
    letterSpacing: 1,
  },
});

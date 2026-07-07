import { Image, StyleSheet, View } from 'react-native';

type Props = { size?: number };

export default function Logo({ size = 90 }: Props) {
  const w = size * 1.4;
  const h = size * 0.76;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Image
        source={require('../assets/images/Gemini_Generated_Image_k78zbzk78zbzk78z.png')}
        style={{ width: w, height: h, borderRadius: 12 }}
        resizeMode="contain"
      />
    </View>
  );
}

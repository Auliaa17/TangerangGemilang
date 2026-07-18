import { Image, View } from 'react-native';

type Props = { size?: number };

export default function Logo({ size = 90 }: Props) {
  const diameter = size * 0.9;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Image
        source={require('../assets/images/Gemini_Generated_Image_k78zbzk78zbzk78z.png')}
        style={{ width: diameter, height: diameter, borderRadius: diameter / 2 }}
        resizeMode="cover"
      />
    </View>
  );
}

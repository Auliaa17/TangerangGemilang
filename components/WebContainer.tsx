import { Platform, View, type ViewProps } from 'react-native';

export default function WebContainer({ style, children, ...props }: ViewProps) {
  return (
    <View
      style={[
        { flex: 1 },
        Platform.OS === 'web' && {
          width: '100%',
          maxWidth: 480,
          alignSelf: 'center',
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { C } from '../../constants/theme';

function Icon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: focused ? 22 : 19, opacity: focused ? 1 : 0.5 }}>
      {emoji}
    </Text>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: '#5a7a9a',
        tabBarStyle: {
          backgroundColor: C.black,
          borderTopWidth: 1,
          borderTopColor: '#1e2d42',
          paddingBottom: 6,
          paddingTop: 6,
          height: 62,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{ title: 'Beranda', tabBarIcon: ({ focused }) => <Icon emoji="🏠" focused={focused} /> }}
      />
      <Tabs.Screen
        name="(daftar)"
        options={{ title: 'Daftar', tabBarIcon: ({ focused }) => <Icon emoji="📝" focused={focused} /> }}
      />
      <Tabs.Screen
        name="(jadwal)"
        options={{ title: 'Jadwal', tabBarIcon: ({ focused }) => <Icon emoji="📅" focused={focused} /> }}
      />
      <Tabs.Screen
        name="(info)"
        options={{ title: 'Info', tabBarIcon: ({ focused }) => <Icon emoji="ℹ️" focused={focused} /> }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{ title: 'Akun', tabBarIcon: ({ focused }) => <Icon emoji="👤" focused={focused} /> }}
      />
    </Tabs>
  );
}

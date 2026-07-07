import { Tabs } from 'expo-router';
import { useColors } from '../../contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

const TABS: { name: string; title: string; icon: IoniconsName; iconFocused: IoniconsName }[] = [
  { name: '(home)',    title: 'Beranda', icon: 'home-outline',        iconFocused: 'home' },
  { name: '(daftar)',  title: 'Katalog', icon: 'book-outline',        iconFocused: 'book' },
  { name: '(jadwal)',  title: 'Pesanan', icon: 'receipt-outline',     iconFocused: 'receipt' },
  { name: '(info)',    title: 'Info',    icon: 'information-circle-outline', iconFocused: 'information-circle' },
  { name: '(profile)', title: 'Akun',    icon: 'person-outline',       iconFocused: 'person' },
];

export default function TabLayout() {
  const c = useColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: {
          backgroundColor: c.black,
          borderTopWidth: 1,
          borderTopColor: c.surfaceBorder,
          paddingBottom: 6,
          paddingTop: 6,
          height: 62,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      }}
    >
      {TABS.map(tab => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={focused ? tab.iconFocused : tab.icon}
                size={focused ? 24 : 22}
                color={focused ? c.accent : c.textMuted}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

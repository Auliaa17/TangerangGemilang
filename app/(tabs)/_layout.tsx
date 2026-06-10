import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>

      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />

      <Tabs.Screen
        name="produk"
        options={{
          title: 'Produk',
        }}
      />

      <Tabs.Screen
        name="login"
        options={{
          title: 'Admin',
        }}
      />

    </Tabs>
  );
}
import { useState } from 'react';
import {
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useColors } from '../../../contexts/ThemeContext';
import { useStyles } from '../../../utils/useStyles';
import { useCart, type CartItem, type PlacedOrder } from '../../../contexts/CartContext';

function fmtPrice(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

const PAYMENTS = [
  { key: 'transfer', label: 'Transfer Bank', icon: '🏦' },
  { key: 'cash', label: 'Tunai (COD)', icon: '💵' },
  { key: 'card', label: 'Kartu Kredit', icon: '💳' },
];

export default function CheckoutScreen() {
  const c = useColors();
  const { items, total, placeOrder } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [payment, setPayment] = useState('transfer');
  const [submitted, setSubmitted] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [snapshotItems, setSnapshotItems] = useState<CartItem[]>([]);
  const [snapshotTotal, setSnapshotTotal] = useState(0);

  const handleOrder = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    setSnapshotItems([...items]);
    setSnapshotTotal(total);
    const order = placeOrder(name.trim(), address.trim(), phone.trim(), payment);
    setPlacedOrder(order);
    setSubmitted(true);
  };

  if (submitted && placedOrder) {
    const dateStr = placedOrder.date;
    const invId = placedOrder.id;

    return (
      <View style={s.wrapper}>
        <ScrollView contentContainerStyle={s.scroll}>
          <View style={s.successBox}>
            <Text style={s.successIcon}>✅</Text>
            <Text style={s.successTitle}>Pesanan Berhasil!</Text>
            <Text style={s.successId}>{invId}</Text>
            <Text style={s.successDate}>{dateStr}</Text>
          </View>

          <View style={s.card}>
            <Text style={s.cardTitle}>📋 Ringkasan Pesanan</Text>
            {snapshotItems.map(item => (
              <View key={item.id} style={s.itemRow}>
                <View style={{ flex: 1 }}>
                  <Text style={s.itemName}>{item.title}</Text>
                  <Text style={s.itemQty}>{item.qty} x {item.price}</Text>
                </View>
                <Text style={s.itemSubtotal}>{fmtPrice(item.priceNum * item.qty)}</Text>
              </View>
            ))}
            <View style={s.divider} />
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>Total</Text>
              <Text style={s.totalValue}>{fmtPrice(snapshotTotal)}</Text>
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.cardTitle}>📍 Data Pengiriman</Text>
            <Text style={s.infoLine}><Text style={s.infoBold}>Nama:</Text> {name}</Text>
            <Text style={s.infoLine}><Text style={s.infoBold}>No. HP:</Text> {phone}</Text>
            <Text style={s.infoLine}><Text style={s.infoBold}>Alamat:</Text> {address}</Text>
            {notes ? (
              <Text style={s.infoLine}><Text style={s.infoBold}>Catatan:</Text> {notes}</Text>
            ) : null}
          </View>

          <View style={s.card}>
            <Text style={s.cardTitle}>💳 Pembayaran</Text>
            <Text style={s.infoLine}>{PAYMENTS.find(p => p.key === payment)?.icon} {PAYMENTS.find(p => p.key === payment)?.label}</Text>
          </View>

          <View style={s.flowHint}>
            <Text style={s.flowHintTitle}>📦 Status Pesanan</Text>
            <View style={s.flowStepRow}>
              {['Pesanan Dibuat', 'Diproses', 'Dikirim', 'Selesai'].map((step, i) => (
                <View key={step} style={s.flowStep}>
                  <View style={[s.flowDot, i === 0 && s.flowDotActive]}>
                    <Text style={[s.flowDotText, i === 0 && s.flowDotTextActive]}>
                      {i === 0 ? '✓' : String(i + 1)}
                    </Text>
                  </View>
                  <Text style={[s.flowStepLabel, i === 0 && s.flowStepLabelActive]}>{step}</Text>
                  {i < 3 && <View style={s.flowLineHoriz} />}
                </View>
              ))}
            </View>
          </View>

          <View style={s.btnRow}>
            <TouchableOpacity style={s.primaryBtn} onPress={() => {
              router.navigate('/(tabs)/(jadwal)' as any);
            }} activeOpacity={0.85}>
              <Text style={s.primaryBtnText}>Lihat Pesanan Saya</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.secondaryBtn} onPress={() => {
              router.navigate('/(tabs)/(daftar)' as any);
            }} activeOpacity={0.85}>
              <Text style={s.secondaryBtnText}>Belanja Lagi</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={s.wrapper}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.appbar}>
          <TouchableOpacity onPress={() => router.back()}
            style={Platform.OS === 'web' ? { ...s.appbarBtn, cursor: 'pointer' as any } : s.appbarBtn}
          >
            <Text style={s.appbarBtnText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={s.appbarTitle}>Checkout</Text>
          <View style={{ width: 80 }} />
        </View>

        {items.length === 0 ? (
          <View style={s.emptyBox}>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>🛒</Text>
            <Text style={s.emptyTitle}>Keranjang Kosong</Text>
            <Text style={s.emptyDesc}>Tambahkan buku dari katalog terlebih dahulu</Text>
            <TouchableOpacity style={s.primaryBtn} onPress={() => router.back()} activeOpacity={0.85}>
              <Text style={s.primaryBtnText}>Kembali ke Katalog</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={s.card}>
              <Text style={s.cardTitle}>🛒 Keranjang Belanja</Text>
              {items.map(item => (
                <View key={item.id} style={s.itemRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.itemName}>{item.title}</Text>
                    <Text style={s.itemQty}>{item.qty} x {item.price}</Text>
                  </View>
                  <Text style={s.itemSubtotal}>{fmtPrice(item.priceNum * item.qty)}</Text>
                </View>
              ))}
              <View style={s.divider} />
              <View style={s.totalRow}>
                <Text style={s.totalLabel}>Total</Text>
                <Text style={s.totalValue}>{fmtPrice(total)}</Text>
              </View>
            </View>

            <View style={s.card}>
              <Text style={s.cardTitle}>📋 Data Pemesan</Text>
              <TextInput
                style={s.input} value={name}
                onChangeText={setName}
                placeholder="Nama Lengkap"
                placeholderTextColor={c.textMuted}
              />
              <TextInput
                style={s.input} value={phone}
                onChangeText={setPhone}
                placeholder="No. HP"
                keyboardType="phone-pad"
                placeholderTextColor={c.textMuted}
              />
              <TextInput
                style={[s.input, s.inputMultiline]} value={address}
                onChangeText={setAddress}
                placeholder="Alamat Lengkap"
                multiline numberOfLines={3}
                placeholderTextColor={c.textMuted}
              />
              <TextInput
                style={[s.input, s.inputMultiline]} value={notes}
                onChangeText={setNotes}
                placeholder="Catatan (opsional)"
                multiline numberOfLines={2}
                placeholderTextColor={c.textMuted}
              />
            </View>

            <View style={s.card}>
              <Text style={s.cardTitle}>💳 Metode Pembayaran</Text>
              {PAYMENTS.map(p => (
                <TouchableOpacity key={p.key} style={[s.paymentOption, payment === p.key && s.paymentActive]}
                  onPress={() => setPayment(p.key)} activeOpacity={0.8}>
                  <Text style={s.paymentIcon}>{p.icon}</Text>
                  <Text style={[s.paymentLabel, payment === p.key && s.paymentLabelActive]}>{p.label}</Text>
                  {payment === p.key && <Text style={s.paymentCheck}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>

            <View style={s.orderBtnWrap}>
              <TouchableOpacity
                style={[s.orderBtn, (!name.trim() || !phone.trim() || !address.trim()) && s.orderBtnDisabled]}
                onPress={handleOrder}
                activeOpacity={0.85}
                disabled={!name.trim() || !phone.trim() || !address.trim()}
              >
                <Text style={s.orderBtnText}>Pesan Sekarang</Text>
                <Text style={s.orderBtnSub}>{fmtPrice(total)}</Text>
              </TouchableOpacity>
            </View>

            <View style={{ height: 40 }} />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const s = useStyles((c) => ({
  wrapper: { flex: 1, backgroundColor: c.black },
  scroll: { paddingBottom: 20 },

  appbar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56, paddingBottom: 12, paddingHorizontal: 16,
  },
  appbarBtn: {
    paddingVertical: 6, paddingRight: 12,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  appbarBtnText: { color: c.accent, fontSize: 15, fontWeight: '700' },
  appbarTitle: { fontSize: 17, fontWeight: '900', color: c.textPrimary },

  emptyBox: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: c.textPrimary, marginBottom: 8 },
  emptyDesc: { fontSize: 13, color: c.textSecondary, marginBottom: 20, textAlign: 'center' },

  card: {
    backgroundColor: c.surface, borderRadius: 16,
    marginHorizontal: 16, marginBottom: 14,
    padding: 16, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  cardTitle: { fontSize: 15, fontWeight: '800', color: c.textPrimary, marginBottom: 14 },

  itemRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 8, borderBottomWidth: 1,
    borderBottomColor: c.surfaceBorder,
  },
  itemName: { fontSize: 14, fontWeight: '700', color: c.textPrimary, marginBottom: 2 },
  itemQty: { fontSize: 12, color: c.textMuted },
  itemSubtotal: { fontSize: 14, fontWeight: '800', color: c.accent, marginLeft: 12 },

  divider: { height: 1, backgroundColor: c.surfaceBorder, marginVertical: 10 },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  totalLabel: { fontSize: 15, fontWeight: '700', color: c.textSecondary },
  totalValue: { fontSize: 18, fontWeight: '900', color: c.accent },

  input: {
    backgroundColor: c.black, borderRadius: 12,
    padding: 14, fontSize: 14, color: c.textPrimary,
    borderWidth: 1, borderColor: c.surfaceBorder,
    marginBottom: 10,
  },
  inputMultiline: { textAlignVertical: 'top', minHeight: 60 },

  paymentOption: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, paddingHorizontal: 14,
    borderRadius: 12, marginBottom: 8,
    backgroundColor: c.black, borderWidth: 1, borderColor: c.surfaceBorder,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' as any } : {}),
  },
  paymentActive: {
    borderColor: c.accent, backgroundColor: c.accent + '10',
  },
  paymentIcon: { fontSize: 20, marginRight: 10 },
  paymentLabel: { fontSize: 14, fontWeight: '600', color: c.textPrimary, flex: 1 },
  paymentLabelActive: { fontWeight: '800' },
  paymentCheck: { color: c.accent, fontWeight: '900', fontSize: 16 },

  orderBtnWrap: { marginHorizontal: 16, marginBottom: 16 },
  orderBtn: {
    backgroundColor: c.accent, borderRadius: 16,
    paddingVertical: 16, alignItems: 'center',
    borderWidth: 1, borderColor: c.accent,
  },
  orderBtnDisabled: { opacity: 0.4 },
  orderBtnText: { color: c.white, fontSize: 17, fontWeight: '900' },
  orderBtnSub: { color: c.white, fontSize: 18, fontWeight: '900', marginTop: 4, opacity: 0.85 },

  successBox: {
    alignItems: 'center', paddingVertical: 36,
    backgroundColor: c.surface,
    marginHorizontal: 16, marginTop: 16, marginBottom: 14,
    borderRadius: 20, borderWidth: 1, borderColor: '#10b981',
  },
  successIcon: { fontSize: 56, marginBottom: 10 },
  successTitle: { fontSize: 20, fontWeight: '900', color: '#10b981', marginBottom: 6 },
  successId: { fontSize: 22, fontWeight: '900', color: c.textPrimary, marginBottom: 4 },
  successDate: { fontSize: 13, color: c.textMuted },

  infoLine: { fontSize: 13, color: c.textPrimary, marginBottom: 6, lineHeight: 19 },
  infoBold: { fontWeight: '800' },

  flowHint: {
    marginHorizontal: 16, marginBottom: 14,
    backgroundColor: c.surface, borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: c.surfaceBorder,
  },
  flowHintTitle: { fontSize: 14, fontWeight: '800', color: c.textPrimary, marginBottom: 14, textAlign: 'center' },
  flowStepRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  flowStep: { alignItems: 'center', flex: 1 },
  flowDot: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: c.surfaceBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  flowDotActive: { backgroundColor: '#10b981' },
  flowDotText: { fontSize: 13, fontWeight: '800', color: c.textMuted },
  flowDotTextActive: { color: '#fff' },
  flowStepLabel: { fontSize: 9, color: c.textMuted, marginTop: 4, textAlign: 'center' },
  flowStepLabelActive: { color: '#10b981', fontWeight: '700' },
  flowLineHoriz: { height: 0 },

  btnRow: { marginHorizontal: 16, gap: 10 },
  primaryBtn: {
    backgroundColor: c.accent, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center',
  },
  primaryBtnText: { color: c.white, fontWeight: '800', fontSize: 15 },
  secondaryBtn: {
    backgroundColor: c.surface, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center',
    borderWidth: 1, borderColor: c.surfaceBorder,
  },
  secondaryBtnText: { color: c.textPrimary, fontWeight: '700', fontSize: 14 },
}));

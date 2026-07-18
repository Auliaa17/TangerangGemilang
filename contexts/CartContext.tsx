import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_KEY = 'aul_cart';
const ORDERS_KEY = 'aul_orders';

export type CartItem = {
  id: string;
  title: string;
  author: string;
  price: string;
  priceNum: number;
  qty: number;
};

export type PlacedOrder = {
  id: string;
  date: string;
  items: string;
  total: string;
  totalNum: number;
  status: 'dibuat' | 'diproses' | 'dikirim' | 'selesai' | 'dibatalkan';
  emoji: string;
  customerName: string;
  address: string;
  phone: string;
  payment: string;
};

type CartContextType = {
  items: CartItem[];
  total: number;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  count: number;
  orders: PlacedOrder[];
  placeOrder: (name: string, address: string, phone: string, payment: string) => PlacedOrder;
  updateOrderStatus: (id: string, status: PlacedOrder['status']) => void;
  nextStatus: (id: string) => void;
  deleteOrder: (id: string) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<PlacedOrder[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const results = await AsyncStorage.getMany([CART_KEY, ORDERS_KEY]);
        if (results[CART_KEY]) setItems(JSON.parse(results[CART_KEY]!));
        if (results[ORDERS_KEY]) setOrders(JSON.parse(results[ORDERS_KEY]!));
      } catch {}
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(CART_KEY, JSON.stringify(items)).catch(() => {});
  }, [items, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders)).catch(() => {});
  }, [orders, loaded]);

  const addItem = useCallback((book: Omit<CartItem, 'qty'>) => {
    setItems(prev => {
      const exist = prev.find(i => i.id === book.id);
      if (exist) {
        return prev.map(i =>
          i.id === book.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...book, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems(prev => prev.filter(i => i.id !== id));
      return;
    }
    setItems(prev => prev.map(i =>
      i.id === id ? { ...i, qty } : i
    ));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const placeOrder = useCallback((name: string, address: string, phone: string, payment: string) => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
    let orderTotal = 0;
    setItems(prev => {
      orderTotal = prev.reduce((sum, i) => sum + i.priceNum * i.qty, 0);
      const order: PlacedOrder = {
        id: 'INV-' + String(Date.now()).slice(-6) + '-' + Math.random().toString(36).slice(-4),
        date: dateStr,
        items: prev.map(i => i.title).join(', '),
        total: 'Rp ' + orderTotal.toLocaleString('id-ID'),
        totalNum: orderTotal,
        status: 'dibuat',
        emoji: '📦',
        customerName: name,
        address,
        phone,
        payment,
      };
      setOrders(prevOrders => [order, ...prevOrders]);
      return [];
    });
    return { id: '', date: dateStr, items: '', total: '', totalNum: 0, status: 'dibuat', emoji: '📦', customerName: name, address, phone, payment } as PlacedOrder;
  }, []);

  const updateOrderStatus = useCallback((id: string, status: PlacedOrder['status']) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, status, emoji: status === 'dibatalkan' ? '❌' : '📦' } : o
    ));
  }, []);

  const nextStatus = useCallback((id: string) => {
    const flow: PlacedOrder['status'][] = ['dibuat', 'diproses', 'dikirim', 'selesai'];
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      const idx = flow.indexOf(o.status);
      if (idx >= 0 && idx < flow.length - 1) {
        return { ...o, status: flow[idx + 1] };
      }
      return o;
    }));
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  }, []);

  const total = useMemo(() => items.reduce((sum, i) => sum + i.priceNum * i.qty, 0), [items]);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const value = useMemo(() => ({
    items, total, addItem, removeItem, updateQty, clearCart, count,
    orders, placeOrder, updateOrderStatus, nextStatus, deleteOrder,
  }), [items, orders, total, count, addItem, removeItem, updateQty, clearCart, placeOrder, updateOrderStatus, nextStatus, deleteOrder]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

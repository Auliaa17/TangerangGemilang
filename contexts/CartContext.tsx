import { createContext, useContext, useState, type ReactNode } from 'react';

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

  const addItem = (book: Omit<CartItem, 'qty'>) => {
    setItems(prev => {
      const exist = prev.find(i => i.id === book.id);
      if (exist) {
        return prev.map(i =>
          i.id === book.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...book, qty: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) { removeItem(id); return; }
    setItems(prev => prev.map(i =>
      i.id === id ? { ...i, qty } : i
    ));
  };

  const clearCart = () => setItems([]);

  const placeOrder = (name: string, address: string, phone: string, payment: string) => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
    const order: PlacedOrder = {
      id: 'INV-' + String(Date.now()).slice(-6),
      date: dateStr,
      items: items.map(i => i.title).join(', '),
      total: 'Rp ' + total.toLocaleString('id-ID'),
      totalNum: total,
      status: 'dibuat',
      emoji: '📦',
      customerName: name,
      address,
      phone,
      payment,
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  };

  const updateOrderStatus = (id: string, status: PlacedOrder['status']) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, status, emoji: status === 'dibatalkan' ? '❌' : '📦' } : o
    ));
  };

  const nextStatus = (id: string) => {
    const flow: PlacedOrder['status'][] = ['dibuat', 'diproses', 'dikirim', 'selesai'];
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      const idx = flow.indexOf(o.status);
      if (idx >= 0 && idx < flow.length - 1) {
        return { ...o, status: flow[idx + 1] };
      }
      return o;
    }));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  const total = items.reduce((sum, i) => sum + i.priceNum * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, total, addItem, removeItem, updateQty, clearCart, count, orders, placeOrder, updateOrderStatus, nextStatus, deleteOrder }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

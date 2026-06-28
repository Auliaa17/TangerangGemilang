import apiFetch from './api';

export type Order = {
  id: string;
  status: string;
  shippingFee: number;
  shippingFeeFormatted: string;
  total: number;
  totalFormatted: string;
  address?: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    quantity: number;
    price: number;
    priceFormatted: string;
    subtotal: number;
    subtotalFormatted: string;
    product: { id: string; name: string; imageUrl?: string | null };
  }>;
};

export async function getOrders(): Promise<Order[]> {
  return apiFetch('/orders');
}

export async function getOrderById(id: string): Promise<Order> {
  return apiFetch(`/orders/${id}`);
}

export async function createOrder(address?: string): Promise<Order> {
  return apiFetch('/orders', {
    method: 'POST',
    body: JSON.stringify({ address }),
  });
}

import apiFetch from './api';

export type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    priceFormatted: string;
    imageUrl?: string | null;
  };
  subtotal: number;
  subtotalFormatted: string;
};

export type CartResponse = {
  items: CartItem[];
  subtotal: number;
  subtotalFormatted: string;
  shippingFee: number;
  shippingFeeFormatted: string;
  total: number;
  totalFormatted: string;
};

export async function getCart(): Promise<CartResponse> {
  return apiFetch('/cart');
}

export async function addToCart(productId: string, quantity = 1) {
  return apiFetch('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });
}

export async function updateCartItem(itemId: string, quantity: number) {
  return apiFetch(`/cart/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
}

export async function removeFromCart(itemId: string) {
  return apiFetch(`/cart/${itemId}`, { method: 'DELETE' });
}

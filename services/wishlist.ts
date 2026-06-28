import type { Product } from '../app/products';
import apiFetch from './api';

export type WishlistItem = {
  id: string;
  product: Pick<Product, 'id' | 'name' | 'price' | 'priceFormatted' | 'imageUrl' | 'category'>;
};

export async function getWishlist(): Promise<WishlistItem[]> {
  return apiFetch('/wishlist');
}

export async function addToWishlist(productId: string) {
  return apiFetch('/wishlist', {
    method: 'POST',
    body: JSON.stringify({ productId }),
  });
}

export async function removeFromWishlist(productId: string) {
  return apiFetch(`/wishlist/${productId}`, { method: 'DELETE' });
}

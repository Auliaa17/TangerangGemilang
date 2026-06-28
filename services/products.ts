import apiFetch from '../services/api';

export type Product = {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  priceFormatted: string;
  imageUrl?: string | null;
  categoryId: string;
  category: { id: string; name: string; slug: string };
};

export async function getProducts(category?: string): Promise<Product[]> {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  return apiFetch(`/products${query}`);
}

export async function getProductById(id: string): Promise<Product> {
  return apiFetch(`/products/${id}`);
}

export async function createProduct(payload: {
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  categorySlug: string;
}): Promise<Product> {
  return apiFetch('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

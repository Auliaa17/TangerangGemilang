import apiFetch from './api';

export type Program = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  priceFormatted: string;
  duration: string;
  schedule: string;
  quota: number;
  registered: number;
  available: number;
  coach: string;
  isFull: boolean;
  is_active: number;
};

export async function getPrograms(category?: string): Promise<Program[]> {
  const q = category ? `?category=${encodeURIComponent(category)}` : '';
  return apiFetch(`/programs${q}`);
}

export async function getProgramById(id: number): Promise<Program> {
  return apiFetch(`/programs/${id}`);
}

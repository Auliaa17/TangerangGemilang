/**
 * Registrations service — tidak butuh login/token
 * POST /registrations — publik
 * GET  /registrations/mine?phone=xxx — cari by nomor HP
 */
const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export type Registration = {
  id: string;
  user_id: string;
  full_name: string;
  birth_date: string;
  gender: string;
  address: string;
  phone: string;
  parent_name: string;
  parent_phone: string;
  category: string;
  position: string;
  experience: string;
  school?: string | null;
  notes?: string | null;
  status: 'pending' | 'diterima' | 'ditolak';
  created_at: string;
  updated_at: string;
};

export type SubmitPayload = Omit<Registration,
  'id' | 'user_id' | 'status' | 'created_at' | 'updated_at'>;

async function post(path: string, body: object) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Request gagal');
  return data;
}

async function get(path: string) {
  const res = await fetch(`${API_BASE}${path}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Request gagal');
  return data;
}

export async function submitRegistration(
  payload: SubmitPayload,
): Promise<{ registration: Registration }> {
  return post('/registrations', payload);
}

export async function getMyRegistrationsByPhone(
  phone: string,
): Promise<{ registrations: Registration[] }> {
  return get(`/registrations/mine?phone=${encodeURIComponent(phone)}`);
}

// Tetap export ini agar file lain tidak error
export async function getMyRegistrations(): Promise<{ registrations: Registration[] }> {
  return { registrations: [] };
}

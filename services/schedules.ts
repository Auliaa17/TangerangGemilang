const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export type Schedule = {
  id: string;
  title: string;
  category: string;
  day: string;
  time_start: string;
  time_end: string;
  location: string;
  coach: string;
};

export async function getSchedules(category?: string): Promise<{ schedules: Schedule[] }> {
  const url = category
    ? `${API_BASE}/schedules?category=${encodeURIComponent(category)}`
    : `${API_BASE}/schedules`;
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal memuat jadwal');
  return data;
}

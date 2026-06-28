const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export type Announcement = {
  id: string;
  title: string;
  content: string;
  priority: 'normal' | 'penting';
  created_at: string;
};

export async function getAnnouncements(): Promise<{ announcements: Announcement[] }> {
  const res = await fetch(`${API_BASE}/announcements`);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal memuat pengumuman');
  return data;
}

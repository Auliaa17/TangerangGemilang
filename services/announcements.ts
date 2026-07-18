import apiFetch from './api';

export type Announcement = {
  id: string;
  title: string;
  content: string;
  priority: 'normal' | 'penting';
  created_at: string;
};

export async function getAnnouncements(): Promise<{ announcements: Announcement[] }> {
  return apiFetch('/announcements');
}

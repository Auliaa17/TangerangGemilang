const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export type QnAItem = {
  id: string;
  name: string;
  question: string;
  answer: string | null;
  created_at: string;
  answered_at: string | null;
};

export async function getQnA(): Promise<{ qna: QnAItem[] }> {
  const res = await fetch(`${API_BASE}/qna`);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal memuat QnA');
  return data;
}

export async function submitQuestion(name: string, question: string): Promise<{ qna: QnAItem }> {
  const res = await fetch(`${API_BASE}/qna`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, question }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal mengirim pertanyaan');
  return data;
}

export async function deleteQuestion(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/qna/${id}`, { method: 'DELETE' });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message ?? 'Gagal menghapus');
}

import apiFetch from './api';

export type QnAItem = {
  id: string;
  name: string;
  question: string;
  answer: string | null;
  created_at: string;
  answered_at: string | null;
};

export async function getQnA(): Promise<{ qna: QnAItem[] }> {
  return apiFetch('/qna');
}

export async function submitQuestion(name: string, question: string): Promise<{ qna: QnAItem }> {
  return apiFetch('/qna', {
    method: 'POST',
    body: JSON.stringify({ name, question }),
  });
}

export async function answerQuestion(id: string, answer: string): Promise<{ qna: QnAItem }> {
  return apiFetch(`/qna/${id}/answer`, {
    method: 'PATCH',
    body: JSON.stringify({ answer }),
  });
}

export async function deleteQuestion(id: string): Promise<void> {
  return apiFetch(`/qna/${id}`, { method: 'DELETE' });
}

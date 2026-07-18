import apiFetch from './api';

export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
  created_at: string;
};

export type DashboardStats = {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
  monthly: { month: string; income: number; expense: number }[];
  recentTransactions: Transaction[];
};

export async function getDashboardStats(): Promise<{ stats: DashboardStats }> {
  return apiFetch('/finance/dashboard');
}

export async function getTransactions(type?: string): Promise<{ transactions: Transaction[] }> {
  const qs = type ? `?type=${type}` : '';
  return apiFetch(`/finance/transactions${qs}`);
}

export async function createTransaction(payload: {
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category?: string;
  date?: string;
}): Promise<{ transaction: Transaction }> {
  return apiFetch('/finance/transactions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteTransaction(id: string): Promise<void> {
  return apiFetch(`/finance/transactions/${id}`, { method: 'DELETE' });
}

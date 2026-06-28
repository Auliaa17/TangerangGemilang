import apiFetch, { clearToken, setToken } from './api';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: 'user' | 'admin';
  created_at: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export async function login(email: string, password: string): Promise<AuthResponse> {
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  await setToken(data.token);
  return data;
}

export async function register(payload: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<AuthResponse> {
  const data = await apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  await setToken(data.token);
  return data;
}

export async function logout(): Promise<void> {
  await clearToken();
}

export async function getMe(): Promise<{ user: AuthUser }> {
  return apiFetch('/auth/me');
}

export async function changePassword(currentPassword: string, newPassword: string) {
  return apiFetch('/auth/password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

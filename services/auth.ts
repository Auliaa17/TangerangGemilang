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
  const normalizedEmail = email.trim().toLowerCase();
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: normalizedEmail, password }),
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
    body: JSON.stringify({
      ...payload,
      email: payload.email.trim().toLowerCase(),
      name: payload.name.trim(),
    }),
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

export async function updateProfile(payload: { name: string; phone?: string | null }) {
  return apiFetch('/users/me', {
    method: 'PUT',
    body: JSON.stringify({ name: payload.name, phone: payload.phone || null }),
  });
}

export async function changePassword(currentPassword: string, newPassword: string) {
  return apiFetch('/auth/password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

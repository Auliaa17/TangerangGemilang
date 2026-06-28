import apiFetch from './api';
import type { AuthUser } from './auth';

export async function getProfile(): Promise<{ user: AuthUser }> {
  return apiFetch('/users/me');
}

export async function updateProfile(payload: Partial<AuthUser>) {
  return apiFetch('/users/me', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

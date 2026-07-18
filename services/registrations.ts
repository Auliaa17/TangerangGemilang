import apiFetch from './api';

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
  school: string | null;
  notes: string | null;
  status: 'pending' | 'diterima' | 'ditolak';
  created_at: string;
  updated_at: string;
};

export async function createRegistration(payload: {
  full_name: string;
  birth_date: string;
  gender: string;
  address: string;
  phone: string;
  parent_name: string;
  parent_phone: string;
  category: string;
  position: string;
  experience?: string;
  school?: string;
  notes?: string;
}): Promise<{ registration: Registration }> {
  return apiFetch('/registrations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getMyRegistrations(): Promise<{ registrations: Registration[] }> {
  return apiFetch('/registrations/mine');
}

export async function getAllRegistrations(filter?: {
  status?: string;
  category?: string;
}): Promise<{ registrations: Registration[] }> {
  const params = new URLSearchParams();
  if (filter?.status) params.set('status', filter.status);
  if (filter?.category) params.set('category', filter.category);
  const qs = params.toString() ? `?${params.toString()}` : '';
  return apiFetch(`/registrations${qs}`);
}

export async function getRegistrationById(id: string): Promise<{ registration: Registration }> {
  return apiFetch(`/registrations/${id}`);
}

export async function updateRegistrationStatus(
  id: string,
  status: 'pending' | 'diterima' | 'ditolak'
): Promise<{ registration: Registration }> {
  return apiFetch(`/registrations/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteRegistration(id: string): Promise<void> {
  return apiFetch(`/registrations/${id}`, { method: 'DELETE' });
}

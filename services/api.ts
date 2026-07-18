import Constants from 'expo-constants';
import { Platform } from 'react-native';

const DEFAULT_HOST = Platform.OS === 'android' ? '10.0.2.2' : '127.0.0.1';

const getHostedApiUrl = () => {
  const envUrl =
    process.env.EXPO_PUBLIC_API_URL?.trim() ||
    (Constants.expoConfig?.extra as any)?.EXPO_PUBLIC_API_URL?.trim();

  // Web platform
  if (Platform.OS === 'web') {
    if (envUrl) return envUrl;
    const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    return `http://${hostname}:3000`;
  }

  // Prioritas 1: env URL (set via EAS secret atau .env saat build) — selalu dipakai di production
  if (envUrl) {
    return envUrl;
  }

  // Prioritas 2: Expo dev server host — hanya tersedia di development/Expo Go
  const manifest: any = Constants.manifest || Constants.expoConfig || {};
  const hostFromExpo =
    String(manifest.debuggerHost || manifest.hostUri || manifest.packagerOpts?.hostUri || '')
      .split(':')[0]
      .trim();

  if (hostFromExpo && hostFromExpo !== 'localhost' && hostFromExpo !== '127.0.0.1') {
    return `http://${hostFromExpo}:3000`;
  }

  // Fallback terakhir (hanya untuk emulator development)
  return `http://${DEFAULT_HOST}:3000`;
};

export const API_BASE_URL = getHostedApiUrl();

const TOKEN_KEY = 'aul_token';

// ── Cross-platform storage (web pakai localStorage, native pakai SecureStore) ──
async function getToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return typeof window !== 'undefined'
      ? window.localStorage.getItem(TOKEN_KEY)
      : null;
  }
  try {
    const SecureStore = await import('expo-secure-store');
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    return null;
  }
}

async function saveToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.localStorage.setItem(TOKEN_KEY, token);
    return;
  }
  try {
    const SecureStore = await import('expo-secure-store');
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch {}
}

async function removeToken(): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.localStorage.removeItem(TOKEN_KEY);
    return;
  }
  try {
    const SecureStore = await import('expo-secure-store');
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {}
}

export { removeToken as clearToken, getToken, saveToken as setToken };

// ── apiFetch ──────────────────────────────────────────────────────────────────
const getAlternateHostUrl = (url: string) => {
  if (url.includes('127.0.0.1:3000')) {
    return url.replace('127.0.0.1:3000', 'localhost:3000');
  }
  if (url.includes('localhost:3000')) {
    return url.replace('localhost:3000', '127.0.0.1:3000');
  }
  return null;
};

const doFetch = async (
  url: string,
  options: RequestInit,
  controllerSignal: AbortSignal,
  token: string | null,
) => {
  const { signal: userSignal, ...restOptions } = options as RequestInit & { signal?: AbortSignal };
  return await fetch(url, {
    signal: userSignal || controllerSignal,
    mode: 'cors',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(restOptions.headers || {}),
    },
    ...restOptions,
  });
};

export default async function apiFetch(path: string, options: RequestInit = {}) {
  const token = await getToken();
  const url = `${API_BASE_URL}${path}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  let res: Response;
  try {
    res = await doFetch(url, options, controller.signal, token);
  } catch (err: any) {
    const text = String(err?.message || '').toLowerCase();
    const isNetworkError =
      err?.name === 'AbortError' ||
      text.includes('failed to fetch') ||
      text.includes('network request failed') ||
      text.includes('networkerror') ||
      text.includes('request was blocked') ||
      text.includes('offline');

    if (isNetworkError) {
      const alternateUrl = getAlternateHostUrl(url);
      if (alternateUrl) {
        try {
          res = await doFetch(alternateUrl, options, controller.signal, token);
        } catch (secondErr: any) {
          const message = (() => {
            const secondText = String(secondErr?.message || '').toLowerCase();
            if (secondErr?.name === 'AbortError' || secondText.includes('timeout')) {
              return 'Permintaan ke server terlalu lama. Periksa koneksi internet atau coba lagi.';
            }
            return `Tidak dapat terhubung ke server (${url} atau ${alternateUrl}). Periksa koneksi internet atau coba lagi.`;
          })();
          const error: any = new Error(message);
          error.original = secondErr;
          throw error;
        }
      } else {
        const message = err?.name === 'AbortError' || text.includes('timeout')
          ? 'Permintaan ke server terlalu lama. Periksa koneksi internet atau coba lagi.'
          : `Tidak dapat terhubung ke server (${url}). Periksa koneksi internet atau coba lagi.`;
        const error: any = new Error(message);
        error.original = err;
        throw error;
      }
    } else {
      const error: any = new Error(err?.message || `Terjadi kesalahan jaringan (${url}). Silakan coba lagi.`);
      error.original = err;
      throw error;
    }
  } finally {
    clearTimeout(timeout);
  }

  const text = await res.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const message =
      data?.message ||
      (typeof data === 'string' && data.length > 0 ? data : res.statusText) ||
      'Request gagal';
    const err: any = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

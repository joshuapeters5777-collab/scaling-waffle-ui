import { ENV } from '../../config/env';
import { fetchProductsFromSupabase } from '../../lib/supabase';
import type { Product } from '../Products/types';

const API_BASE_URL = ENV.VITE_API_BASE_URL.replace(/\/$/, '');
const STORAGE_KEY = 'atelier-admin-email';
const TOKEN_STORAGE_KEY = 'atelier-admin-token';

type AdminProductPayload = Partial<Omit<Product, 'category'>> & {
  category?: string;
  image?: string;
  image_url?: string;
  inStock?: boolean;
  quantity?: number;
};

export function getStoredAdminEmail() {
  if (typeof window === 'undefined') return ENV.VITE_ADMIN_EMAIL;
  return window.sessionStorage.getItem(STORAGE_KEY) || ENV.VITE_ADMIN_EMAIL;
}

export function getStoredAdminToken() {
  if (typeof window === 'undefined') return '';
  return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function hasStoredAdminSession() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || window.sessionStorage.getItem(STORAGE_KEY));
}

export function setStoredAdminAuth(email: string, token?: string) {
  if (typeof window === 'undefined') return;
  if (email.trim()) {
    window.sessionStorage.setItem(STORAGE_KEY, email.trim());
  } else {
    window.sessionStorage.removeItem(STORAGE_KEY);
  }

  if (token) {
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    return;
  }

  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getStoredAdminToken();
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'x-admin-email': getStoredAdminEmail(),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
    ...init,
  });

  const rawText = await response.text();
  let payload: unknown = {};

  try {
    payload = rawText ? JSON.parse(rawText) : {};
  } catch {
    payload = { message: rawText };
  }

  if (!response.ok) {
    throw new Error((payload as { message?: string; error?: string })?.message || (payload as { message?: string; error?: string })?.error || 'Request failed');
  }

  return payload as T;
}

export async function fetchAdminProducts(): Promise<Product[]> {
  try {
    const data = await requestJson<Product[]>('/products');
    if (Array.isArray(data)) {
      return data;
    }
  } catch (error) {
    console.warn('Falling back to Supabase for admin product loading.', error);
  }

  return fetchProductsFromSupabase();
}

export async function loginAdmin(email: string, password: string): Promise<{ token: string; email: string }> {
  const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const rawText = await response.text();
  let payload: unknown = {};

  try {
    payload = rawText ? JSON.parse(rawText) : {};
  } catch {
    payload = { message: rawText };
  }

  if (!response.ok) {
    throw new Error((payload as { message?: string })?.message || 'Unable to sign in.');
  }

  return payload as { token: string; email: string };
}

export async function createAdminProduct(payload: AdminProductPayload): Promise<Product> {
  const productPayload = {
    name: payload.name ?? '',
    description: payload.description ?? '',
    price: Number(payload.price ?? 0),
    quantity: Number(payload.quantity ?? 0),
    category: payload.category ?? 'wallets',
    image: payload.image ?? payload.image_url ?? '',
    image_url: payload.image_url ?? payload.image ?? '',
    inStock: Boolean(payload.inStock ?? true),
  };

  const response = await requestJson<{ product?: Product }>('/products', {
    method: 'POST',
    body: JSON.stringify(productPayload),
  });

  return response.product ?? (response as Product);
}

export async function patchAdminProduct(id: string, updates: AdminProductPayload): Promise<Product> {
  const response = await requestJson<Product>(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });

  return response;
}

export async function deleteAdminProduct(id: string): Promise<void> {
  await requestJson(`/products/${id}`, {
    method: 'DELETE',
  });
}

export async function probeAdminApi(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/`, {
      method: 'GET',
      headers: { 'x-admin-email': getStoredAdminEmail() },
    });

    return response.ok;
  } catch {
    return false;
  }
}

import { ENV } from '../../config/env';
import { fetchProductsFromSupabase } from '../../lib/supabase';
import type { Product } from '../Products/types';

const API_BASE_URL = ENV.VITE_API_BASE_URL.replace(/\/$/, '');

type AdminProductPayload = Partial<Omit<Product, 'category'>> & {
  category?: string;
  image?: string;
  image_url?: string;
  inStock?: boolean;
  quantity?: number;
};

async function requestJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'x-admin-email': ENV.VITE_ADMIN_EMAIL,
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
      headers: { 'x-admin-email': ENV.VITE_ADMIN_EMAIL },
    });

    return response.ok;
  } catch {
    return false;
  }
}

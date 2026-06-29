import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Product } from '../features/Products/types';

type SupabaseEnv = Record<string, string | undefined>;

const env = import.meta.env as SupabaseEnv;
const supabaseUrl = env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';
export const SUPABASE_PRODUCTS_TABLE = env.VITE_SUPABASE_PRODUCTS_TABLE?.trim() || 'products';

export const SUPABASE_IS_CONFIGURED = supabaseUrl.length > 0 && supabaseAnonKey.length > 0;

if (!SUPABASE_IS_CONFIGURED) {
  const missingKeys = [
    !supabaseUrl ? 'VITE_SUPABASE_URL' : null,
    !supabaseAnonKey ? 'VITE_SUPABASE_ANON_KEY' : null,
  ].filter(Boolean).join(', ');

  console.warn(
    `[SUPABASE CONFIG] Missing keys: ${missingKeys}. Add them to scaling-waffle-ui/.env.local and restart Vite.`
  );
}

const supabaseClient: SupabaseClient | null = SUPABASE_IS_CONFIGURED
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export function getSupabaseClient(): SupabaseClient | null {
  return supabaseClient;
}

export const supabase = getSupabaseClient();

function normalizeProduct(row: Record<string, unknown>, index: number): Product {
  const priceValue = row.price;
  const parsedPrice = typeof priceValue === 'number'
    ? priceValue
    : typeof priceValue === 'string'
      ? Number(priceValue)
      : 0;

  const quantityValue = row.quantity;
  const parsedQuantity = typeof quantityValue === 'number'
    ? quantityValue
    : typeof quantityValue === 'string'
      ? Number(quantityValue)
      : 0;

  return {
    id: String(row.id ?? row.product_id ?? row.uuid ?? `${row.name ?? 'product'}-${index}`),
    name: String(row.name ?? 'Untitled product'),
    category: (String(row.category ?? 'wallets') as Product['category']),
    price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    quantity: Number.isFinite(parsedQuantity) ? parsedQuantity : 0,
    description: String(row.description ?? ''),
    image: String(row.image ?? row.image_url ?? ''),
    sku: String(row.sku ?? ''),
    inStock: Boolean(row.in_stock ?? row.inStock ?? parsedQuantity > 0),
  };
}

export async function fetchProductsFromSupabase(): Promise<Product[]> {
  const client = getSupabaseClient();

  if (!client) {
    return [];
  }

  const { data, error } = await client
    .from(SUPABASE_PRODUCTS_TABLE)
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[SUPABASE PRODUCTS ERROR]', error.message);
    return [];
  }

  return (data ?? []).map((row, index) => normalizeProduct(row as Record<string, unknown>, index));
}

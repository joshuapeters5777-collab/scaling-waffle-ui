import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const SUPABASE_PRODUCTS_TABLE = import.meta.env.VITE_SUPABASE_PRODUCTS_TABLE || 'products';

export const SUPABASE_IS_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const supabase = SUPABASE_IS_CONFIGURED
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export async function fetchProductsFromSupabase() {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from(SUPABASE_PRODUCTS_TABLE)
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Failed to fetch products from Supabase:', error.message);
    return [];
  }

  const ALLOWED_CATEGORIES = ['wallets', 'belts', 'bags'] as const;

  const normalizeCategory = (value: unknown) => {
    const category = String(value ?? 'wallets').toLowerCase();
    return ALLOWED_CATEGORIES.includes(category as typeof ALLOWED_CATEGORIES[number])
      ? category as typeof ALLOWED_CATEGORIES[number]
      : 'wallets';
  };

  return (data ?? []).map((raw: any) => {
    const quantity = Number(raw.quantity ?? raw.qty ?? 1);
    const inStock = raw.inStock ?? raw.in_stock ?? raw.available ?? quantity > 0;

    return {
      id: String(raw.id ?? raw.product_id ?? raw._id ?? ''),
      name: String(raw.name ?? raw.title ?? 'Untitled Product'),
      category: normalizeCategory(raw.category ?? raw.type),
      price: Number(raw.price ?? 0),
      quantity: quantity > 0 ? quantity : 1,
      description: String(raw.description ?? raw.details ?? ''),
      image: String(raw.image ?? raw.image_url ?? ''),
      sku: String(raw.sku ?? raw.code ?? ''),
      inStock: Boolean(inStock),
    };
  });
}

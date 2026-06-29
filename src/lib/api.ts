import { ENV } from '../config/env';
import type { Product } from '../features/Products/types';

export async function fetchProductsFromApi(): Promise<Product[]> {
  try {
    const response = await fetch(`${ENV.VITE_API_BASE_URL}/products`);

    if (!response.ok) {
      console.error('[API PRODUCTS ERROR] Unexpected response:', response.status, response.statusText);
      return [];
    }

    const data = await response.json();

    if (Array.isArray(data)) {
      return data as Product[];
    }

    if (data && Array.isArray((data as { products?: unknown }).products)) {
      return (data as { products: Product[] }).products;
    }

    console.error('[API PRODUCTS ERROR] Unexpected payload shape:', data);
    return [];
  } catch (error) {
    console.error('[API PRODUCTS ERROR] Failed to fetch products from backend API:', error);
    return [];
  }
}

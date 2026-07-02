import type { Product } from '../Products/types';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url: string;
  sku?: string;
  description?: string;
  category?: string;
  product: Product;
  monogram?: string;
  selectedMonogram?: string;
}

export interface OrderSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  isEligibleForFreeShipping: boolean;
  amountUntilFreeShipping: number;
}
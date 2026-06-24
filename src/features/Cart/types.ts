import type { Product } from '../Products/types';

export interface CartItem {
  product: Product;
  quantity: number;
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
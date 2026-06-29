import type { AtelierCategory } from '../../config/constants.ts';

export interface Product {
  id: string;
  name: string;
  category: Exclude<AtelierCategory, 'all'>;
  price: number;
  quantity: number;
  description: string;
  image: string;
  sku: string;
  inStock: boolean;
}
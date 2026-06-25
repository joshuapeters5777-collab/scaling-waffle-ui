import { useState, useMemo } from 'react';
import type { Product } from '../types';
import type { AtelierCategory } from '../../../config/constants.ts';

export function useProductFilter(initialProducts: Product[]) {
  const [selectedCategory, setSelectedCategory] = useState<AtelierCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return initialProducts.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  return {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredProducts
  };
}
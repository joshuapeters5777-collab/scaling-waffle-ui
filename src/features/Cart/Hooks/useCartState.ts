import { useEffect, useMemo, useState } from 'react';
import type { Product } from '../../Products/types';
import type { CartItem } from '../types';

const STORAGE_KEY = 'waffle_scale_cart';

function normalizeItem(raw: any): CartItem {
  const product = raw?.product ?? raw;
  const price = typeof product?.price === 'string' ? parseFloat(product.price) : Number(product?.price ?? 0);
  const quantity = Number(raw?.quantity ?? product?.quantity ?? 1);

  const normalizedProduct: Product = {
    id: String(product?.id ?? ''),
    name: String(product?.name ?? 'Unknown product'),
    category: String(product?.category ?? 'wallets') as Product['category'],
    price: Number(Number.isFinite(price) ? price : 0),
    quantity: Number(product?.quantity ?? 1),
    description: String(product?.description ?? ''),
    image: String(product?.image ?? product?.image_url ?? ''),
    sku: String(product?.sku ?? ''),
    inStock: Boolean(product?.inStock ?? product?.in_stock ?? true),
  };

  return {
    id: normalizedProduct.id,
    name: normalizedProduct.name,
    price: normalizedProduct.price,
    quantity,
    image_url: normalizedProduct.image,
    sku: normalizedProduct.sku,
    description: normalizedProduct.description,
    category: normalizedProduct.category,
    selectedMonogram: raw?.selectedMonogram ?? raw?.selected_monogram ?? undefined,
    monogram: raw?.monogram ?? undefined,
    product: normalizedProduct,
  };
}

export function useCartState() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed.map(normalizeItem));
        }
      }
    } catch (error) {
      console.error('Failed to load saved cart:', error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to persist cart:', error);
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (!event.newValue) {
        setCart([]);
        return;
      }

      try {
        const parsed = JSON.parse(event.newValue);
        if (Array.isArray(parsed)) {
          setCart(parsed.map(normalizeItem));
        }
      } catch (error) {
        console.error('Failed to sync cart from storage event:', error);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addToCart = (product: Product | any, selectedMonogram?: string) => {
    const item = normalizeItem({ ...product, selectedMonogram, quantity: 1 });

    setCart((previous) => {
      const existingIndex = previous.findIndex(
        (cartItem) => cartItem.id === item.id && cartItem.selectedMonogram === item.selectedMonogram
      );

      if (existingIndex > -1) {
        const nextCart = [...previous];
        nextCart[existingIndex] = {
          ...nextCart[existingIndex],
          quantity: nextCart[existingIndex].quantity + 1,
        };
        return nextCart;
      }

      return [...previous, item];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((previous) =>
      previous
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  return {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
  };
}

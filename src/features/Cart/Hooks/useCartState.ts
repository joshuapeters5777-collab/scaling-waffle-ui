import { useEffect, useMemo, useRef, useState } from 'react';
import type { CartItem } from '../types';

function normalizeCartItem(raw: unknown): CartItem | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const rawItem = raw as Record<string, any>;
  const productSource = rawItem.product ?? rawItem;
  const id = String(productSource.id ?? '');

  if (!id) {
    return null;
  }

  const quantity = Number(rawItem.quantity ?? productSource.quantity ?? 1);

  return {
    product: {
      id,
      name: String(productSource.name ?? 'Unknown product'),
      category: String(productSource.category ?? 'wallets') as any,
      price: Number(productSource.price ?? 0),
      quantity: Number(productSource.quantity ?? 1),
      description: String(productSource.description ?? ''),
      image: String(productSource.image ?? productSource.image_url ?? ''),
      sku: String(productSource.sku ?? ''),
      inStock: Boolean(productSource.inStock ?? productSource.in_stock ?? true),
    },
    quantity: Math.max(1, quantity),
    selectedMonogram:
      String(rawItem.selectedMonogram ?? rawItem.selected_monogram ?? productSource.selectedMonogram ?? '') || undefined,
  };
}

export function useCartState() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const initialLoadComplete = useRef(false);

  useEffect(() => {
    const loadCartFromStorage = () => {
      try {
        const savedCart = localStorage.getItem('waffle_scale_cart');
        if (!savedCart) {
          return;
        }

        const parsed = JSON.parse(savedCart) as unknown[];
        if (!Array.isArray(parsed)) {
          return;
        }

        const normalizedCart = parsed
          .map(normalizeCartItem)
          .filter((item): item is CartItem => item !== null);

        setCart(normalizedCart);
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      } finally {
        initialLoadComplete.current = true;
      }
    };

    loadCartFromStorage();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'waffle_scale_cart') {
        loadCartFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (!initialLoadComplete.current) {
      return;
    }
    localStorage.setItem('waffle_scale_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Record<string, any>) => {
    setCart((prevCart) => {
      const productId = String(product.id ?? '');
      if (!productId) {
        return prevCart;
      }

      const existingIndex = prevCart.findIndex((item) => item.product.id === productId);
      const accuratePrice = Number(product.price ?? 0);
      const imageUrl = String(product.image ?? product.image_url ?? '');

      if (existingIndex > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIndex] = {
          ...nextCart[existingIndex],
          quantity: nextCart[existingIndex].quantity + 1,
        };
        return nextCart;
      }

      return [
        ...prevCart,
        {
          product: {
            id: productId,
            name: String(product.name ?? 'Unknown product'),
            category: String(product.category ?? 'wallets') as any,
            price: accuratePrice,
            quantity: Number(product.quantity ?? 1),
            description: String(product.description ?? ''),
            image: imageUrl,
            sku: String(product.sku ?? ''),
            inStock: Boolean(product.inStock ?? product.in_stock ?? true),
          },
          quantity: 1,
          selectedMonogram: undefined,
        },
      ];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== id));
  };

  const totalCartPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const totalCartItemsCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    totalCartPrice,
    totalCartItemsCount,
  };
}

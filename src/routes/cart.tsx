import { useState, useEffect } from 'react';
import { createRoute } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Route as RootRoute } from './__root';
import type { CartItem } from '../features/Cart/types';
import { useCartMath } from '../features/Cart/Hooks/useCartMath';
import CartItemRow from '../features/Cart/Components/CartItemRow';
import OrderSummaryCard from '../features/Cart/Components/OrderSummaryCard';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/cart',
  component: CartRoute,
});

function CartRoute() {
  const [activeCart, setActiveCart] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('waffle_scale_cart');
      if (!savedCart) return;

      const parsed = JSON.parse(savedCart) as unknown[];
      const normalizedCart = parsed
        .map((item) => {
          const raw = item as Record<string, any>;
          const productSource = raw.product ?? raw;

          const product = {
            id: String(productSource.id ?? ''),
            name: String(productSource.name ?? 'Unknown product'),
            category: String(productSource.category ?? 'wallets') as any,
            price: Number(productSource.price ?? 0),
            quantity: Number(productSource.quantity ?? 1),
            description: String(productSource.description ?? ''),
            image: String(productSource.image ?? productSource.image_url ?? ''),
            sku: String(productSource.sku ?? ''),
            inStock: Boolean(productSource.inStock ?? productSource.in_stock ?? true),
          };

          return {
            id: String(product.id ?? ''),
            name: product.name,
            price: product.price,
            quantity: Number(raw.quantity ?? productSource.quantity ?? 1),
            image_url: product.image,
            sku: product.sku,
            description: product.description,
            category: product.category,
            product,
            selectedMonogram:
              String(raw.selectedMonogram ?? raw.selected_monogram ?? productSource.selectedMonogram ?? '') || undefined,
          } as CartItem;
        })
        .filter((item) => item.product.id);

      setActiveCart(normalizedCart);
    } catch (error) {
      console.error('Failed to read cart from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('waffle_scale_cart', JSON.stringify(activeCart));
  }, [activeCart]);

  // Compute calculated metrics reactively whenever any row changes quantity variables
  const computedSummary = useCartMath(activeCart);

  const handleUpdateItemQuantity = (productId: string, newQty: number) => {
    setActiveCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: Math.max(1, newQty) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItemRow = (productId: string) => {
    setActiveCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  if (activeCart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 text-center py-28 flex flex-col items-center">
        <h1 className="text-3xl font-serif-editorial tracking-wide text-[#1E1E1E]">Your Selection Bag is Empty</h1>
        <p className="text-xs text-[#4A4A4A] mt-3 mb-8 font-light max-w-sm leading-relaxed">
          There are currently no leather goods staged for order verification. Our permanent archival registry is open for exploring alternative luxury silhouettes.
        </p>
        <a
          href="/products"
          className="text-xs tracking-widest uppercase font-medium border border-[#1E1E1E] text-[#1E1E1E] bg-transparent hover:bg-[#1E1E1E] hover:text-[#FFFFFF] transition-luxury px-6 py-4 rounded-none"
        >
          RETURN TO ARCHIVE
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white max-w-7xl mx-auto px-6 pt-6">
      {/* Route Backtracking Utility Link */}
      <div className="mb-8">
        <a
          href="/products"
          className="inline-flex items-center space-x-2 text-[11px] tracking-widest uppercase text-[#4A4A4A] hover:text-[#1E1E1E] transition-colors group"
        >
          <ArrowLeft size={12} className="transform group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO Product Categories</span>
        </a>
      </div>

      <h1 className="text-3xl font-serif-editorial tracking-wide mb-12 text-[#1E1E1E]">Orders</h1>

      {/* Double Column Checkout Distribution Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Scalable Linear Stack processing individual dynamic row elements */}
        <div className="lg:col-span-8 space-y-4">
          {activeCart.map((item) => (
            <CartItemRow 
              key={item.product.id}
              item={item}
              onUpdateQuantity={handleUpdateItemQuantity}
              onRemove={handleRemoveItemRow}
            />
          ))}
        </div>

        {/* Right Side: Calculation Sidebar Component Handling Dynamic Math Variables */}
        <div className="lg:col-span-4">
          <OrderSummaryCard 
            summary={computedSummary}
            rawItems={activeCart}
          />
        </div>

      </div>
    </div>
  );
}
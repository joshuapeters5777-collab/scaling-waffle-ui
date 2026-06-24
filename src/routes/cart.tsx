import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import type { CartItem } from '../features/Cart/types';
import { useCartMath } from '../features/Cart/Hooks/useCartMath';
import CartItemRow from '../features/Cart/Components/CartItemRow';
import OrderSummaryCard from '../features/Cart/Components/OrderSummaryCard';
import { ArrowLeft } from 'lucide-react';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/cart',
  component: CartRoute,
});

function CartRoute() {
  // Pre-staging mock transaction rows into the context array pipeline to test execution math
  const [activeCart, setActiveCart] = useState<CartItem[]>([
    {
      product: {
        id: 'w1',
        name: 'The Classic Bifold Wallet',
        category: 'wallets',
        price: 320,
        description: 'Hand-stitched full-grain French calfskin.',
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
        sku: 'SW-WL-01',
        inStock: true
      },
      quantity: 1,
      selectedMonogram: 'L.K.H'
    },
    {
      product: {
        id: 'b1',
        name: 'Atelier Dress Belt',
        category: 'belts',
        price: 280,
        description: 'Vegetable-tanned premium bridle leather.',
        image: 'https://images.unsplash.com/photo-1624222247344-550fb8ef9481?auto=format&fit=crop&w=600&q=80',
        sku: 'SW-BT-09',
        inStock: true
      },
      quantity: 1
    }
  ]);

  // Compute calculated metrics reactively whenever any row changes quantity variables
  const computedSummary = useCartMath(activeCart);

  const handleUpdateItemQuantity = (productId: string, newQty: number) => {
    setActiveCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: newQty } : item))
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
    <div className="max-w-7xl mx-auto px-6 pt-6">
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
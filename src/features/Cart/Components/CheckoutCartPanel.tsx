import { Link } from '@tanstack/react-router';
import type { CartItem } from '../types';
import { useCartMath } from '../Hooks/useCartMath';
import CartItemRow from './CartItemRow';

interface CheckoutCartPanelProps {
  cart: CartItem[];
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
}

export default function CheckoutCartPanel({ cart, updateQuantity, removeFromCart }: CheckoutCartPanelProps) {
  const summary = useCartMath(cart);

  return (
    <aside className="space-y-6">
      <div className="bg-white border border-[#EAE4D5] rounded-3xl p-6 shadow-sm">
        <h2 className="text-sm tracking-[0.25em] uppercase text-[#1E1E1E] font-semibold mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <div className="text-sm text-[#4A4A4A]">Your cart is empty. Add items from the collection to continue.</div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border border-[#EAE4D5] rounded-3xl p-6 shadow-sm">
        <h3 className="text-xs tracking-[0.15em] uppercase font-semibold text-[#4A4A4A] mb-4">Order Summary</h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Items total</span>
            <span>R{summary.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between">
            <span>VAT (14%)</span>
            <span>R{summary.tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{summary.shipping === 0 ? 'Free' : `R${summary.shipping.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</span>
          </div>
        </div>

        <div className="mt-6 border-t border-[#EAE4D5] pt-4 flex justify-between items-center text-base font-semibold">
          <span>Total</span>
          <span>R{summary.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        {cart.length === 0 ? (
          <Link
            to="/products"
            className="mt-6 block text-center text-sm uppercase tracking-[0.25em] text-brand-dark"
          >
            Shop the Collection
          </Link>
        ) : null}
      </div>
    </aside>
  );
}

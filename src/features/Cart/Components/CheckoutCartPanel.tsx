import type { CartItem } from '../types';
import { Plus, Minus, Trash2 } from 'lucide-react';

interface CheckoutCartPanelProps {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
}

export default function CheckoutCartPanel({ cart, updateQuantity, removeFromCart }: CheckoutCartPanelProps) {
  const subtotal = cart.reduce((sum, item) => sum + (item.product?.price ?? item.price ?? 0) * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : 25;
  const tax = subtotal * 0.14;
  const total = subtotal + tax + shipping;

  return (
    <aside className="sticky top-24 max-w-md self-start rounded-3xl border border-[#EAE4D5] bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h2 className="text-xs tracking-[0.35em] uppercase text-[#4A4A4A] font-semibold">Your Cart</h2>
        <p className="text-sm text-[#1E1E1E] font-medium mt-3">Review the items currently staged for checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="py-10 text-center text-sm text-[#6B6B6B] uppercase tracking-[0.2em] border border-dashed border-[#EAE4D5] rounded-3xl">
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-start gap-4 rounded-3xl border border-[#F2F0EC] p-4">
                <img src={item.product?.image ?? item.image_url} alt={item.product?.name ?? item.name} className="h-20 w-20 rounded-3xl object-cover bg-[#F8F7F4]" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#1E1E1E]">{item.product?.name ?? item.name}</p>
                      <p className="text-[10px] uppercase tracking-[0.35em] text-[#7C7C7C] mt-2">{item.product?.sku || item.sku || item.category || 'PRODUCT'}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#A1A1A1] hover:text-[#E11D48] transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center rounded-full border border-[#EAE4D5] bg-[#F8F7F4]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 py-2 text-[#4A4A4A] hover:bg-[#EAE4D5] transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-4 text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 py-2 text-[#4A4A4A] hover:bg-[#EAE4D5] transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="text-right text-sm font-semibold text-[#1E1E1E]">
                      ${ ((item.product?.price ?? item.price ?? 0) * item.quantity).toFixed(2) }
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 rounded-3xl border border-[#EAE4D5] bg-[#F8F7F4] p-5">
            <div className="flex justify-between text-sm text-[#4A4A4A]">
              <span>Items</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-[#4A4A4A]">
              <span>Tax (14%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-[#4A4A4A]">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="border-t border-[#EAE4D5] pt-4 flex justify-between text-base font-semibold text-[#1E1E1E]">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

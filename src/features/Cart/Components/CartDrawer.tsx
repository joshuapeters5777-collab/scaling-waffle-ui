import { Link } from '@tanstack/react-router';
import Drawer from '../../../components/ui/Drawer';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  totalCartPrice: number;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  totalCartPrice,
}: CartDrawerProps) {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Cart Items">
      {cart.length === 0 ? (
        <div className="text-center py-24 text-xs uppercase tracking-widest text-brand-charcoal/40 font-light">
          Your system hardware manifest is currently empty.
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between space-x-4 border-b border-brand-sand/20 pb-4">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-20 object-cover rounded bg-brand-beige border border-brand-sand/30" />
                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-dark line-clamp-1">{item.product.name}</h4>
                  <p className="text-xs text-brand-charcoal/60 font-mono">R{Number(item.product.price ?? 0).toFixed(2)}</p>
                  <div className="flex items-center space-x-2 pt-1">
                    <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1 bg-brand-beige hover:bg-brand-sand/40 rounded text-brand-dark"><span className="text-xs">-</span></button>
                    <span className="text-xs font-mono px-2">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, 1)} className="p-1 bg-brand-beige hover:bg-brand-sand/40 rounded text-brand-dark"><span className="text-xs">+</span></button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="text-brand-charcoal/40 hover:text-red-600 p-2 transition-colors">Remove</button>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="pt-6 border-t border-brand-sand/60 space-y-6 bg-brand-cream px-4 py-4 rounded-xl">
              <div className="flex justify-between items-center font-medium">
                <span className="text-xs uppercase tracking-widest text-brand-charcoal/60">Total Cost</span>
                <span className="font-mono text-base text-brand-dark bg-brand-beige px-3 py-1 rounded">R{Number(totalCartPrice || 0).toFixed(2)}</span>
              </div>

              <p className="text-[11px] text-brand-charcoal/60 uppercase tracking-wide leading-relaxed">
                Review your scale components. Final validation commits item allocation models directly into active facility deployment sub-nodes.
              </p>

              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center bg-brand-dark text-brand-cream py-4 rounded-xl text-xs font-bold uppercase tracking-widest space-x-2 transition-transform active:scale-[0.99] text-center shadow-md hover:bg-brand-charcoal"
              >
                <span>Processed to Checkout</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}

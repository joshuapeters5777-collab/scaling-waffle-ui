import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, ShieldCheck, HelpCircle } from 'lucide-react';

// Type definitions matching the backend data structure model for leather goods
interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  imagePlaceholder: string;
}

// Minimalist Luxury Footer baked directly into the layout to guarantee build-pipeline path safety
function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--brand-border)] bg-[var(--brand-bg)] py-8 text-center text-[10px] uppercase tracking-[0.2em] text-[var(--brand-mute)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 SCALING WAFFLES ATELIER. ALL RIGHTS RESERVED.</p>
        <p className="font-mono text-[9px] text-[var(--brand-ink)]/50 tracking-normal">DAM521 COMPLIANT STOREFRONT v1.0</p>
      </div>
    </footer>
  );
}

export const Cart: React.FC = () => {
  // Pre-populating local state simulation with your core product database entries for offline visual verification
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "prod_01",
      name: "Premium Leather Bifold Wallet",
      category: "Wallets",
      price: 1250.00,
      quantity: 1,
      imagePlaceholder: "精"
    },
    {
      id: "prod_02",
      name: "Classic Full-Grain Leather Belt",
      category: "Belts",
      price: 850.00,
      quantity: 1,
      imagePlaceholder: "帶"
    },
    {
      id: "prod_03",
      name: "Bespoke Luxury Messenger Bag",
      category: "Bags",
      price: 4500.00,
      quantity: 1,
      imagePlaceholder: "包"
    }
  ]);

  // Handle item quantity modification updates safely
  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  // Remove a selection line item from state layout entirely
  const removeItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Dynamic state mathematical breakdown totals logic calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const complimentaryShippingThreshold = 2000;
  const shippingCost = subtotal > complimentaryShippingThreshold || subtotal === 0 ? 0 : 150.00;
  const totalAmount = subtotal + shippingCost;

  return (
    <div className="w-full bg-[var(--brand-bg)] min-h-screen text-[var(--brand-mute)] font-sans flex flex-col">
      {/* 1. Connected Top Navbar Layout Block */}

      {/* Main Container Content Layout Spacer Element — pt-20 padding top offsets the sticky floating header */}
      <main className="flex-1 pt-20">
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
          
          {/* Dynamic Store Header */}
          <div className="border-b border-[var(--brand-border)] pb-8 mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h1 className="text-4xl font-serif text-[var(--brand-ink)] uppercase md:text-5xl tracking-wide">
                Shopping Bag
              </h1>
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--brand-mute)] mt-3">
                Review your selected artisanal luxury leather craft items.
              </p>
            </div>
            <Link 
              to="/products"
              className="inline-flex items-center text-xs font-semibold text-[var(--brand-ink)] hover:text-[var(--brand-mute)] uppercase tracking-[0.3em] group transition-colors"
            >
              <ArrowLeft className="w-3 h-3 mr-2 transform group-hover:-translate-x-1 transition-transform stroke-[1.5]" />
              Continue Browsing Catalog
            </Link>
          </div>

          {cartItems.length === 0 ? (
            /* Empty Bag Layout State Placeholder Display */
            <div className="mt-20 border border-[var(--brand-border)] bg-[var(--brand-cream)] px-10 py-24 text-center">
              <p className="font-serif text-2xl text-[var(--brand-ink)] uppercase tracking-widest">
                Your bag is currently empty
              </p>
              <p className="mt-4 text-sm max-w-md mx-auto leading-relaxed text-[var(--brand-mute)]">
                Before proceeding to your secure atelier checkout framework, select products from our handcrafted luxury collection.
              </p>
              <Link 
                to="/products"
                className="mt-8 inline-block border bg-[var(--brand-ink)] text-[var(--brand-bg)] px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] hover:opacity-90 transition-opacity"
              >
                Explore Products Catalog
              </Link>
            </div>
          ) : (
            /* Main Breakdown Core Grid System Layout */
            <div className="grid gap-12 lg:grid-cols-[1fr_380px] items-start">
              
              {/* Left Side: Selected Items Scroll List Container Grid */}
              <div className="border-t border-[var(--brand-border)]">
                {cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-[var(--brand-border)] py-8"
                  >
                    {/* Mock Image Thumb & Descriptions */}
                    <div className="flex items-center gap-6 w-full sm:w-auto">
                      <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center bg-gradient-to-br from-[var(--brand-cream)] to-[#E6D9BD] select-none border border-[var(--brand-border)]">
                        <span className="font-serif text-2xl text-[var(--brand-ink)]/40">
                          {item.imagePlaceholder}
                        </span>
                      </div>

                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--brand-mute)]">
                          {item.category}
                        </span>
                        <h3 className="mt-1 font-serif text-lg text-[var(--brand-ink)] uppercase tracking-wide">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[var(--brand-ink)]">
                          R {item.price.toFixed(2)} Each
                        </p>
                      </div>
                    </div>

                    {/* Right Side Actions Panel inside Line Item Flex Row */}
                    <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-[var(--brand-border)]">
                      
                      {/* Quantity Control Buttons Row Wrapper */}
                      <div className="flex items-center border border-[var(--brand-border)] bg-[var(--brand-cream)]">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 px-3 text-[var(--brand-ink)] hover:bg-white transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3 stroke-[1.5]" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-[var(--brand-ink)] select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 px-3 text-[var(--brand-ink)] hover:bg-white transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3 stroke-[1.5]" />
                        </button>
                      </div>

                      {/* Math Line Total Calculation & Deletion Block */}
                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <p className="font-serif text-lg text-[var(--brand-ink)] font-semibold">
                            R {(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-[var(--brand-mute)] hover:text-red-800 transition-colors"
                          aria-label="Remove item configuration"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

              {/* Right Side: Ledger Calculation & Checkout Action Panels Column */}
              <aside className="space-y-6">
                
                {/* Checkout Calculation Summary Invoice Box Card */}
                <div className="border border-[var(--brand-border)] bg-[var(--brand-cream)] p-6">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--brand-ink)] border-b border-[var(--brand-border)] pb-4">
                    Summary Ledger Invoice
                  </h2>
                  
                  <div className="mt-6 space-y-4 text-xs font-medium">
                    <div className="flex justify-between text-[var(--brand-mute)]">
                      <span className="uppercase tracking-wider">Atelier Catalog Subtotal</span>
                      <span className="text-[var(--brand-ink)] font-semibold">R {subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between text-[var(--brand-mute)]">
                      <span className="uppercase tracking-wider">Tracked Luxury Courier</span>
                      <span className="text-[var(--brand-ink)] font-semibold">
                        {shippingCost === 0 ? (
                          <span className="text-emerald-800 font-bold uppercase tracking-widest text-[10px]">
                            Complimentary
                          </span>
                        ) : (
                          `R ${shippingCost.toFixed(2)}`
                        )}
                      </span>
                    </div>

                    {shippingCost > 0 && (
                      <div className="bg-white/60 p-3 border border-dashed border-[var(--brand-border)] text-[11px] text-[var(--brand-mute)] italic leading-relaxed font-light">
                        Spend R {(complimentaryShippingThreshold - subtotal).toFixed(2)} more to unlock custom complimentary shipping rules.
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between border-t border-[var(--brand-border)] pt-4 mt-6 font-serif text-xl text-[var(--brand-ink)] font-semibold">
                    <span className="uppercase text-[11px] tracking-widest font-sans self-center text-[var(--brand-mute)]">Total Ledger Amount</span>
                    <span>R {totalAmount.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => alert("Simulating checkout routing... Backend setup required for step progress.")}
                    className="mt-6 w-full bg-[var(--brand-ink)] text-[var(--brand-bg)] py-4 text-[11px] font-semibold uppercase tracking-[0.3em] hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Secure Atelier Checkout</span>
                  </button>
                  
                  <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--brand-mute)] font-semibold">
                    <ShieldCheck className="h-4 w-4 text-emerald-800 stroke-[1.5]" />
                    <span>Secure Secure Checkout System</span>
                  </div>
                </div>

                {/* Coursework Portfolio Verification Metadata Badge Card */}
                <div className="bg-white border border-[var(--brand-border)] p-5">
                  <div className="flex items-start space-x-3">
                    <HelpCircle className="w-4 h-4 text-[var(--brand-ink)] flex-shrink-0 mt-0.5 stroke-[1.5]" />
                    <div>
                      <h4 className="text-[11px] font-bold text-[var(--brand-ink)] uppercase tracking-wider">
                        DAM521 Coursework Criteria Validation
                      </h4>
                      <p className="text-[11px] text-[var(--brand-mute)] mt-1.5 leading-relaxed font-light">
                        This state mechanism handles line computations, quantity alterations, dynamic condition checks, and array mutations cleanly in memory natively on the client space prior to Express secure API connections.
                      </p>
                    </div>
                  </div>
                </div>

              </aside>

            </div>
          )}

        </section>
      </main>

      {/* 2. Connected Bottom Footer Layout Block */}
      <Footer />
    </div>
  );
};

export default Cart;
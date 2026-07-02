import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';

import { ShippingForm } from '../features/Checkout/Components/ShippingForm';
import { useCartState } from '../features/Cart/Hooks/useCartState';
import { useCartMath } from '../features/Cart/Hooks/useCartMath';
import { checkoutApi } from '../features/Cart/Services/checkoutApi';
import CheckoutCartPanel from '../features/Cart/Components/CheckoutCartPanel';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shippingDetails, setShippingDetails] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'google-pay' | 'apple-pay'>('card');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const { cart, updateQuantity, removeFromCart } = useCartState();
  const { total } = useCartMath(cart);

  // Triggered when step 1 (Shipping Form) finishes saving data locally
  const handleShippingSubmit = (shippingData: any) => {
    setShippingDetails(shippingData);
    setCheckoutError(null);
    setStep(2); // Move to the Review / Payment confirmation screen layout (your current screenshot)
  };

  // NEW ACTION: Bound explicitly to your green "Pay with Payfast" confirmation button
  const handleConfirmOrder = async () => {
    if (!cart || cart.length === 0) {
      setCheckoutError("Your cart is empty.");
      return;
    }

    setCheckoutError(null);
    setIsProcessing(true);

    try {
      // Execute backend generation and fetch link payload securely
      const response = await checkoutApi.createCheckoutSession(cart, shippingDetails, paymentMethod);
      
      if (response && response.checkoutUrl) {
        // Safe cross-domain redirection directly to PayFast engine gateway
        window.location.href = response.checkoutUrl;
      } else {
        throw new Error('No checkout redirection URL was returned from the server.');
      }
    } catch (error: any) {
      console.error('[CHECKOUT FAILURE]:', error);
      setCheckoutError(error?.message || 'Failed to initialize transaction. Please check your cart items.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] py-12 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="bg-white border border-[#EAE4D5] p-8 shadow-sm rounded-3xl">

          {/* Error Banner view block */}
          {checkoutError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
              {checkoutError}
            </div>
          )}

          {/* STEP 1: Capture Customer Data */}
          {step === 1 && (
            <ShippingForm onNext={handleShippingSubmit} />
          )}

          {/* STEP 2: Review & Confirm Order Panel View */}
          {step === 2 && (
            <div className="space-y-6">
              {/* PayFast Automated Settlement Protocol Design */}
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#1E1E1E]">
                  03. Automated Settlement Protocol
                </h2>
                <div className="p-5 rounded-2xl border border-[#1E1E1E] flex flex-col justify-between gap-4 bg-[#F8F7F4] text-[#1E1E1E] shadow-sm">
                  <div className="flex items-center space-x-3">
                    {/* Credit Card / Digital Wallet Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="5" rx="2"/>
                      <line x1="2" y1="10" x2="22" y2="10"/>
                    </svg>
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      PayFast Secure Pay (Card / Instant EFT / Apple Pay /)
                    </span>
                  </div>
                  
                  <p className="text-xs text-[#4A4A4A] font-light pl-7">
                    {isProcessing 
                      ? "Connecting to secure PayFast gateway..." 
                      : "Your secure PayFast checkout instance will initialize instantly upon authorization."
                    }
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAE4D5] bg-[#F8F7F4] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4A4A4A]">Payment method</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[
                    { value: 'card', label: 'Card', description: 'Visa or Mastercard' },
                    { value: 'google-pay', label: 'Google Pay', description: 'Wallet checkout' },
                    { value: 'apple-pay', label: 'Apple Pay', description: 'Apple device checkout' },
                  ].map((option) => {
                    const isSelected = paymentMethod === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setPaymentMethod(option.value as 'card' | 'google-pay' | 'apple-pay')}
                        className={`rounded-xl border px-3 py-3 text-left transition-colors ${isSelected ? 'border-[#1E1E1E] bg-[#1E1E1E] text-white' : 'border-[#EAE4D5] bg-white text-[#1E1E1E]'}`}
                      >
                        <p className="text-sm font-semibold">{option.label}</p>
                        <p className={`mt-1 text-[11px] ${isSelected ? 'text-white/80' : 'text-[#6B6B6B]'}`}>{option.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shipping Destination Summary Card */}
              <div className="bg-[#F8F7F4] p-4 rounded-xl border border-[#EAE4D5] text-sm text-[#4A4A4A]">
                <p className="font-semibold text-[#1E1E1E] mb-1 text-xs uppercase tracking-wider">Deliver to:</p>
                <p className="text-xs">{shippingDetails?.fullName}</p>
                <p className="text-xs">{shippingDetails?.addressLine1}, {shippingDetails?.city}</p>
              </div>

              {/* Form Control Navigation Buttons */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setStep(1)}
                  className="w-1/3 border border-[#EAE4D5] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#1E1E1E] rounded-xl transition-colors hover:bg-[#F2F2F2] disabled:opacity-50"
                >
                  Back
                </button>
                
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleConfirmOrder}
                  className="w-2/3 bg-[#1E1E1E] text-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] rounded-xl transition-all hover:bg-black shadow-sm disabled:opacity-50 text-center"
                >
                  {isProcessing ? "Processing..." : `Authorize PayFast Transaction (R${total.toFixed(2)})`}
                </button>
              </div>
            </div>
          )}
        
        </div>

        <CheckoutCartPanel
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      </div>
    </div>
  );
}
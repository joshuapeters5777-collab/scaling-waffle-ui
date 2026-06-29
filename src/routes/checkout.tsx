import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';

// 2. WARNING: If you haven't built these forms yet, comment them out or your app will crash!
import { ShippingForm } from '../features/Checkout/Components/ShippingForm';
import { PaymentForm } from '../features/Checkout/Components/PaymentForm';
import { useCartState } from '../features/Cart/Hooks/useCartState';
import CheckoutCartPanel from '../features/Cart/Components/CheckoutCartPanel';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shippingDetails, setShippingDetails] = useState<any>(null);
  const {
    cart,
    updateQuantity,
    removeFromCart,
  } = useCartState();

  return (
    // Applied the Scaling Waffles luxury background color #F8F7F4
    <div className="min-h-screen bg-[#F8F7F4] py-12 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="bg-white border border-[#EAE4D5] p-8 shadow-sm rounded-3xl">
        
        {/* Progress Indicator */}
        <div className="flex justify-center mb-10 gap-4 text-xs tracking-widest uppercase font-semibold text-[#4A4A4A]">
          <span className={step === 1 ? "text-[#1E1E1E] border-b border-[#1E1E1E] pb-1" : ""}>
            1. Shipping
          </span>
          <span className="text-[#EAE4D5]">&rarr;</span>
          <span className={step === 2 ? "text-[#1E1E1E] border-b border-[#1E1E1E] pb-1" : ""}>
            2. Payment
          </span>
          <span className="text-[#EAE4D5]">&rarr;</span>
          <span className={step === 3 ? "text-[#1E1E1E] border-b border-[#1E1E1E] pb-1" : ""}>
            3. Complete
          </span>
        </div>

        {/* Step 1: Shipping */}
        {step === 1 && (
          <ShippingForm 
            onNext={(data: any) => {
              setShippingDetails(data);
              setStep(2);
            }} 
          />
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <PaymentForm 
            shippingData={shippingDetails} 
            onBack={() => setStep(1)} 
            onSuccess={() => setStep(3)} 
          />
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="text-center space-y-4 py-12">
            <h2 className="text-xl font-bold tracking-widest text-[#1E1E1E] uppercase">
              Order Confirmed
            </h2>
            <p className="text-sm text-[#4A4A4A] font-light">
              Thank you for your purchase. The atelier is preparing your items.
            </p>
          </div>
        )}
        
        </div>
      </div>

      <CheckoutCartPanel
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}
import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { ShippingForm } from '../features/Checkout/Components/ShippingForm';
import { PaymentForm } from '../features/Checkout/Components/PaymentForm';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shippingDetails, setShippingDetails] = useState<any>(null);

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Progress Indicator */}
      <div className="flex justify-center mb-8 gap-4 text-sm font-medium text-gray-500">
        <span className={step === 1 ? "text-black underline" : ""}>1. Shipping</span>
        <span>&rarr;</span>
        <span className={step === 2 ? "text-black underline" : ""}>2. Payment</span>
        <span>&rarr;</span>
        <span className={step === 3 ? "text-black underline" : ""}>3. Complete</span>
      </div>

      {step === 1 && (
        <ShippingForm 
          onNext={(data) => {
            setShippingDetails(data);
            setStep(2);
          }} 
        />
      )}

      {step === 2 && (
        <PaymentForm 
          shippingData={shippingDetails} 
          onBack={() => setStep(1)} 
          onSuccess={() => setStep(3)} 
        />
      )}

      {step === 3 && (
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-green-600">Order Confirmed!</h2>
          <p>Thank you for your purchase. We are spinning up your order now.</p>
        </div>
      )}
    </div>
  );
}
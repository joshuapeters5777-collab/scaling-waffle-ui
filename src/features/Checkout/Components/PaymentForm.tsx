import React, { useState } from 'react';
import type { CartItem } from '../../Cart/types';
import { checkoutApi } from '../../Cart/Services/checkoutApi';

interface PaymentFormProps {
  cart: CartItem[];
  shippingData: any; // Or your explicit ShippingDetails type
  onBack: () => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ cart, shippingData, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const { checkoutUrl } = await checkoutApi.createCheckoutSession(cart, shippingData);
      window.location.href = checkoutUrl;
    } catch (error: unknown) {
      setErrorMessage((error as Error)?.message || 'Unable to start Payfast checkout.');
      console.error('Payment failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow space-y-4">
      <h2 className="text-xl font-bold mb-4">Payment Method</h2>
      
      <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-600">
        <p className="font-semibold text-black">Deliver to:</p>
        <p>{shippingData?.fullName ?? 'Shipping details not available'}</p>
        <p>{shippingData?.addressLine1 ?? ''}{shippingData?.city ? `, ${shippingData.city}` : ''}</p>
      </div>

      {errorMessage && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handlePaymentSubmit} className="space-y-4">
        <div className="border-2 border-dashed border-gray-200 p-6 rounded-md text-center text-gray-400">
          Payfast checkout will open after you confirm your order.
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="w-1/3 border p-3 rounded-md hover:bg-gray-50 transition">
            Back
          </button>
          <button type="submit" disabled={isLoading} className="w-2/3 bg-green-600 text-white p-3 rounded-md font-semibold hover:bg-green-700 transition disabled:cursor-not-allowed disabled:opacity-70">
            {isLoading ? 'Redirecting...' : 'Pay with Payfast'}
          </button>
        </div>
      </form>
    </div>
  );
};

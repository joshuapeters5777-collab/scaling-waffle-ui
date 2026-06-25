import React from 'react';

interface PaymentFormProps {
  shippingData: any; // Or your explicit ShippingDetails type
  onBack: () => void;
  onSuccess: () => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ shippingData, onBack, onSuccess }) => {
  
  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // 1. Call your API layer here to create the order with shippingData
      // 2. Trigger the payment gateway integration
      console.log("Processing payment for:", shippingData);
      
      // Simulating successful transaction
      onSuccess();
    } catch (error) {
      console.error("Payment failed", error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow space-y-4">
      <h2 className="text-xl font-bold mb-4">Payment Method</h2>
      
      <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-600">
        <p className="font-semibold text-black">Deliver to:</p>
        <p>{shippingData.fullName}</p>
        <p>{shippingData.addressLine1}, {shippingData.city}</p>
      </div>

      <form onSubmit={handlePaymentSubmit} className="space-y-4">
        {/* Placeholder for Gateway UI elements */}
        <div className="border-2 border-dashed border-gray-200 p-6 rounded-md text-center text-gray-400">
          Secure Payment Gateway Integration Area
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="w-1/3 border p-3 rounded-md hover:bg-gray-50 transition">
            Back
          </button>
          <button type="submit" className="w-2/3 bg-green-600 text-white p-3 rounded-md font-semibold hover:bg-green-700 transition">
            Pay Now
          </button>
        </div>
      </form>
    </div>
  );
};
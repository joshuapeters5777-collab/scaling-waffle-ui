import { useState } from 'react';
import { Lock } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router'; // 1. Import the TanStack navigation hook
import type { OrderSummary, CartItem } from '../types';
// import { checkoutApi } from '../Services/checkoutApi'; // 2. Comment this out until your backend is ready
import Button from '../../../components/ui/Button';

interface OrderSummaryCardProps {
  summary: OrderSummary;
  rawItems: CartItem[];
}

export default function OrderSummaryCard({ summary }: OrderSummaryCardProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate(); // 3. Initialize the navigation hook

  const handleCheckoutHandshake = async () => {
    setIsProcessing(true);
    
    // Simulate a brief loading state so the button spinner looks premium, then redirect
    setTimeout(() => {
      setIsProcessing(false);
      // 4. Force TanStack Router to redirect to your local checkout page
      navigate({ to: '/checkout' }); 
    }, 800);

    /* ========================================================================
    KEEP THIS FOR LATER: 
    When you build your Stripe backend, you will swap back to this code!
    ========================================================================
    try {
      const { checkoutUrl } = await checkoutApi.createCheckoutSession(rawItems);
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error(err);
      alert('Checkout pipeline initialization structural failure.');
      setIsProcessing(false);
    }
    */
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#EAE4D5] p-6 sticky top-28">
      <h2 className="text-xs tracking-[0.15em] text-[#1E1E1E] uppercase font-semibold border-b border-[#EAE4D5] pb-4 mb-6">
        ORDER SUMMARY
      </h2>

      {!summary.isEligibleForFreeShipping && summary.subtotal > 0 && (
        <div className="bg-[#F8F7F4] border border-[#EAE4D5] p-3 mb-6 text-center">
          <p className="text-[11px] tracking-wide text-[#4A4A4A]">
            Add <span className="font-semibold text-[#1E1E1E]">${summary.amountUntilFreeShipping.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> more to unlock complimentary courier delivery.
          </p>
        </div>
      )}

      <div className="space-y-4 text-xs font-light border-b border-[#EAE4D5] pb-6 mb-6">
        <div className="flex justify-between">
          <span className="text-[#4A4A4A]">Value of Items</span>
          <span className="text-[#1E1E1E] font-medium">${summary.subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#4A4A4A]">VAT(14%)</span>
          <span className="text-[#1E1E1E] font-medium">${summary.tax.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#4A4A4A]">Secure Courier Transport</span>
          <span className="text-[#1E1E1E] font-medium">
            {summary.shipping === 0
              ? 'COMPLIMENTARY'
              : `$${summary.shipping.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-baseline mb-8">
        <span className="text-xs tracking-wider uppercase text-[#1E1E1E]">Total Amount</span>
        <span className="text-lg font-semibold text-[#1E1E1E]">${summary.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>

      <Button
        variant="primary"
        className="w-full"
        isLoading={isProcessing}
        onClick={handleCheckoutHandshake}
      >
        <Lock size={12} className="mr-1" />
        Proceed to Secure Checkout
      </Button>
    </div>
  );
}

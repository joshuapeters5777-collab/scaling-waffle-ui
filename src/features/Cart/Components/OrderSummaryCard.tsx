import { useState } from 'react';
import { Lock } from 'lucide-react';
import type { OrderSummary, CartItem } from '../types';
import { checkoutApi } from '../Services/checkoutApi';
import Button from '../../../components/ui/Button';

interface OrderSummaryCardProps {
  summary: OrderSummary;
  rawItems: CartItem[];
}

export default function OrderSummaryCard({ summary, rawItems }: OrderSummaryCardProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckoutHandshake = async () => {
    try {
      setIsProcessing(true);
      const { checkoutUrl } = await checkoutApi.createCheckoutSession(rawItems);
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error(err);
      alert('Checkout pipeline initialization structural failure.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#EAE4D5] p-6 sticky top-28">
      <h2 className="text-xs tracking-[0.15em] text-[#1E1E1E] uppercase font-semibold border-b border-[#EAE4D5] pb-4 mb-6">
        ORDER SUMMARY
      </h2>

      {!summary.isEligibleForFreeShipping && summary.subtotal > 0 && (
        <div className="bg-[#F8F7F4] border border-[#EAE4D5] p-3 mb-6 text-center">
          <p className="text-[11px] tracking-wide text-[#4A4A4A]">
            Add <span className="font-semibold text-[#1E1E1E]">${summary.amountUntilFreeShipping}</span> more to unlock complimentary courier delivery.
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
            {summary.shipping === 0 ? 'COMPLIMENTARY' : `$${summary.shipping}`}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-baseline mb-8">
        <span className="text-xs tracking-wider uppercase text-[#1E1E1E]">Total Amount</span>
        <span className="text-lg font-semibold text-[#1E1E1E]">${summary.total.toLocaleString()}</span>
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
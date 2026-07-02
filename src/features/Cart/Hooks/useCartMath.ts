import { useMemo } from 'react';
import type { CartItem, OrderSummary } from '../types';
import { FINANCIAL_RULES } from '../../../config/constants';

export function useCartMath(items: CartItem[]): OrderSummary {
  return useMemo(() => {
    // 1. Calculate the base subtotal from items
    const rawSubtotal = items.reduce(
      (acc, item) => acc + (item.product?.price || 0) * item.quantity, 
      0
    );
    const subtotal = Math.round(rawSubtotal * 100) / 100; // Round to 2 decimal places safely

    // 2. Evaluate free shipping thresholds
    const isEligibleForFreeShipping = subtotal >= FINANCIAL_RULES.FREE_SHIPPING_THRESHOLD;
    
    const rawShipping = subtotal === 0 
      ? 0 
      : isEligibleForFreeShipping 
        ? 0 
        : FINANCIAL_RULES.FLAT_RATE_SHIPPING_FEE;
    const shipping = Math.round(rawShipping * 100) / 100;

    // 3. Compute the contextual tax rate
    const rawTax = subtotal * FINANCIAL_RULES.LUXURY_TAX_RATE;
    const tax = Math.round(rawTax * 100) / 100;

    // 4. Calculate final absolute total (This is what matches your PayFast payment)
    const rawTotal = subtotal + tax + shipping;
    const total = Math.round(rawTotal * 100) / 100;
    
    // 5. Calculate remaining gap for structural threshold updates
    const rawAmountUntilFreeShipping = Math.max(
      0, 
      FINANCIAL_RULES.FREE_SHIPPING_THRESHOLD - subtotal
    );
    const amountUntilFreeShipping = Math.round(rawAmountUntilFreeShipping * 100) / 100;

    return {
      subtotal,
      tax,
      shipping,
      total, // This value is fully computed and ready for your PayFast checkout payload!
      isEligibleForFreeShipping,
      amountUntilFreeShipping
    };
  }, [items]);
}
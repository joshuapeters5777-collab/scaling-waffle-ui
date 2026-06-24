import { useMemo } from 'react';
import type { CartItem, OrderSummary } from '../types';
import { FINANCIAL_RULES } from '../../../config/constants';

export function useCartMath(items: CartItem[]): OrderSummary {
  return useMemo(() => {
    const subtotal = items.reduce(
      (acc, item) => acc + item.product.price * item.quantity, 
      0
    );

    const isEligibleForFreeShipping = subtotal >= FINANCIAL_RULES.FREE_SHIPPING_THRESHOLD;
    
    const shipping = subtotal === 0 
      ? 0 
      : isEligibleForFreeShipping 
        ? 0 
        : FINANCIAL_RULES.FLAT_RATE_SHIPPING_FEE;

    const tax = subtotal * FINANCIAL_RULES.LUXURY_TAX_RATE;
    const total = subtotal + tax + shipping;
    
    const amountUntilFreeShipping = Math.max(
      0, 
      FINANCIAL_RULES.FREE_SHIPPING_THRESHOLD - subtotal
    );

    return {
      subtotal,
      tax,
      shipping,
      total,
      isEligibleForFreeShipping,
      amountUntilFreeShipping
    };
  }, [items]);
}
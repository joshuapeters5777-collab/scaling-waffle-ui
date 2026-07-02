import type { CartItem } from '../types';
import { ENV } from '../../../config/env';

export interface CheckoutSessionResponse {
  checkoutUrl: string;
}

export const checkoutApi = {
  /**
   * Dispatches the cart payload to the backend Payfast checkout endpoint.
   */
  async createCheckoutSession(items: CartItem[], shippingData: any, paymentMethod: string = 'card'): Promise<CheckoutSessionResponse> {
    // 1. Calculate the total absolute order amount dynamically from item product prices
    const totalAmount = items.reduce((total, item) => {
      const price = item.product?.price ?? item.price ?? 0;
      return total + (price * item.quantity);
    }, 0);

    // Replace step 2 in your checkout.ts service file with this:
    const lineItems = items.map(item => ({
      sku: item.product?.sku || item.sku || 'UNKNOWN-SKU', // Safe fallback if product is missing
      quantity: item.quantity,
      price: item.product?.price ?? item.price ?? 0,
      monogram: item.selectedMonogram || item.monogram || null,
    }));

    // 3. Create a clean, reader-friendly string description of the items for PayFast
    const itemDescription = items
      .map(item => `${item.product?.name ?? item.name ?? 'Product'} x${item.quantity}`)
      .join(', ')
      .substring(0, 255); // Truncate cleanly to fit within PayFast parameter limits

    // 4. Extract target data for PayFast flat payload fields
    const customerEmail = shippingData?.email || '';

    // 5. Fire payload containing both explicit flat fields and full data objects to the backend
    const response = await fetch(`${ENV.VITE_API_BASE_URL}/api/payfast/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // Flat properties explicitly formatted for backend PayFast signing
        amount: totalAmount.toFixed(2), // Coerces precisely to 2 decimal places (e.g., "250.00")
        email_address: customerEmail,
        item_name: `Order #${Date.now()}`, 
        item_description: itemDescription,
        payment_method: paymentMethod,
        
        // Structured raw objects if your database needs to log metadata / complete lines
        lineItems,
        shipping: shippingData,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`[PAYFAST API ERROR]: ${response.status} ${response.statusText} - ${errorBody}`);
    }

    return response.json();
  },
};
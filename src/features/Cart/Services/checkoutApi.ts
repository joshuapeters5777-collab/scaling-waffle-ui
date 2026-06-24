import type { CartItem } from '../types';
import { ENV } from '../../../config/env';

export interface CheckoutSessionResponse {
  sessionId: string;
  checkoutUrl: string;
}

export const checkoutApi = {
  /**
   * Dispatches the cart payload to the verified backend endpoint configuration
   */
  async createCheckoutSession(items: CartItem[]): Promise<CheckoutSessionResponse> {
    const payload = items.map(item => ({
      sku: item.product.sku,
      quantity: item.quantity,
      monogram: item.selectedMonogram || null
    }));

    const response = await fetch(`${ENV.VITE_API_BASE_URL}/v1/checkout/session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ lineItems: payload }),
    });

    if (!response.ok) {
      throw new Error('[ATELIER API ERROR]: Handshake validation failed during session assignment.');
    }

    return response.json();
  }
};
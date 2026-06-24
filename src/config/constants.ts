/**
 * Global Business and Financial Multipliers
 */
export const FINANCIAL_RULES = {
  /** Fixed luxury duty multiplier applied during cart checkout validation */
  LUXURY_TAX_RATE: 0.08, // 8% Atelier Duty
  
  /** Minimum subtotal threshold required to trigger express courier fulfillment */
  FREE_SHIPPING_THRESHOLD: 500, // Complimentary shipping threshold in USD
  
  /** Default fallback flat-rate shipping fee when threshold is unmet */
  FLAT_RATE_SHIPPING_FEE: 25,
} as const;

/**
 * UI & UX Layout Limits
 */
export const INVENTORY_LIMITS = {
  /** Maximum quantity of a specific SKU allowed per individual artisanal order */
  MAX_PER_ITEM_QUANTITY: 5,
  
  /** Maximum character depth allowed for custom laser-engraved luxury monogramming */
  MAX_MONOGRAM_LENGTH: 3,
} as const;

/**
 * System Routing Metadata
 */
export const ATELIER_CATEGORIES = [
  { id: 'all', label: 'ALL PIECES' },
  { id: 'wallets', label: 'WALLETS' },
  { id: 'belts', label: 'BELTS' },
  { id: 'bags', label: 'BAGS' },
] as const;

export type AtelierCategory = (typeof ATELIER_CATEGORIES)[number]['id'];
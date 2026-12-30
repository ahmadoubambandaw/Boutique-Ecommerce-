/**
 * Delivery pricing (FCFA). Delivery fees are always at the customer's
 * charge: they are paid in cash directly to the delivery person on
 * arrival, and the amount depends on the delivery zone and the order's
 * volume/weight — it is never fixed or charged automatically through the
 * site. For large orders (at or above the threshold), the logistics are
 * additionally confirmed by phone with the customer. Kept in a plain
 * module (not a "use server" file) so the constants can be imported by
 * client components too.
 */
export const DELIVERY_QUOTE_ABOVE = 100000;

/** Short label shown wherever an order/devis summary lists "Livraison". */
export const DELIVERY_AT_CUSTOMER_CHARGE_LABEL = "À la charge du client";

/** Delivery fee to charge through the site for a given subtotal. Always 0:
 * the fee is settled directly with the delivery person, not on the site. */
export function deliveryFeeFor(_subtotal: number): number {
  return 0;
}

/** Whether this subtotal needs its delivery logistics confirmed by phone
 * (large/bulky orders), on top of the fee always being at the customer's
 * charge. */
export function deliveryNeedsQuote(subtotal: number): boolean {
  return subtotal >= DELIVERY_QUOTE_ABOVE;
}

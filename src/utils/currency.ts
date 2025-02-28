/** Format price with USD currency */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/** Calculate discounted price from percentage */
export function getDiscountedPrice(
  price: number,
  discountPercentage: number
): number {
  return price - (price * discountPercentage) / 100;
}

/** Flat shipping rate used for cart total calculation */
export const SHIPPING_COST = 9.99;

/** Tax rate applied to cart subtotal */
export const TAX_RATE = 0.08;

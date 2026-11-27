/**
 * WearVibe — INR Currency Formatter
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  const num = Number(amount || 0);
  return inrFormatter.format(Math.round(num));
}

export const FREE_SHIPPING_THRESHOLD_INR = 1999;
export const STANDARD_SHIPPING_INR = 99;
export const EXPRESS_SHIPPING_INR = 199;

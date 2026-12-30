export const KHR_PER_USD = 4050;

export function formatEntryPrice(entry, currency) {
  if (entry.maxKhr === 0) return entry.priceLabel;
  if (currency === 'KHR') return entry.priceLabel;
  const minUsd = (entry.minKhr / KHR_PER_USD).toFixed(2);
  const maxUsd = (entry.maxKhr / KHR_PER_USD).toFixed(2);
  if (entry.minKhr === 0) return `Free–~$${maxUsd}`;
  return `~$${minUsd}–$${maxUsd}`;
}

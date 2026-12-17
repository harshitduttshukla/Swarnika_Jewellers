const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrExactFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Format a numeric value into Indian Rupee notation (e.g. ₹1,25,000).
 */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatINRExact(amount: number): string {
  return inrExactFormatter.format(amount);
}

export function formatWeight(grams: number): string {
  return `${grams.toFixed(grams % 1 === 0 ? 0 : 2).replace(/\.00$/, '')} g`;
}

export function formatDateTimeIN(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

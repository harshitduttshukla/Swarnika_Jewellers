import ratesJson from '@/data/rates.json';
import type { PriceBreakupResult, Product, PurityType, RatesData } from './types';

export const liveRates: RatesData = ratesJson as RatesData;

/**
 * Return the per-gram metal rate from rates.json for a given purity.
 */
export function getRateForPurity(purity: PurityType, rates: RatesData = liveRates): number {
  switch (purity) {
    case '24K':
      return rates.gold24k;
    case '22K':
      return rates.gold22k;
    case '18K':
      return rates.gold18k;
    case '14K':
      return rates.gold14k;
    case '999':
      return rates.silver999 || rates.silver;
    case '925':
    default:
      return rates.silver;
  }
}

/**
 * Calculate the complete transparent price breakup from rates.json.
 * Formula:
 *   metalValue    = round(ratePerGram * netWeight)
 *   makingCharges = round(metalValue * (makingChargePercent / 100))
 *   subtotal      = metalValue + stoneValue + makingCharges
 *   gst (3%)      = round(subtotal * 0.03)
 *   total         = subtotal + gst
 */
export function calculatePriceBreakup(
  product: Pick<Product, 'purity' | 'netWeight' | 'stoneValue' | 'makingChargePercent'>,
  overridePurity?: PurityType,
  rates: RatesData = liveRates
): PriceBreakupResult {
  const purity = overridePurity || product.purity;
  const ratePerGram = getRateForPurity(purity, rates);
  const metalValue = Math.round(ratePerGram * product.netWeight);
  const makingCharges = Math.round(metalValue * (product.makingChargePercent / 100));
  const subtotal = metalValue + product.stoneValue + makingCharges;
  const gst = Math.round(subtotal * 0.03);
  const total = subtotal + gst;

  return {
    purity,
    ratePerGram,
    netWeight: product.netWeight,
    metalValue,
    stoneValue: product.stoneValue,
    makingChargePercent: product.makingChargePercent,
    makingCharges,
    subtotal,
    gst,
    total,
  };
}

export function getProductPrice(product: Product, overridePurity?: PurityType): number {
  return calculatePriceBreakup(product, overridePurity).total;
}

/**
 * Calculate Swarna Vriddhi 11 + 1 Savings Scheme maturity projection.
 */
export function calculateSavingsScheme(monthlyAmount: number) {
  const customerPaid = monthlyAmount * 11;
  const swarnikaBonus = monthlyAmount;
  const totalMaturityValue = customerPaid + swarnikaBonus;
  const approxGold22kGrams = Number((totalMaturityValue / liveRates.gold22k).toFixed(2));
  return {
    monthlyAmount,
    monthsPaid: 11,
    customerPaid,
    swarnikaBonus,
    totalMaturityValue,
    approxGold22kGrams,
  };
}

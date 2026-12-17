import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR, formatWeight } from '@/lib/format';
import type { Product, PurityType } from '@/lib/types';
import { ShieldCheck } from 'lucide-react';

interface PriceBreakupProps {
  product: Product;
  selectedPurity?: PurityType;
}

/**
 * Transparent live-calculated Price Breakup table.
 */
export function PriceBreakup({ product, selectedPurity }: PriceBreakupProps) {
  const breakup = calculatePriceBreakup(product, selectedPurity);

  return (
    <div className="rounded-xl border border-gold/50 bg-cream overflow-hidden">
      <div className="px-4 py-3 bg-sand border-b border-gold/40 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-maroon" />
          <h3 className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
            Transparent Price Breakup
          </h3>
        </div>
        <span className="text-[13px] font-medium text-maroon">
          Live {breakup.purity} Rate Applied
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[13px] text-left">
          <thead>
            <tr className="border-b border-gold/30 text-muted bg-sand/50">
              <th className="py-2.5 px-4 font-medium">Component</th>
              <th className="py-2.5 px-3 font-medium">Rate</th>
              <th className="py-2.5 px-3 font-medium">Weight</th>
              <th className="py-2.5 px-4 font-medium text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/20 text-ink">
            <tr>
              <td className="py-2.5 px-4 font-medium">
                {product.metal} ({breakup.purity})
              </td>
              <td className="py-2.5 px-3 text-muted">
                {formatINR(breakup.ratePerGram)}/g
              </td>
              <td className="py-2.5 px-3 text-muted">
                {formatWeight(breakup.netWeight)}
              </td>
              <td className="py-2.5 px-4 text-right font-medium">
                {formatINR(breakup.metalValue)}
              </td>
            </tr>

            <tr>
              <td className="py-2.5 px-4 font-medium">
                Stones ({product.stone === 'Plain' ? 'None' : product.stone})
              </td>
              <td className="py-2.5 px-3 text-muted">—</td>
              <td className="py-2.5 px-3 text-muted">—</td>
              <td className="py-2.5 px-4 text-right font-medium">
                {breakup.stoneValue > 0 ? formatINR(breakup.stoneValue) : '—'}
              </td>
            </tr>

            <tr>
              <td className="py-2.5 px-4 font-medium">Making Charges</td>
              <td className="py-2.5 px-3 text-muted">
                {breakup.makingChargePercent}%
              </td>
              <td className="py-2.5 px-3 text-muted">—</td>
              <td className="py-2.5 px-4 text-right font-medium">
                {formatINR(breakup.makingCharges)}
              </td>
            </tr>

            <tr>
              <td className="py-2.5 px-4 font-medium">GST (3%)</td>
              <td className="py-2.5 px-3 text-muted">—</td>
              <td className="py-2.5 px-3 text-muted">—</td>
              <td className="py-2.5 px-4 text-right font-medium">
                {formatINR(breakup.gst)}
              </td>
            </tr>

            <tr className="bg-sand font-medium text-maroon">
              <td className="py-3 px-4 text-[15px]">Total Payable</td>
              <td className="py-3 px-3" />
              <td className="py-3 px-3" />
              <td className="py-3 px-4 text-right text-[15px] font-semibold">
                {formatINR(breakup.total)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

import type { Totals } from "@/lib/shop/api";
import { money } from "@/lib/shop/format";

/** `shipping` and `tax` are the words to show while an amount isn't known yet. */
export default function TotalLines({ totals, shipping, tax }: { totals: Totals; shipping?: string; tax?: string }) {
  const show = (amount: number) => money(amount, totals.currency_code);
  const known = !shipping && !tax;
  return (
    <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
      <dt>Subtotal</dt>
      <dd className="text-right">{show(totals.item_subtotal)}</dd>
      {totals.discount_subtotal > 0 && (
        <>
          <dt>Discount</dt>
          <dd className="text-right">−{show(totals.discount_subtotal)}</dd>
        </>
      )}
      <dt>Shipping</dt>
      <dd className="text-right">{shipping ?? show(totals.shipping_subtotal)}</dd>
      <dt>Tax</dt>
      <dd className="text-right">{tax ?? show(totals.tax_total)}</dd>
      <dt className="mt-2 border-t border-line pt-2 text-lg font-semibold">{known ? "Total" : "Total so far"}</dt>
      <dd className="mt-2 border-t border-line pt-2 text-right text-lg font-semibold">{show(totals.total)}</dd>
    </dl>
  );
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { removeItem, setItemQuantity, type LineItem } from "@/lib/shop/api";
import { itemUrl, message, money, variantName } from "@/lib/shop/format";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";

const step = "flex size-10 items-center justify-center text-lg text-sage hover:bg-light-cream disabled:opacity-40";

function Line({ item, currency, onFollow }: { item: LineItem; currency: string; onFollow?: () => void }) {
  const { change } = useCart();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const name = [item.product_title, variantName(item.variant_title)].filter(Boolean).join(", ");

  async function run(work: Parameters<typeof change>[0]) {
    setBusy(true);
    setProblem("");
    try {
      await change(work);
    } catch (error) {
      setProblem(/inventory/i.test(message(error)) ? "There are no more of these in stock." : message(error));
    } finally {
      setBusy(false);
    }
  }
  const setQuantity = (quantity: number) =>
    run((id) => (quantity < 1 ? removeItem(id, item.id) : setItemQuantity(id, item.id, quantity)));

  return (
    <li className="flex gap-4 py-4" aria-busy={busy}>
      <ProductImage src={item.thumbnail} alt="" className="size-20 flex-none rounded-lg" />
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3">
          <Link href={itemUrl(item.product_handle)} onClick={onFollow} className="font-semibold text-spool no-underline hover:text-sage">
            {item.product_title}
          </Link>
          <span className="font-semibold">{money(item.subtotal, currency)}</span>
        </div>
        <p className="text-[0.95rem] text-tagline">
          {variantName(item.variant_title) && <>{item.variant_title} · </>}
          {money(item.unit_price, currency)} each
          {!item.requires_shipping && <> · Download</>}
        </p>
        <div className="mt-2 flex items-center gap-4">
          <div role="group" aria-label={`Quantity of ${name}`} className="flex items-center overflow-hidden rounded-full border border-line bg-white">
            <button type="button" className={step} disabled={busy} onClick={() => setQuantity(item.quantity - 1)} aria-label={`One fewer: ${name}`}>−</button>
            <span className="min-w-6 text-center" aria-live="polite">{item.quantity}</span>
            <button type="button" className={step} disabled={busy} onClick={() => setQuantity(item.quantity + 1)} aria-label={`One more: ${name}`}>+</button>
          </div>
          <button type="button" className="min-h-10 text-[0.95rem] text-sage underline" disabled={busy} onClick={() => setQuantity(0)} aria-label={`Remove ${name}`}>
            Remove
          </button>
        </div>
        {problem && <p role="alert" className="mt-2 text-[0.95rem] font-semibold">{problem}</p>}
      </div>
    </li>
  );
}

export default function CartLines({ onFollow }: { onFollow?: () => void }) {
  const { cart } = useCart();
  return (
    <ul className="divide-y divide-line">
      {/* Medusa returns items in no fixed order, and the lines shouldn't jump around. */}
      {[...(cart?.items ?? [])].sort((a, b) => a.id.localeCompare(b.id)).map((item) => (
        <Line key={item.id} item={item} currency={cart!.currency_code} onFollow={onFollow} />
      ))}
    </ul>
  );
}

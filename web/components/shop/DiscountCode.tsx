"use client";
import { useState, type FormEvent } from "react";
import { addCode, removeCode } from "@/lib/shop/api";
import { message } from "@/lib/shop/format";
import { useCart } from "./CartProvider";
import { inputClass } from "./Field";

export default function DiscountCode() {
  const { cart, change } = useCart();
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");
  const used = cart?.promotions.filter((promotion) => promotion.code) ?? [];

  async function apply(event: FormEvent) {
    event.preventDefault();
    const wanted = code.trim();
    if (!wanted) return;
    setNote("");
    try {
      const next = await change((id) => addCode(id, wanted));
      // Medusa ignores a code it doesn't know, without an error.
      const worked = next.promotions.some((promotion) => promotion.code.toLowerCase() === wanted.toLowerCase());
      if (worked) setCode("");
      else setNote("That code doesn't work for this cart.");
    } catch (error) {
      setNote(message(error));
    }
  }

  return (
    <div>
      <form onSubmit={apply} className="flex gap-2">
        <label htmlFor="discount" className="sr-only">Discount code</label>
        <input id="discount" value={code} onChange={(event) => setCode(event.target.value)} placeholder="Discount code" autoComplete="off" autoCapitalize="characters" className={`${inputClass} min-w-0 flex-1`} />
        <button type="submit" className="btn-outline">Apply</button>
      </form>
      {note && <p role="alert" className="mt-2 text-[0.95rem] font-semibold">{note}</p>}
      {used.map(({ code: usedCode }) => (
        <p key={usedCode} className="mt-2 text-[0.95rem]">
          Code <strong>{usedCode}</strong> added.{" "}
          <button type="button" className="min-h-10 text-sage underline" onClick={() => change((id) => removeCode(id, usedCode)).catch((error) => setNote(message(error)))}>
            Remove
          </button>
        </p>
      ))}
    </div>
  );
}

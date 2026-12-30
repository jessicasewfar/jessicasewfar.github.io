"use client";
import type { Cart } from "@/lib/shop/api";
import TotalLines from "./TotalLines";

/** The cart's totals, with words in place of amounts that depend on an address. */
export default function CartSummary({ cart }: { cart: Cart }) {
  const ships = cart.items.some((item) => item.requires_shipping);
  const address = Boolean(cart.shipping_address?.postal_code);
  return (
    <TotalLines
      totals={cart}
      shipping={ships && !cart.shipping_methods.length ? "At checkout" : undefined}
      tax={address ? undefined : "At checkout"}
    />
  );
}

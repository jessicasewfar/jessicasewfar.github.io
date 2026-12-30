"use client";
import Link from "next/link";
import CartLines from "./CartLines";
import { useCart } from "./CartProvider";
import CartSummary from "./CartSummary";
import DiscountCode from "./DiscountCode";

export default function CartPage() {
  const { cart, ready, count } = useCart();
  if (!ready) return <p className="mt-8" role="status">Loading your cart…</p>;
  if (!cart || !count) {
    return (
      <>
        <p className="mt-6">Your cart is empty.</p>
        <p className="mt-6"><Link href="/products/" className="btn">See the products</Link></p>
      </>
    );
  }
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <CartLines />
      <aside aria-label="Totals" className="card space-y-5">
        <CartSummary cart={cart} />
        <DiscountCode />
        <Link href="/checkout/" className="btn block text-center">Check out</Link>
        <p className="text-center"><Link href="/products/">Continue shopping</Link></p>
      </aside>
    </div>
  );
}

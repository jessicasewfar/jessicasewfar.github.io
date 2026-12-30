"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import CartLines from "./CartLines";
import { useCart } from "./CartProvider";
import CartSummary from "./CartSummary";

/** Opens from the header, and after something is added. The browser's own dialog keeps the keyboard inside it. */
export default function CartDrawer() {
  const { cart, count, open, setOpen } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  const close = () => setOpen(false);

  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(event) => { if (event.target === dialog.current) close(); }}
      aria-labelledby="cart-title"
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-md bg-cream text-spool backdrop:bg-spool/40"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3">
          <h2 id="cart-title" className="text-2xl">Your cart</h2>
          <button type="button" onClick={close} aria-label="Close cart" className="flex size-11 items-center justify-center rounded-full text-2xl text-sage hover:bg-light-cream">
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5">
          {cart && count > 0 ? <CartLines onFollow={close} /> : <p className="py-8">Your cart is empty.</p>}
        </div>
        <div className="space-y-4 border-t border-line bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          {cart && count > 0 ? (
            <>
              <CartSummary cart={cart} />
              <Link href="/checkout/" onClick={close} className="btn block text-center">Check out</Link>
              <div className="flex justify-between">
                <button type="button" onClick={close} className="min-h-10 text-sage underline">Continue shopping</button>
                <Link href="/cart/" onClick={close} className="py-2">View cart</Link>
              </div>
            </>
          ) : (
            <Link href="/products/" onClick={close} className="btn block text-center">See the products</Link>
          )}
        </div>
      </div>
    </dialog>
  );
}

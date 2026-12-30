"use client";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js/pure";
import { useState, type FormEvent } from "react";
import type { Cart } from "@/lib/shop/api";
import { pageUrl, stripeKey } from "@/lib/shop/config";
import { message, money } from "@/lib/shop/format";

// Loaded on the first payment, not on every page. Card details go straight from Stripe's own frame to Stripe.
let stripe: ReturnType<typeof loadStripe> | undefined;
const getStripe = () => (stripe ??= loadStripe(stripeKey));

function Form({ cart, onPaid }: { cart: Cart; onPaid: () => Promise<void> }) {
  const stripeApi = useStripe();
  const elements = useElements();
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState(false);
  const [problem, setProblem] = useState("");

  async function pay(event: FormEvent) {
    event.preventDefault();
    if (!stripeApi || !elements || busy) return;
    setBusy(true);
    setProblem("");
    try {
      const { error } = await stripeApi.confirmPayment({
        elements,
        // Some banks send the shopper away to approve the payment. They come back here.
        confirmParams: { return_url: pageUrl("/checkout/"), receipt_email: cart.email ?? undefined },
        redirect: "if_required",
      });
      // Already paid, by an earlier try whose answer got lost: carry on to the order.
      if (error && error.payment_intent?.status !== "succeeded") {
        setProblem(error.message ?? "The payment didn't go through. You haven't been charged.");
        return;
      }
      await onPaid();
    } catch (error) {
      setProblem(message(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={pay} className="space-y-5">
      {/* Without Link, which would add bank payments and a sign-up box. */}
      <PaymentElement options={{ wallets: { link: "never" } }} onReady={() => setShown(true)} onLoadError={() => setProblem("The payment form couldn't be loaded. Please try again.")} />
      {problem && <p role="alert" className="font-semibold">{problem}</p>}
      <button type="submit" disabled={!stripeApi || !shown || busy} className="btn w-full disabled:opacity-60">
        {busy ? "Paying…" : `Pay ${money(cart.total, cart.currency_code)}`}
      </button>
    </form>
  );
}

export default function PaymentForm({ secret, cart, onPaid }: { secret: string; cart: Cart; onPaid: () => Promise<void> }) {
  const appearance = { variables: { colorPrimary: "#4d6b42", colorText: "#1e2a18", borderRadius: "8px", fontSizeBase: "16px" } };
  return (
    <Elements key={secret} stripe={getStripe()} options={{ clientSecret: secret, appearance }}>
      <Form cart={cart} onPaid={onPaid} />
    </Elements>
  );
}

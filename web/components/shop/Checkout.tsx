"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import * as shop from "@/lib/shop/api";
import { stripeKey } from "@/lib/shop/config";
import { message, money, variantName } from "@/lib/shop/format";
import { rememberOrder } from "@/lib/shop/last-order";
import { provinceLabel } from "@/lib/shop/us-states";
import AddressFields, { readAddress } from "./AddressFields";
import { useCart } from "./CartProvider";
import CartSummary from "./CartSummary";
import DiscountCode from "./DiscountCode";
import Field from "./Field";
import PaymentForm from "./PaymentForm";
import { useLoad } from "./useLoad";

type Step = "details" | "shipping" | "payment";

function Section({ title, children, done, onChange }: { title: string; children?: ReactNode; done?: ReactNode; onChange?: () => void }) {
  return (
    <section className="card">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl">{title}</h2>
        {onChange && <button type="button" onClick={onChange} aria-label={`Change: ${title}`} className="min-h-10 text-sage underline">Change</button>}
      </div>
      {children ? <div className="mt-4">{children}</div> : done && <div className="mt-2 text-tagline">{done}</div>}
    </section>
  );
}

function Details({ cart, region, ships, onDone }: { cart: shop.Cart; region: shop.Region; ships: boolean; onDone: () => void }) {
  const { change } = useCart();
  const [same, setSame] = useState(true);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setProblem("");
    try {
      const billing = readAddress(form, ships && same ? "shipping" : "billing");
      await change((id) =>
        shop.updateCart(id, {
          email: String(form.get("email")).trim(),
          // Tax depends on this address even when nothing is mailed.
          shipping_address: ships ? readAddress(form, "shipping") : billing,
          billing_address: billing,
        }),
      );
      onDone();
    } catch (error) {
      setProblem(message(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={cart.email ?? ""} />
      {ships && (
        <fieldset>
          <legend className="mb-3 text-xl font-heading font-semibold">Ship to</legend>
          <AddressFields group="shipping" saved={cart.shipping_address} region={region} />
          <label className="mt-4 flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={same} onChange={(event) => setSame(event.target.checked)} className="size-5 accent-sage" />
            My billing address is the same
          </label>
        </fieldset>
      )}
      {(!ships || !same) && (
        <fieldset>
          <legend className="mb-3 text-xl font-heading font-semibold">Billing address</legend>
          <AddressFields group="billing" saved={cart.billing_address} region={region} />
        </fieldset>
      )}
      {problem && <p role="alert" className="font-semibold">{problem}</p>}
      <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60 sm:w-auto">{busy ? "Saving…" : "Continue"}</button>
    </form>
  );
}

function Shipping({ cart, onDone }: { cart: shop.Cart; onDone: () => void }) {
  const { change } = useCart();
  const { data: options, error, loading } = useLoad(`shipping|${cart.id}`, () => shop.getShippingOptions(cart.id));
  const [picked, setPicked] = useState(cart.shipping_methods[0]?.shipping_option_id ?? "");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  if (loading) return <p role="status">Finding the ways to ship…</p>;
  if (error) return <p role="alert">{error}</p>;
  const usable = options?.filter((option) => !option.insufficient_inventory) ?? [];
  if (!usable.length) return <p role="alert">Sorry, there&apos;s no way to ship this order to that address yet.</p>;
  const choice = usable.some((option) => option.id === picked) ? picked : usable[0].id;

  async function save(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setProblem("");
    try {
      await change((id) => shop.setShipping(id, choice));
      onDone();
    } catch (failure) {
      setProblem(message(failure));
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={save} className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="sr-only">Shipping method</legend>
        {usable.map((option) => (
          <label key={option.id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border-2 border-line px-4 py-2 has-checked:border-sage">
            <input type="radio" name="shipping" value={option.id} checked={option.id === choice} onChange={() => setPicked(option.id)} className="size-5 accent-sage" />
            <span className="flex-1">
              {option.name}
              {option.type?.description && <span className="block text-[0.95rem] text-tagline">{option.type.description}</span>}
            </span>
            <span className="font-semibold">{option.amount ? money(option.amount, cart.currency_code) : "Free"}</span>
          </label>
        ))}
      </fieldset>
      {problem && <p role="alert" className="font-semibold">{problem}</p>}
      <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60 sm:w-auto">{busy ? "Saving…" : "Continue"}</button>
    </form>
  );
}

function Payment({ cart, onPaid }: { cart: shop.Cart; onPaid: () => Promise<void> }) {
  // A new total needs a new payment, so Stripe never charges an old amount.
  const { data: secret, error, loading } = useLoad(`pay|${cart.id}|${cart.total}`, async () =>
    stripeKey && (await shop.canPayWithStripe(cart.region_id)) ? shop.startPayment(cart.id) : null,
  );
  if (loading) return <p role="status">Getting the payment form…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!secret) {
    return (
      <p role="alert">
        <strong>Paying online isn&apos;t switched on yet.</strong> Nothing has been ordered or charged, and your cart is saved.
      </p>
    );
  }
  return <PaymentForm secret={secret} cart={cart} onPaid={onPaid} />;
}

export default function Checkout() {
  const router = useRouter();
  const { cart, ready, count, forget } = useCart();
  const region = useLoad("region", shop.getRegion);
  const [step, setStep] = useState<Step>("details");
  const [placing, setPlacing] = useState(false);
  const [problem, setProblem] = useState("");
  const returned = useRef(false);

  const finish = useCallback(async () => {
    if (!cart) return;
    setPlacing(true);
    try {
      const order = await shop.placeOrder(cart.id);
      rememberOrder(order.id, order.email);
      router.push(`/order/?id=${encodeURIComponent(order.id)}`);
      forget();
    } catch (error) {
      setPlacing(false);
      throw error;
    }
  }, [cart, forget, router]);

  // Back from a bank's approval page. The address says how it went, but only Medusa's own check with Stripe counts.
  useEffect(() => {
    if (!cart || returned.current) return;
    returned.current = true;
    if (!new URLSearchParams(window.location.search).has("payment_intent")) return;
    window.history.replaceState(null, "", window.location.pathname);
    Promise.resolve().then(finish).catch((error) => {
      setProblem(message(error));
      setStep("payment");
    });
  }, [cart, finish]);

  if (placing) return <p className="mt-8 text-xl" role="status">Placing your order…</p>;
  if (!ready || region.loading) return <p className="mt-8" role="status">Loading…</p>;
  if (region.error || !region.data) return <p className="mt-8" role="alert">{region.error}</p>;
  if (!cart || !count) {
    return (
      <>
        <p className="mt-6">Your cart is empty, so there&apos;s nothing to check out.</p>
        <p className="mt-6"><Link href="/products/" className="btn">See the products</Link></p>
      </>
    );
  }

  const ships = cart.items.some((item) => item.requires_shipping);
  // The cart can change in the drawer. Then go back to the first thing that's missing.
  const missing: Step | null = !cart.email || !cart.billing_address?.address_1 ? "details" : ships && !cart.shipping_methods.length ? "shipping" : null;
  const order: Step[] = ["details", "shipping", "payment"];
  const current = missing && order.indexOf(missing) < order.indexOf(step) ? missing : step;
  const to = cart.shipping_address;

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="space-y-5">
        {problem && <p role="alert" className="card font-semibold">{problem}</p>}
        <Section
          title="Your details"
          onChange={current === "details" ? undefined : () => setStep("details")}
          done={
            <>
              {cart.email}
              <br />
              {to?.first_name} {to?.last_name}, {to?.address_1}, {to?.city} {provinceLabel(to?.province)} {to?.postal_code}
            </>
          }
        >
          {current === "details" && <Details cart={cart} region={region.data} ships={ships} onDone={() => setStep(ships ? "shipping" : "payment")} />}
        </Section>
        {ships && (
          <Section title="Shipping" onChange={current === "payment" ? () => setStep("shipping") : undefined} done={cart.shipping_methods[0]?.name}>
            {current === "shipping" && <Shipping cart={cart} onDone={() => setStep("payment")} />}
          </Section>
        )}
        <Section title="Payment">{current === "payment" && <Payment cart={cart} onPaid={finish} />}</Section>
      </div>
      <aside aria-label="Your order" className="card space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl">Your order</h2>
          <Link href="/cart/">Edit cart</Link>
        </div>
        <ul className="space-y-2">
          {cart.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <span>{item.quantity} × {[item.product_title, variantName(item.variant_title)].filter(Boolean).join(", ")}</span>
              <span>{money(item.subtotal, cart.currency_code)}</span>
            </li>
          ))}
        </ul>
        <CartSummary cart={cart} />
        <DiscountCode />
      </aside>
    </div>
  );
}

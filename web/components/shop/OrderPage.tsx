"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { downloadUrl, getDownloads, getOrder, type Download, type Order } from "@/lib/shop/api";
import { message, money, variantName } from "@/lib/shop/format";
import { emailFor } from "@/lib/shop/last-order";
import { provinceLabel } from "@/lib/shop/us-states";
import Field from "./Field";
import TotalLines from "./TotalLines";

const isPaid = (order: Order) => ["captured", "partially_refunded"].includes(order.payment_status);

function Downloads({ order }: { order: Order }) {
  const [files, setFiles] = useState<Download[] | null>(null);
  const [problem, setProblem] = useState("");
  const [known] = useState(() => emailFor(order.id));

  useEffect(() => {
    if (known) getDownloads(order.id, known).then((answer) => setFiles(answer.downloads), (error) => setProblem(message(error)));
  }, [known, order.id]);

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProblem("");
    getDownloads(order.id, String(new FormData(event.currentTarget).get("email")).trim()).then(
      (answer) => setFiles(answer.downloads),
      (error) => setProblem(message(error)),
    );
  }

  return (
    <section aria-labelledby="downloads" className="card mt-8 max-w-2xl">
      <h2 id="downloads" className="text-2xl">Your downloads</h2>
      {files ? (
        <>
          <ul className="mt-4 space-y-3">
            {files.map((file) => <li key={file.id}><a href={downloadUrl(file)} className="btn">Download {file.name}</a></li>)}
          </ul>
          <p className="mt-4 text-[0.95rem] text-tagline">
            Save the files somewhere safe. The links stop working after a few minutes; open this page again for new ones, and keep its
            address if you may need it later.
          </p>
        </>
      ) : known && !problem ? (
        <p className="mt-4" role="status">Getting your files…</p>
      ) : (
        <form onSubmit={ask} className="mt-4 max-w-sm space-y-4">
          <Field label="The email you ordered with" name="email" type="email" autoComplete="email" />
          <button type="submit" className="btn">Show my files</button>
        </form>
      )}
      {problem && <p role="alert" className="mt-4 font-semibold">{problem}</p>}
    </section>
  );
}

export default function OrderPage() {
  const id = useSearchParams().get("id") ?? "";
  const [order, setOrder] = useState<Order | null>(null);
  const [problem, setProblem] = useState("");
  const [tries, setTries] = useState(0);

  // Asks again for a minute while the payment is being confirmed.
  useEffect(() => {
    if (!id || (order && (isPaid(order) || tries > 12))) return;
    const timer = setTimeout(
      () => getOrder(id).then((found) => { setOrder(found); setTries((n) => n + 1); }, (error) => setProblem(message(error))),
      tries ? 5000 : 0,
    );
    return () => clearTimeout(timer);
  }, [id, order, tries]);

  if (!id || problem) {
    return (
      <>
        <h1 className="text-4xl">Your order</h1>
        <p className="mt-4" role="alert">{problem ? "We couldn't find that order." : "Open this page from the link you got after ordering."}</p>
      </>
    );
  }
  if (!order) return <p role="status">Loading your order…</p>;

  const canceled = order.status === "canceled";
  const refunded = order.payment_status === "refunded";
  const to = order.shipping_methods.length ? order.shipping_address : null;
  return (
    <>
      <h1 className="text-4xl">{canceled ? "This order was canceled" : isPaid(order) ? "Thank you!" : `Order ${order.display_id}`}</h1>
      <p className="mt-4 text-xl text-tagline" role="status">
        {canceled || refunded
          ? refunded ? "Your money has been sent back." : ""
          : isPaid(order)
            ? `Order ${order.display_id} is paid. A copy of your order is on this page.`
            : "We have your order, and we're waiting for the payment to be confirmed. Nothing is sent before that."}
      </p>
      {isPaid(order) && !canceled && order.items.some((item) => !item.requires_shipping) && <Downloads order={order} />}
      <section aria-labelledby="summary" className="card mt-8 max-w-2xl">
        <h2 id="summary" className="text-2xl">What you ordered</h2>
        <ul className="my-4 divide-y divide-line">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 py-2">
              <span>{item.quantity} × {[item.product_title, variantName(item.variant_title)].filter(Boolean).join(", ")}</span>
              <span>{money(item.subtotal, order.currency_code)}</span>
            </li>
          ))}
        </ul>
        <TotalLines totals={order} />
        {to?.address_1 && (
          <p className="mt-6">
            <strong>Shipping to</strong> ({order.shipping_methods[0].name})<br />
            {to.first_name} {to.last_name}<br />
            {[to.address_1, to.address_2].filter(Boolean).join(", ")}<br />
            {to.city} {provinceLabel(to.province)} {to.postal_code}
          </p>
        )}
      </section>
      <p className="mt-8"><Link href="/products/" className="btn-outline">Back to the products</Link></p>
    </>
  );
}

"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProducts, type Product } from "@/lib/shop/api";
import { isDownload, message, money, stockOf, variantName } from "@/lib/shop/format";
import { useCart } from "./CartProvider";
import ProductCard, { gridClass } from "./ProductCard";
import ProductImage from "./ProductImage";
import { inputClass } from "./Field";
import { useLoad } from "./useLoad";

function Buy({ product }: { product: Product }) {
  const { add } = useCart();
  // Starts on the first one that can be bought.
  const first = product.variants.find((variant) => stockOf(variant) > 0) ?? product.variants[0];
  const [choice, setChoice] = useState<Record<string, string>>(() =>
    Object.fromEntries((first?.options ?? []).map((option) => [option.option_id, option.value])),
  );
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const matching = (wanted: Record<string, string>) =>
    product.variants.find((variant) => variant.options.every((option) => wanted[option.option_id] === option.value));
  const variant = matching(choice);
  const stock = variant ? stockOf(variant) : 0;
  const price = variant?.calculated_price;
  const real = product.options.filter((option) => option.values.length > 1 || variantName(option.values[0]?.value ?? ""));

  async function addToCart() {
    if (!variant) return;
    setBusy(true);
    setProblem("");
    try {
      await add(variant.id, quantity);
    } catch (error) {
      setProblem(/inventory/i.test(message(error)) ? "There aren't that many left. Your cart may already have some." : message(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 space-y-5">
      <p className="text-2xl font-semibold" aria-live="polite">
        {price ? money(price.calculated_amount, price.currency_code) : "Not for sale right now"}
        {price && price.original_amount > price.calculated_amount && (
          <s className="ml-3 text-lg font-normal text-tagline">{money(price.original_amount, price.currency_code)}</s>
        )}
      </p>
      {real.map((option) => (
        <fieldset key={option.id}>
          <legend className="mb-2 font-semibold">{option.title}</legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map(({ id, value }) => {
              const other = matching({ ...choice, [option.id]: value });
              const gone = !other || stockOf(other) < 1;
              return (
                <label key={id} className={`flex min-h-11 cursor-pointer items-center rounded-full border-2 px-4 has-checked:border-sage has-checked:bg-white has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-sage ${gone ? "border-line text-tagline line-through" : "border-line"}`}>
                  <input type="radio" name={option.id} value={value} checked={choice[option.id] === value} onChange={() => { setChoice({ ...choice, [option.id]: value }); setQuantity(1); setProblem(""); }} className="sr-only" />
                  {value}
                  {gone && <span className="sr-only"> (sold out)</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="flex flex-wrap items-end gap-3">
        {stock > 0 && price && (
          <label className="block w-24">
            <span className="mb-1 block text-[0.95rem]">Quantity</span>
            <select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className={inputClass}>
              {Array.from({ length: Math.min(stock, 10) }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
            </select>
          </label>
        )}
        <button type="button" onClick={addToCart} disabled={busy || stock < 1 || !price} className="btn min-h-11 flex-1 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none">
          {!price ? "Not available" : stock < 1 ? "Sold out" : busy ? "Adding…" : "Add to cart"}
        </button>
      </div>
      {problem && <p role="alert" className="font-semibold">{problem}</p>}
      <p className="text-[0.95rem] text-tagline">
        {isDownload(product)
          ? "This is a file to download. You get it as soon as your payment is confirmed; nothing is mailed."
          : stock > 0 && stock <= 5
            ? `Only ${stock} left.`
            : stock > 0
              ? "In stock."
              : ""}
        {variant?.sku && <span className="block">Item {variant.sku}</span>}
      </p>
    </div>
  );
}

function Related({ product }: { product: Product }) {
  const category = product.categories?.[0];
  const { data } = useLoad(`related|${product.id}`, async () =>
    category ? (await getProducts({ category: category.id, limit: 5 })).products : [],
  );
  const others = data?.filter((item) => item.id !== product.id).slice(0, 4) ?? [];
  if (!others.length) return null;
  return (
    <section aria-labelledby="related" className="mt-14">
      <h2 id="related" className="text-3xl">You might also like</h2>
      <ul className={`mt-6 ${gridClass}`}>{others.map((item) => <ProductCard key={item.id} product={item} />)}</ul>
    </section>
  );
}

function Pictures({ product }: { product: Product }) {
  const urls = [...new Set([product.thumbnail, ...product.images.map((image) => image.url)])].filter((url): url is string => Boolean(url));
  const [shown, setShown] = useState(urls[0]);
  return (
    <div>
      <ProductImage src={shown} alt={product.title} className="aspect-square w-full rounded-xl border border-line" />
      {urls.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {urls.map((url, i) => (
            <li key={url}>
              <button type="button" onClick={() => setShown(url)} aria-label={`Picture ${i + 1} of ${urls.length}`} aria-pressed={url === shown} className="block rounded-lg border-2 border-line aria-pressed:border-sage">
                <ProductImage src={url} alt="" className="size-16 rounded-md" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ProductDetail() {
  const handle = useSearchParams().get("name") ?? "";
  const { data: product, error, loading } = useLoad(`item|${handle}`, async () =>
    handle ? (await getProducts({ handle, limit: 1 })).products[0] : undefined,
  );
  const title = product?.title;
  useEffect(() => {
    // One exported page serves every product, so its title can only be set here.
    if (title) document.title = `${title} | Jessica Sew Far`;
  }, [title]);

  if (loading) return <p role="status">Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!product) {
    return (
      <>
        <h1 className="text-4xl">That product isn&apos;t here</h1>
        <p className="mt-4">It may have sold out for good. <Link href="/products/">See all products</Link>.</p>
      </>
    );
  }
  const category = product.categories?.[0];
  return (
    <>
      <p className="mb-6">
        <Link href="/products/">Products</Link>
        {category && <> / <Link href={`/products/?category=${encodeURIComponent(category.handle)}`}>{category.name}</Link></>}
      </p>
      <article className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Pictures key={product.id} product={product} />
        <div>
          <h1 className="text-4xl">{product.title}</h1>
          <Buy key={product.id} product={product} />
          {product.description && <div className="mt-8 whitespace-pre-line border-t-2 border-dashed border-thread pt-6">{product.description}</div>}
        </div>
      </article>
      <Related key={product.id} product={product} />
    </>
  );
}

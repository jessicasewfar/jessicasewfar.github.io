"use client";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/shop/api";
import ProductCard, { gridClass } from "./ProductCard";
import { useLoad } from "./useLoad";

/** Only categories that have something in them, so new ones can be prepared in the admin unseen. */
async function load() {
  const [categories, newest] = await Promise.all([getCategories(), getProducts({ limit: 4 })]);
  const counts = await Promise.all(categories.map((category) => getProducts({ category: category.id, limit: 1 })));
  return { categories: categories.filter((_, i) => counts[i].count > 0), newest: newest.products };
}

export default function ShopFront() {
  const { data, error, loading } = useLoad("front", load);
  if (loading) return <p className="mt-8" role="status">Loading the shop…</p>;
  if (error || !data) return <p className="mt-8" role="alert">{error}</p>;
  if (!data.newest.length) return <p className="mt-8">The first products are on their way.</p>;
  return (
    <>
      {data.categories.length > 0 && (
        <section aria-labelledby="kinds" className="mt-10">
          <h2 id="kinds" className="text-3xl">What are you looking for?</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.categories.map((category) => (
              <li key={category.id} className="card relative border-t-4 border-t-thread [border-top-style:dashed]">
                <h3 className="text-xl">
                  <Link href={`/products/?category=${encodeURIComponent(category.handle)}`} className="after:absolute after:inset-0">{category.name}</Link>
                </h3>
                {category.description && <p className="mt-2">{category.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="products" className="mt-14">
        <h2 id="products" className="text-3xl">From the shop</h2>
        <ul className={`mt-6 ${gridClass}`}>
          {data.newest.map((product) => <ProductCard key={product.id} product={product} />)}
        </ul>
        <p className="mt-6"><Link href="/products/" className="btn-outline">See all products</Link></p>
      </section>
    </>
  );
}

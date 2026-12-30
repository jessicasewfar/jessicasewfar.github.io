"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { getCategories, getProducts, PAGE_SIZE } from "@/lib/shop/api";
import { inputClass } from "./Field";
import ProductCard, { gridClass } from "./ProductCard";
import { useLoad } from "./useLoad";

const listUrl = (filter: { category?: string; search?: string; page?: number }) => {
  const query = new URLSearchParams();
  if (filter.category) query.set("category", filter.category);
  if (filter.search) query.set("search", filter.search);
  if (filter.page) query.set("page", String(filter.page + 1));
  return query.size ? `/products/?${query}` : "/products/";
};

export default function ProductList() {
  const router = useRouter();
  const params = useSearchParams();
  const category = params.get("category") ?? "";
  const search = params.get("search") ?? "";
  const page = Math.max(0, (Number.parseInt(params.get("page") ?? "1", 10) || 1) - 1);

  const categories = useLoad("categories", getCategories);
  const chosen = categories.data?.find((item) => item.handle === category);
  const waiting = Boolean(category) && categories.loading;
  const list = useLoad(waiting ? "" : `${category}|${search}|${page}`, async () => {
    if (waiting) return null;
    if (category && !chosen) return { products: [], count: 0 };
    return getProducts({ category: chosen?.id, search, page });
  });
  const pages = Math.ceil((list.data?.count ?? 0) / PAGE_SIZE);

  function find(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(listUrl({ category, search: String(new FormData(event.currentTarget).get("search") ?? "").trim() }));
  }
  const chip = (current: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 no-underline ring-2 ring-inset ring-sage ${current ? "bg-sage text-white" : "text-sage hover:bg-light-cream"}`;

  return (
    <>
      <form onSubmit={find} role="search" className="mt-6 flex max-w-md gap-2">
        <label htmlFor="search" className="sr-only">Search the products</label>
        <input key={search} id="search" name="search" type="search" defaultValue={search} placeholder="Search the products" className={inputClass} />
        <button type="submit" className="btn-outline">Search</button>
      </form>
      {categories.data && categories.data.length > 0 && (
        <nav aria-label="Categories" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            <li><Link href={listUrl({ search })} aria-current={category ? undefined : "true"} className={chip(!category)}>All</Link></li>
            {categories.data.map((item) => (
              <li key={item.id}>
                <Link href={listUrl({ category: item.handle, search })} aria-current={item.handle === category ? "true" : undefined} className={chip(item.handle === category)}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {list.loading || waiting ? (
        <p className="mt-8" role="status">Loading the products…</p>
      ) : list.error ? (
        <p className="mt-8" role="alert">{list.error}</p>
      ) : !list.data?.products.length ? (
        <p className="mt-8">Nothing here matches. <Link href="/products/">See all products</Link>.</p>
      ) : (
        <>
          <ul className={`mt-8 ${gridClass}`}>
            {list.data.products.map((product) => <ProductCard key={product.id} product={product} />)}
          </ul>
          {pages > 1 && (
            <nav aria-label="Pages" className="mt-8 flex items-center gap-4">
              {page > 0 && <Link href={listUrl({ category, search, page: page - 1 })} className="btn-outline">Previous</Link>}
              <span>Page {page + 1} of {pages}</span>
              {page + 1 < pages && <Link href={listUrl({ category, search, page: page + 1 })} className="btn-outline">Next</Link>}
            </nav>
          )}
        </>
      )}
    </>
  );
}

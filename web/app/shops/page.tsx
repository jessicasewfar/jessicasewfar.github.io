import type { Metadata } from "next";
import Link from "next/link";
import { getShops } from "@/lib/content";

export const metadata: Metadata = {
  title: "Shops",
  description: "Fabric stores, notions shops and makers featured on the site.",
};

export default function Shops() {
  const shops = getShops();
  return (
    <>
      <h1 className="text-4xl">Shops I love</h1>
      <p className="mt-4 text-xl text-tagline">Fabric stores, notions shops and makers I&apos;ve found along the way.</p>
      {shops.length ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shops.map((s) => (
            <li key={s.slug} className="card">
              <h2 className="text-xl"><Link href={`/shops/${s.slug}/`}>{s.title}</Link></h2>
              {s.location && <p className="text-tagline">{s.location}</p>}
              {s.summary && <p className="mt-2">{s.summary}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6">The first shop features are on their way.</p>
      )}
    </>
  );
}

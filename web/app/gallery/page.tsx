import type { Metadata } from "next";
import Link from "next/link";
import { getGalleries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of finished projects and works in progress.",
};

export default function GalleryIndex() {
  const galleries = getGalleries();
  return (
    <>
      <h1 className="text-4xl">Gallery</h1>
      <p className="mt-4 text-xl text-tagline">Finished projects and works in progress.</p>
      {galleries.length ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.map((g) => (
            <li key={g.slug} className="card">
              {g.photos[0] && (
                <Link href={`/gallery/${g.slug}/`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.photos[0].image} alt="" loading="lazy" className="mb-3 aspect-[3/2] w-full rounded-xl object-cover" />
                </Link>
              )}
              <h2 className="text-xl"><Link href={`/gallery/${g.slug}/`}>{g.title}</Link></h2>
              {g.description && <p className="mt-2">{g.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6">The first photos are on their way.</p>
      )}
    </>
  );
}

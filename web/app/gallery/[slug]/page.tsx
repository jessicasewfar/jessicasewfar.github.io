import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { DraftBadge } from "@/components/PostList";
import { getGalleries, isoDate, readableDate } from "@/lib/content";

export const dynamicParams = false;
// See shops/[slug]: a placeholder keeps the export valid while there are no galleries.
export const generateStaticParams = () => {
  const galleries = getGalleries();
  return galleries.length ? galleries.map((g) => ({ slug: g.slug })) : [{ slug: "__none__" }];
};

const find = (slug: string) => getGalleries().find((g) => g.slug === slug);

export async function generateMetadata({ params }: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const g = find((await params).slug);
  return g ? { title: g.title, description: g.description } : {};
}

export default async function GalleryPage({ params }: PageProps<"/gallery/[slug]">) {
  const g = find((await params).slug);
  if (!g) notFound();
  return (
    <article>
      {g.draft && <DraftBadge />}
      <h1 className="mt-2 text-4xl">{g.title}</h1>
      <p className="mt-2 text-tagline"><time dateTime={isoDate(g.date)}>{readableDate(g.date)}</time></p>
      {g.body.trim() && <Markdown source={g.body} className="prose mt-6" />}
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {g.photos.map((p) => (
          <li key={p.image}>
            <figure>
              <a href={p.image}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.alt} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
              </a>
              {p.caption && <figcaption className="mt-1.5 text-sm">{p.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Disclosure from "@/components/Disclosure";
import Markdown from "@/components/Markdown";
import { DraftBadge } from "@/components/PostList";
import Video from "@/components/Video";
import { getPosts, isoDate, readableDate, shopsByRef, slugify } from "@/lib/content";
import { youtubeId } from "@/lib/youtube";

// Only posts that exist at build time become pages (required for a static export).
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

const find = (slug: string) => getPosts().find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/tips/[slug]">): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/tips/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      ...(post.image && { images: [{ url: post.image, alt: post.imageAlt }] }),
    },
  };
}

export default async function PostPage({ params }: PageProps<"/tips/[slug]">) {
  const post = find((await params).slug);
  if (!post) notFound();
  const yt = youtubeId(post.video);
  const shops = shopsByRef(post.shops);
  return (
    <article className="max-w-2xl">
      {post.draft && <DraftBadge />}
      <h1 className="mt-2 text-4xl">{post.title}</h1>
      <p className="mt-2 text-[0.95rem] text-tagline">
        <time dateTime={isoDate(post.date)}>{readableDate(post.date)}</time>
        {post.tags.length > 0 && " · "}
        {post.tags.map((t, i) => (
          <span key={t}>
            <Link href={`/tips/tag/${slugify(t)}/`}>{t}</Link>
            {i < post.tags.length - 1 && ", "}
          </span>
        ))}
      </p>
      {post.affiliate && <Disclosure />}
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt={post.imageAlt ?? ""} width={1200} height={800} className="my-6 rounded-xl" />
      )}
      {yt && <Video id={yt} title={post.title} />}
      <Markdown source={post.body} className="prose mt-6" />
      {shops.length > 0 && (
        <section className="mt-10" aria-labelledby="featured-shops-heading">
          <h2 id="featured-shops-heading" className="text-2xl">Shops in this post</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {shops.map((s) => (
              <li key={s.slug} className="card">
                <h3 className="text-lg"><Link href={`/shops/${s.slug}/`}>{s.title}</Link></h3>
                {s.location && <p className="text-tagline">{s.location}</p>}
                {s.summary && <p className="mt-1">{s.summary}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

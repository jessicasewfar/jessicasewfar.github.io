import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Disclosure from "@/components/Disclosure";
import Markdown from "@/components/Markdown";
import PostList, { DraftBadge } from "@/components/PostList";
import { getShops, postsFeaturingShop } from "@/lib/content";

export const dynamicParams = false;
// A static export needs at least one param; with no published shops the
// placeholder renders the 404 page and nothing else is generated.
export const generateStaticParams = () => {
  const shops = getShops();
  return shops.length ? shops.map((s) => ({ slug: s.slug })) : [{ slug: "__none__" }];
};

const find = (slug: string) => getShops().find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/shops/[slug]">): Promise<Metadata> {
  const shop = find((await params).slug);
  return shop ? { title: shop.title, description: shop.summary } : {};
}

export default async function ShopPage({ params }: PageProps<"/shops/[slug]">) {
  const shop = find((await params).slug);
  if (!shop) notFound();
  const related = postsFeaturingShop(shop.slug);
  return (
    <article className="max-w-2xl">
      {shop.draft && <DraftBadge />}
      <h1 className="mt-2 text-4xl">{shop.title}</h1>
      <p className="mt-2 text-tagline">
        {shop.location}
        {shop.location && shop.website && " · "}
        {shop.website && (
          <a href={shop.website} target="_blank" rel={`noopener${shop.affiliate ? " sponsored nofollow" : ""}`}>
            Visit the shop
          </a>
        )}
      </p>
      {shop.affiliate && <Disclosure />}
      {shop.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shop.image} alt={shop.imageAlt ?? ""} width={1200} height={800} className="my-6 rounded-xl" />
      )}
      <Markdown source={shop.body} className="prose mt-6" />
      {related.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl">Featured in</h2>
          <div className="mt-2"><PostList posts={related} /></div>
        </>
      )}
    </article>
  );
}

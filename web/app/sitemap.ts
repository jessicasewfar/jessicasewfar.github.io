import type { MetadataRoute } from "next";
import { getGalleries, getPosts, getShops, getTopics, slugify } from "@/lib/content";
import { shopIsOn } from "@/lib/shop/config";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// The brand guide is noindex and left out on purpose.
const PAGES = ["/", "/tips/", "/journey-quilt/", "/gallery/", "/shops/", "/about/", "/find-me/", "/contact/", "/privacy/", "/disclosure/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: absoluteUrl(p) })),
    ...(shopIsOn ? ["/shop/", "/products/"] : []).map((p) => ({ url: absoluteUrl(p) })),
    ...getPosts().map((p) => ({ url: absoluteUrl(`/tips/${p.slug}/`), lastModified: p.date })),
    ...getTopics().map((t) => ({ url: absoluteUrl(`/tips/tag/${slugify(t)}/`) })),
    ...getShops().map((s) => ({ url: absoluteUrl(`/shops/${s.slug}/`) })),
    ...getGalleries().map((g) => ({ url: absoluteUrl(`/gallery/${g.slug}/`), lastModified: g.date })),
  ];
}

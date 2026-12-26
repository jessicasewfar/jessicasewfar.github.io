// Markdown content shared with the Eleventy site and Pages CMS:
// src/posts, src/shops, src/galleries and src/pages. Nothing here is copied;
// both builds read the same files, so Jessica keeps editing in one place.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { SRC } from "./site";

// `npm run dev` shows drafts; `npm run build` leaves them out (same as Eleventy).
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";
// Tags used for Eleventy collections, not shown to readers as topics.
const SYSTEM_TAGS = new Set(["posts", "shops", "galleries", "all"]);
const DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})-/;

type Entry<T> = T & { slug: string; date: Date; draft: boolean; body: string };

export type Post = Entry<{
  title: string;
  description?: string;
  tags: string[];
  shops: string[];
  affiliate: boolean;
  image?: string;
  imageAlt?: string;
  video?: string;
}>;
export type Shop = Entry<{
  title: string;
  summary?: string;
  location?: string;
  website?: string;
  affiliate: boolean;
  image?: string;
  imageAlt?: string;
}>;
export type Photo = { image: string; alt: string; caption?: string };
export type Gallery = Entry<{ title: string; description?: string; photos: Photo[] }>;

/** Same rules as Eleventy's slugify filter for the tags we use. */
export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Pages CMS stores references as "src/shops/name.md"; posts may also use the bare slug. */
const refSlug = (ref: string) => String(ref).split("/").pop()!.replace(/\.md$/, "");

function readCollection(dir: string): Entry<Record<string, unknown>>[] {
  const full = join(SRC, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(readFileSync(join(full, file), "utf8"));
      const base = file.replace(/\.md$/, "");
      const dated = base.match(DATE_PREFIX);
      // Like Eleventy: the slug drops a leading date, and the date comes from
      // front matter, then the file name.
      const date = data.date ? new Date(data.date) : dated ? new Date(`${dated[1]}T00:00:00Z`) : new Date(0);
      return { ...data, slug: base.replace(DATE_PREFIX, ""), date, draft: Boolean(data.draft), body: content };
    })
    .filter((e) => SHOW_DRAFTS || !e.draft);
}

export function getPosts(): Post[] {
  return readCollection("posts")
    .map((e) => ({
      ...e,
      title: String(e.title ?? e.slug),
      tags: ((e.tags as string[]) ?? []).filter((t) => !SYSTEM_TAGS.has(t)),
      shops: ((e.shops as string[]) ?? []).map(refSlug),
      affiliate: Boolean(e.affiliate),
    }) as Post)
    .sort((a, b) => b.date.getTime() - a.date.getTime()); // newest first
}

export function getShops(): Shop[] {
  return readCollection("shops")
    .map((e) => ({ ...e, title: String(e.title ?? e.slug), affiliate: Boolean(e.affiliate) }) as Shop)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getGalleries(): Gallery[] {
  return readCollection("galleries")
    .map((e) => ({ ...e, title: String(e.title ?? e.slug), photos: (e.photos as Photo[]) ?? [] }) as Gallery)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getTopics(): string[] {
  return [...new Set(getPosts().flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b));
}

export const postsWithTag = (tag: string) => getPosts().filter((p) => p.tags.includes(tag));
export const postsFeaturingShop = (slug: string) => getPosts().filter((p) => p.shops.includes(slug));
export const shopsByRef = (refs: string[]) =>
  refs.map((r) => getShops().find((s) => s.slug === r)).filter((s): s is Shop => Boolean(s));

/** A plain Markdown page from src/pages (about, privacy, disclosure). */
export function getPage(name: string): { title: string; description?: string; body: string } {
  const { data, content } = matter(readFileSync(join(SRC, "pages", `${name}.md`), "utf8"));
  return { title: String(data.title), description: data.description, body: content };
}

const dateFmt = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
export const readableDate = (d: Date) => dateFmt.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

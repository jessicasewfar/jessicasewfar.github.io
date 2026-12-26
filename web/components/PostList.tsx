import Link from "next/link";
import { isoDate, readableDate, type Post } from "@/lib/content";

export default function PostList({ posts, empty = "No tips yet." }: { posts: Post[]; empty?: string }) {
  if (!posts.length) return <p>{empty}</p>;
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.slug} className="border-b border-line py-3">
          <Link href={`/tips/${p.slug}/`}>{p.title}</Link>{" "}
          <time className="text-tagline" dateTime={isoDate(p.date)}>
            {readableDate(p.date)}
          </time>
          {p.draft && <DraftBadge />}
        </li>
      ))}
    </ul>
  );
}

export function DraftBadge() {
  return (
    <span className="ml-2 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-sm font-semibold text-amber-900">
      Draft: not on the live site
    </span>
  );
}

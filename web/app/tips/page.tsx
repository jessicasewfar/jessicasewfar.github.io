import type { Metadata } from "next";
import Link from "next/link";
import PostList from "@/components/PostList";
import { getPosts, getTopics, slugify } from "@/lib/content";

export const metadata: Metadata = {
  title: "Quilting tips",
  description: "Every quilting tip and trick on the site, newest first.",
};

export default function Tips() {
  const topics = getTopics();
  return (
    <>
      <h1 className="text-4xl">Quilting tips</h1>
      {topics.length > 0 && (
        <p className="mt-4">
          Browse by topic:{" "}
          {topics.map((t, i) => (
            <span key={t}>
              <Link href={`/tips/tag/${slugify(t)}/`}>{t}</Link>
              {i < topics.length - 1 && " · "}
            </span>
          ))}
        </p>
      )}
      <div className="mt-6 max-w-2xl"><PostList posts={getPosts()} /></div>
    </>
  );
}

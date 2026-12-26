import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostList from "@/components/PostList";
import { getTopics, postsWithTag, slugify } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => getTopics().map((t) => ({ topic: slugify(t) }));

const find = (slug: string) => getTopics().find((t) => slugify(t) === slug);

export async function generateMetadata({ params }: PageProps<"/tips/tag/[topic]">): Promise<Metadata> {
  const topic = find((await params).topic);
  return topic ? { title: `Tips tagged “${topic}”` } : {};
}

export default async function TagPage({ params }: PageProps<"/tips/tag/[topic]">) {
  const topic = find((await params).topic);
  if (!topic) notFound();
  return (
    <>
      <h1 className="text-4xl">Tips tagged “{topic}”</h1>
      <div className="mt-6 max-w-2xl"><PostList posts={postsWithTag(topic)} /></div>
      <p className="mt-6"><Link href="/tips/">All tips</Link></p>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { postsWithTag } from "@/lib/content";

// Ported from ../src/pages/journey-quilt.md. That file mixes Markdown with Eleventy
// template logic, so it can't be shared as-is; keep the wording of both in step.
export const metadata: Metadata = {
  title: "The Journey Sew Far Quilt",
  description:
    "One shop. One block. One memory at a time. A scrappy quilt made from fabric collected at the quilt shops Jessica visits throughout the year.",
};

const rules = [
  "One block per quilt shop",
  "12-inch finished blocks",
  "Different block designs are welcome",
  "No required colour palette",
  "Every shop visit gets written up here",
  "The quilt is finished at the end of the year",
];

export default function JourneyQuilt() {
  const hasPosts = postsWithTag("journey-quilt").length > 0;
  return (
    <article className="prose">
      <h1 className="text-4xl">The Journey Sew Far Quilt</h1>
      <p className="font-heading text-xl italic">One shop. One block. One memory at a time.</p>
      <p>
        This year I&apos;m making a scrappy quilt from fabric I collect at the quilt shops I visit, at home and on my
        travels and race weekends. Every block stands for a place, an experience or a special memory, and at the end of
        the year they all come together into one quilt.
      </p>
      <h2>How it works</h2>
      <ul>{rules.map((r) => <li key={r}>{r}</li>)}</ul>
      <p>My first block comes from a quilt shop near home. My final goal: a quilt filled with memories!</p>
      <h2>The shops so far</h2>
      <p>
        See every shop I&apos;ve visited on the <Link href="/shops/">Shops</Link> page. Each one will show the block it
        became.
      </p>
      <h2>Follow the quilt</h2>
      <p>
        {hasPosts ? (
          <>Read every <Link href="/tips/tag/journey-quilt/">Journey Sew Far Quilt post</Link>, and follow along on</>
        ) : (
          <>The first block post is on its way. Until then, follow along on</>
        )}{" "}
        <a href="https://www.instagram.com/jessicasewfar/">Instagram</a> and{" "}
        <a href="https://www.youtube.com/@JessicaSewFar">YouTube</a>.
      </p>
    </article>
  );
}

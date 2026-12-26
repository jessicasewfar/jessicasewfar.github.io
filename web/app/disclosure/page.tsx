import type { Metadata } from "next";
import Markdown from "@/components/Markdown";
import { getPage } from "@/lib/content";

// Text comes from ../src/pages/disclosure.md, shared with the Eleventy site.
const page = getPage("disclosure");

export const metadata: Metadata = { title: page.title, description: page.description };

export default function Page() {
  return (
    <article>
      <h1 className="text-4xl">{page.title}</h1>
      <Markdown source={page.body} className="prose mt-6" />
    </article>
  );
}

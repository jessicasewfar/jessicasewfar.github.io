import { getPosts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { absoluteUrl, site } from "@/lib/site";

// Atom feed of the newest 20 posts at /feed.xml, same address as the Eleventy feed.
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const posts = getPosts().slice(0, 20);
  const updated = (posts[0]?.date ?? new Date()).toISOString();
  const entries = posts
    .map((p) => {
      const url = absoluteUrl(`/tips/${p.slug}/`);
      return `  <entry>
    <title>${esc(p.title)}</title>
    <link href="${url}"/>
    <id>${url}</id>
    <updated>${p.date.toISOString()}</updated>
    <content type="html">${esc(renderMarkdown(p.body))}</content>
  </entry>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${site.language}">
  <title>${esc(site.title)}</title>
  <subtitle>${esc(site.tagline)}</subtitle>
  <link href="${absoluteUrl("/feed.xml")}" rel="self"/>
  <link href="${absoluteUrl("/")}"/>
  <updated>${updated}</updated>
  <id>${absoluteUrl("/")}</id>
  <author><name>${esc(site.author.name)}</name></author>
${entries}
</feed>
`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}

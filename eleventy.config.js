import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import site from "./src/_data/site.json" with { type: "json" };

// Tags used for collections, not shown to readers as topics.
const SYSTEM_TAGS = new Set(["posts", "shops", "all"]);

// Accept a shop reference as a bare slug ("fabric-barn") or as the path
// Pages CMS stores ("src/shops/fabric-barn.md") and normalise to the slug.
const shopSlug = (ref) => String(ref).split("/").pop().replace(/\.md$/, "");

export default function (eleventyConfig) {
  // Drafts: `draft: true` shows with `npm start` but is skipped by `npm run build`.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // Static files copied as-is.
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/apple-touch-icon.png": "apple-touch-icon.png" });
  eleventyConfig.addPassthroughCopy({ "src/favicon-32.png": "favicon-32.png" });
  eleventyConfig.addPassthroughCopy({ CNAME: "CNAME" });

  // Collections.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => a.date - b.date)
  );
  eleventyConfig.addCollection("shops", (api) =>
    api.getFilteredByGlob("src/shops/*.md").sort((a, b) => a.data.title.localeCompare(b.data.title))
  );
  eleventyConfig.addCollection("galleries", (api) =>
    api.getFilteredByGlob("src/galleries/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addCollection("topicList", (api) => {
    const topics = new Set();
    for (const post of api.getFilteredByGlob("src/posts/*.md")) {
      for (const t of post.data.tags || []) if (!SYSTEM_TAGS.has(t)) topics.add(t);
    }
    return [...topics].sort((a, b) => a.localeCompare(b));
  });

  // Filters.
  const dateFmt = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
  eleventyConfig.addFilter("readableDate", (d) => dateFmt.format(new Date(d)));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("topicTags", (tags = []) => tags.filter((t) => !SYSTEM_TAGS.has(t)));
  eleventyConfig.addFilter("withTag", (posts, tag) => posts.filter((p) => (p.data.tags || []).includes(tag)));
  eleventyConfig.addFilter("featuredShops", (shopCollection, refs = []) => {
    const wanted = (refs || []).map(shopSlug);
    return wanted.map((s) => shopCollection.find((shop) => shop.fileSlug === s)).filter(Boolean);
  });
  eleventyConfig.addFilter("postsFeaturingShop", (posts, slug) =>
    posts.filter((p) => (p.data.shops || []).map(shopSlug).includes(slug))
  );

  // YouTube video id from a watch, share, shorts or embed URL (or a bare id).
  // Returns "" for anything else so the template shows nothing rather than a broken embed.
  eleventyConfig.addFilter("youtubeId", (url) => {
    if (!url) return "";
    const s = String(url).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    let u;
    try { u = new URL(s); } catch { return ""; }
    const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let id = "";
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || "";
    }
    return /^[\w-]{11}$/.test(id) ? id : "";
  });

  // Atom feed of the newest posts at /feed.xml.
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: site.language,
      title: site.title,
      subtitle: site.tagline,
      base: site.url + "/",
      author: { name: site.author.name },
    },
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}

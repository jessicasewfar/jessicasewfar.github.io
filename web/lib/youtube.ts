/**
 * YouTube video id from a watch, share, shorts, live or embed URL (or a bare id).
 * Returns "" for anything else so the page shows nothing rather than a broken embed.
 */
export function youtubeId(url?: string): string {
  if (!url) return "";
  const s = String(url).trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    return "";
  }
  const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
  let id = "";
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || "";
  }
  return /^[\w-]{11}$/.test(id) ? id : "";
}

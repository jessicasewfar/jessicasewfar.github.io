import { renderMarkdown } from "@/lib/markdown";

/** Renders trusted Markdown from src/ (written by Jessica, never by visitors). */
export default function Markdown({ source, className = "prose" }: { source: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: renderMarkdown(source) }} />;
}

import Link from "next/link";
import Socials from "./Socials";
import { basePath } from "@/lib/base-path";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 text-[0.95rem] text-tagline sm:px-6">
        <p className="font-heading text-lg italic text-spool">{site.signature}</p>
        <Socials />
        <p>
          <Link href="/privacy/" className="text-tagline">Privacy</Link> ·{" "}
          <Link href="/disclosure/" className="text-tagline">Affiliate disclosure</Link> ·{" "}
          <a href={`${basePath}/feed.xml`} className="text-tagline">RSS</a>
        </p>
        <p>&copy; {new Date().getFullYear()} {site.author.name}</p>
      </div>
    </footer>
  );
}

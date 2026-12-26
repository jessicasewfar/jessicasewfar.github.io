import type { Metadata } from "next";
import Socials from "@/components/Socials";
import { socials } from "@/lib/site";

export const metadata: Metadata = { title: "Find me", description: "All the places to follow Jessica Sew Far." };

export default function FindMe() {
  return (
    <article>
      <h1 className="text-4xl">Find me</h1>
      <p className="mt-4">Follow along wherever you like to hang out:</p>
      <div className="mt-4"><Socials large /></div>
      {!socials.length && <p className="text-tagline">Channel links coming soon.</p>}
    </article>
  );
}

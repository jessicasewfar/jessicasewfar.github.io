import Link from "next/link";

/** Short FTC-style disclosure. Shown on any post or shop with `affiliate: true`. */
export default function Disclosure() {
  return (
    <aside role="note" className="my-5 rounded-r-xl border-l-4 border-thread bg-white px-4 py-3 text-[0.95rem]">
      <strong>Heads up:</strong> this post contains affiliate links. If you buy through them I may earn a small
      commission at no extra cost to you. <Link href="/disclosure/">Read the full disclosure</Link>.
    </aside>
  );
}

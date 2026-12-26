import Link from "next/link";

export default function NotFound() {
  return (
    <article>
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4">
        That page has unravelled. Try the <Link href="/">home page</Link> or <Link href="/tips/">all the tips</Link>.
      </p>
    </article>
  );
}

import Link from "next/link";

/** What the shop's pages say on a site that was built without a shop. */
export default function ShopClosed() {
  return (
    <>
      <h1 className="text-4xl">The shop isn&apos;t open yet</h1>
      <p className="mt-4 text-xl text-tagline">
        I&apos;m still getting it ready. In the meantime, have a look at <Link href="/tips/">the quilting tips</Link>.
      </p>
    </>
  );
}

import Link from "next/link";
import Socials from "@/components/Socials";
import { getPosts, isoDate, postsWithTag, readableDate, slugify } from "@/lib/content";
import { series, site } from "@/lib/site";

export default function Home() {
  const latest = getPosts().slice(0, 6);
  return (
    <>
      <section className="flex max-w-4xl flex-col items-start gap-6 pb-8 sm:flex-row sm:items-center sm:gap-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/brand/kit/svg/badge.svg"
          alt="JSF spool badge: One Stitch, One Mile, One Adventure at a Time"
          width={200}
          height={200}
          className="h-36 w-36 flex-none sm:h-52 sm:w-52"
        />
        <div>
          <h1 className="text-4xl sm:text-5xl">{site.signature}</h1>
          <p className="mt-4 text-xl text-tagline">
            Hi, I&apos;m Jessica: a beginner quilter and runner, learning to quilt and finding quilt shops along the
            way. {site.tagline}
          </p>
          <p className="mt-6 flex flex-wrap gap-3">
            <Link href="/tips/" className="btn">Start with the tips</Link>
            <Link href="/journey-quilt/" className="btn-outline">The Journey Sew Far Quilt</Link>
          </p>
        </div>
      </section>

      <hr className="stitch my-10" />

      <section aria-labelledby="series-heading">
        <h2 id="series-heading" className="text-3xl">Follow the series</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {series.map((s) => {
            const count = postsWithTag(s.tag).length;
            const link = s.url ?? (count ? `/tips/tag/${slugify(s.tag)}/` : "");
            return (
              <li key={s.tag} className="card border-t-4 border-t-thread [border-top-style:dashed]">
                <h3 className="text-xl">{link ? <Link href={link}>{s.name}</Link> : s.name}</h3>
                <p className="mt-2">{s.summary}</p>
                {!count && <p className="mt-2 text-tagline">First episode coming soon.</p>}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="latest-heading" className="mt-14">
        <h2 id="latest-heading" className="text-3xl">Latest tips</h2>
        {latest.length ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <li key={p.slug} className="card">
                <h3 className="text-xl"><Link href={`/tips/${p.slug}/`}>{p.title}</Link></h3>
                <p className="mt-1 text-tagline">
                  <time dateTime={isoDate(p.date)}>{readableDate(p.date)}</time>
                </p>
                {p.description && <p className="mt-2">{p.description}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4">First tips coming soon.</p>
        )}
      </section>

      <section aria-labelledby="follow-heading" className="mt-14 rounded-2xl bg-forest p-8 text-light-cream">
        <h2 id="follow-heading" className="text-3xl text-light-cream">Follow along</h2>
        <p className="mt-2 text-light-sage">Quilting progress, race weekends and the quilt shops in between.</p>
        <div className="mt-5"><Socials large /></div>
        <p className="mt-4"><Link href="/find-me/" className="text-light-cream">All the places to find me</Link></p>
      </section>
    </>
  );
}

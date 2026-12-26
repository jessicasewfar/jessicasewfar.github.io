import type { Metadata } from "next";
import { brand } from "@/lib/site";

// Built from ../src/_data/brand.json, the brand's source of truth.
export const metadata: Metadata = {
  title: "Brand guide",
  description: "The Jessica Sew Far brand guide: logos, colors, fonts and how to use them.",
  robots: { index: false },
};

const kit = "/img/brand/kit/";
const th = "border-b border-line px-2 py-1.5 text-left align-top";

export default function BrandPage() {
  return (
    <article className="max-w-4xl">
      <h1 className="text-4xl">Jessica Sew Far brand guide</h1>
      <p className="mt-4 text-xl text-tagline">
        Everything needed to make something look like Jessica Sew Far: the logo files, colors, fonts and a few simple
        rules. Version {brand.version}, updated {brand.updated}.
      </p>

      <h2 className="mt-10 text-2xl">The essentials</h2>
      <table className="mt-3 w-full text-[0.95rem]">
        <tbody>
          <tr><th scope="row" className={th}>Name</th><td className={th}>{brand.name} <span className="text-tagline">({brand.nameNote})</span></td></tr>
          <tr><th scope="row" className={th}>Tagline</th><td className={th}>{brand.tagline}</td></tr>
          <tr><th scope="row" className={th}>Sign-off</th><td className={th}>{brand.signature}</td></tr>
        </tbody>
      </table>

      <h2 id="logos" className="mt-10 text-2xl">Logos</h2>
      {brand.logos.map((l) => (
        <section key={l.id} id={l.id} className="mt-8">
          <h3 className="text-xl">{l.name}</h3>
          <p className="text-tagline"><strong>Use for:</strong> {l.use}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-light-cream p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${kit}svg/${l.file}.svg`} alt={`${l.name}, green`} loading="lazy" className="mx-auto max-h-56" />
            </div>
            <div className="rounded-xl bg-forest p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${kit}svg/${l.file}_light.svg`} alt={`${l.name}, light version`} loading="lazy" className="mx-auto max-h-56" />
            </div>
          </div>
          <p className="mt-2 text-sm">
            Download:{" "}
            {brand.variants.map((v, i) => (
              <span key={v.suffix}>
                {v.name} <a href={`${kit}svg/${l.file}${v.suffix}.svg`} download>SVG</a> /{" "}
                <a href={`${kit}png/${l.file}${v.suffix}.png`} download>PNG</a>
                {i < brand.variants.length - 1 && " · "}
              </span>
            ))}
          </p>
        </section>
      ))}

      <h2 id="colors" className="mt-10 text-2xl">Colors</h2>
      <table className="mt-3 w-full text-[0.95rem]">
        <thead><tr><th className={th}>Color</th><th className={th}>Hex</th><th className={th}>Use</th><th className={th}>Text?</th></tr></thead>
        <tbody>
          {brand.colors.map((c) => (
            <tr key={c.hex}>
              <td className={th}>
                <span className="flex items-center gap-3">
                  <span className="h-10 w-10 flex-none rounded-lg border border-line" style={{ background: c.hex }} />
                  {c.name}
                </span>
              </td>
              <td className={th}><code>{c.hex}</code></td>
              <td className={th}>{c.use}</td>
              <td className={th}>{c.text ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="fonts" className="mt-10 text-2xl">Fonts</h2>
      <ul className="mt-3 list-disc pl-6">
        {brand.fonts.map((f) => <li key={f.role}><strong>{f.role}:</strong> {f.font}. {f.note}</li>)}
      </ul>

      <h2 id="rules" className="mt-10 text-2xl">Rules</h2>
      <ul className="mt-3 list-disc pl-6">{brand.rules.map((r) => <li key={r}>{r}</li>)}</ul>

      <h2 id="voice" className="mt-10 text-2xl">Voice</h2>
      <ul className="mt-3 list-disc pl-6">{brand.voice.map((v) => <li key={v}>{v}</li>)}</ul>
    </article>
  );
}

import { socials } from "@/lib/site";

export default function Socials({ large = false }: { large?: boolean }) {
  if (!socials.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Jessica's channels">
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            rel="me noopener"
            target="_blank"
            className={`inline-block rounded-full border border-line bg-white text-spool no-underline hover:border-sage hover:text-sage ${
              large ? "px-5 py-2.5 font-semibold" : "px-4 py-1.5"
            }`}
          >
            {s.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

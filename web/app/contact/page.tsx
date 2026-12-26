import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Jessica." };

const field = "mb-3 rounded-lg border border-line bg-white px-3 py-2 text-spool";

export default function Contact() {
  return (
    <article className="max-w-2xl">
      <h1 className="text-4xl">Contact</h1>
      {site.formspreeId ? (
        <>
          <p className="mt-4">Questions, shop suggestions or collaboration ideas? Send me a note.</p>
          {/* Posts straight to Formspree: a static site has no server to receive the form. */}
          <form className="mt-6 grid max-w-lg gap-1" action={`https://formspree.io/f/${site.formspreeId}`} method="POST">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" required className={field} />
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={field} />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={6} required className={field} />
            {/* Honeypot: hidden from people; bots fill it and Formspree drops the message. */}
            <input type="text" name="_gotcha" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn justify-self-start">Send</button>
          </form>
        </>
      ) : (
        <p className="mt-4">
          A contact form is coming soon. In the meantime, the easiest way to reach me is on one of{" "}
          <Link href="/find-me/">my channels</Link>.
        </p>
      )}
    </article>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CartButton from "@/components/shop/CartButton";
import { shopIsOn } from "@/lib/shop/config";
import type { NavItem } from "@/lib/site";

export default function Header({ nav, title }: { nav: NavItem[]; title: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-line bg-white">
      <div className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-4 sm:px-6 ${shopIsOn ? "gap-x-2 md:gap-x-6" : "gap-x-6"}`}>
        <Link href="/" className="block leading-none" aria-label={`${title}: home`}>
          {/* Brand rule: use the logo file, never the name retyped in a font. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/brand/kit/svg/logo.svg"
            alt={`${title}: One Stitch, One Mile, One Adventure at a Time`}
            width={1000}
            height={361}
            // A little smaller on phones when the cart is there, so they share a row.
            className={`${shopIsOn ? "h-20" : "h-24"} w-auto sm:h-32`}
          />
        </Link>
        {/* On wide screens the cart comes after the menu. */}
        <div className="ml-auto flex items-center gap-2 md:order-last">
          {shopIsOn && <CartButton />}
          <button
            type="button"
            className="rounded-full px-4 py-2 font-semibold text-sage ring-2 ring-inset ring-sage md:hidden"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            Menu
          </button>
        </div>
        <nav id="main-nav" aria-label="Main" className={`${open ? "block" : "hidden"} w-full md:block md:w-auto`}>
          <ul className="flex flex-col gap-1 md:flex-row md:flex-wrap md:gap-x-5">
            {nav.map((item) => {
              const current = path.startsWith(item.url);
              return (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block border-b-2 py-1 text-spool no-underline hover:border-sage ${
                      current ? "border-sage" : "border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/shop/CartDrawer";
import CartProvider from "@/components/shop/CartProvider";
import { basePath } from "@/lib/base-path";
import { shopIsOn } from "@/lib/shop/config";
import { navigation, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
  openGraph: {
    siteName: site.title,
    type: "website",
    images: [{ url: "/img/brand/og-default.png", alt: `${site.title}: ${site.tagline}` }],
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/favicon-32.png`, type: "image/png", sizes: "32x32" },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  alternates: { types: { "application/atom+xml": [{ url: "/feed.xml", title: site.title }] } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.language} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="absolute -left-[999px] top-2 z-10 rounded bg-white px-4 py-2 focus:left-2"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header nav={navigation} title={site.title} />
          <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
            {children}
          </main>
          <Footer />
          {shopIsOn && <CartDrawer />}
        </CartProvider>
        {site.analytics.goatcounterCode && (
          <script
            data-goatcounter={`https://${site.analytics.goatcounterCode}.goatcounter.com/count`}
            async
            src="https://gc.zgo.at/count.js"
          />
        )}
      </body>
    </html>
  );
}

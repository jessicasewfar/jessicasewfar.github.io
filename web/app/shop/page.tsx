import type { Metadata } from "next";
import { Suspense } from "react";
import ShopFront from "@/components/shop/ShopFront";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Shop",
  description: "Quilting supplies, fabric, patterns and kits from Jessica Sew Far.",
  robots: shopIsOn ? undefined : { index: false },
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <h1 className="text-4xl">Shop</h1>
      <p className="mt-4 text-xl text-tagline">Quilting supplies, fabric, patterns and things I&apos;ve made.</p>
      <Suspense>
        <ShopFront />
      </Suspense>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import Checkout from "@/components/shop/Checkout";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <h1 className="text-4xl">Checkout</h1>
      <Suspense>
        <Checkout />
      </Suspense>
    </>
  );
}

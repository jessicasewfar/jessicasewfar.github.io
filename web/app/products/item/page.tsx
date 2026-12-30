import type { Metadata } from "next";
import { Suspense } from "react";
import ProductDetail from "@/components/shop/ProductDetail";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Product",
  description: "A product in the Jessica Sew Far shop.",
  robots: shopIsOn ? undefined : { index: false },
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <Suspense>
        <ProductDetail />
      </Suspense>
    </>
  );
}

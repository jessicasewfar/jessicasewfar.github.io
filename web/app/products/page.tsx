import type { Metadata } from "next";
import { Suspense } from "react";
import ProductList from "@/components/shop/ProductList";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Products",
  description: "Everything in the Jessica Sew Far shop.",
  robots: shopIsOn ? undefined : { index: false },
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <h1 className="text-4xl">Products</h1>
      <Suspense>
        <ProductList />
      </Suspense>
    </>
  );
}

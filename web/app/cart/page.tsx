import type { Metadata } from "next";
import { Suspense } from "react";
import CartPage from "@/components/shop/CartPage";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Shopping cart",
  robots: { index: false },
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <h1 className="text-4xl">Shopping cart</h1>
      <Suspense>
        <CartPage />
      </Suspense>
    </>
  );
}

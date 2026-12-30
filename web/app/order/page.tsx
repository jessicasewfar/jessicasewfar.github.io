import type { Metadata } from "next";
import { Suspense } from "react";
import OrderPage from "@/components/shop/OrderPage";
import ShopClosed from "@/components/shop/ShopClosed";
import { shopIsOn } from "@/lib/shop/config";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
  // The address of this page contains the order's ID, so other sites aren't told it.
  referrer: "same-origin",
};

export default function Page() {
  if (!shopIsOn) return <ShopClosed />;
  return (
    <>
      <Suspense>
        <OrderPage />
      </Suspense>
    </>
  );
}

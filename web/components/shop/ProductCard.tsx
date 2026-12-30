import Link from "next/link";
import type { Product } from "@/lib/shop/api";
import { isDownload, itemUrl, priceLabel, stockOf } from "@/lib/shop/format";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.variants.every((variant) => stockOf(variant) < 1);
  return (
    <li className="card group relative flex flex-col p-0">
      <ProductImage src={product.thumbnail} alt="" className="aspect-square w-full rounded-t-xl" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg">
          {/* The link covers the whole card, so the picture can be tapped too. */}
          <Link href={itemUrl(product.handle)} className="after:absolute after:inset-0 after:rounded-xl">{product.title}</Link>
        </h3>
        <p className="mt-auto pt-2 font-semibold">{priceLabel(product)}</p>
        {(soldOut || isDownload(product)) && (
          <p className="text-[0.95rem] text-tagline">{soldOut ? "Sold out" : "Download"}</p>
        )}
      </div>
    </li>
  );
}

export const gridClass = "grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4";

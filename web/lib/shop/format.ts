import type { Product, Variant } from "./api";

export const money = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);

/** How many can be bought, or Infinity if nobody counts them. */
export const stockOf = (variant: Variant) =>
  !variant.manage_inventory || variant.allow_backorder ? Infinity : (variant.inventory_quantity ?? 0);

export function priceLabel(product: Product): string {
  const prices = product.variants.flatMap((v) => (v.calculated_price ? [v.calculated_price] : []));
  if (!prices.length) return "";
  const lowest = prices.reduce((a, b) => (b.calculated_amount < a.calculated_amount ? b : a));
  const varies = prices.some((p) => p.calculated_amount !== lowest.calculated_amount);
  return `${varies ? "From " : ""}${money(lowest.calculated_amount, lowest.currency_code)}`;
}

/** Medusa names the only variant of a simple product "Default". That means nothing to a shopper. */
export const variantName = (title: string | null) => (title && !/^default( variant)?$/i.test(title) ? title : "");
export const isDownload = (product: Product) => product.metadata?.kind === "download";
export const itemUrl = (handle: string) => `/products/item/?name=${encodeURIComponent(handle)}`;
export const message = (error: unknown) => (error instanceof Error ? error.message : "Something went wrong. Please try again.");

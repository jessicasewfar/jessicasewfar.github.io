// The online shop is a separate Medusa service (JSF-Platform/online-shop).
// These are read when the site is built. All of them are public: nothing here unlocks the admin.
import { basePath } from "@/lib/base-path";

export const medusaUrl = (process.env.NEXT_PUBLIC_MEDUSA_URL ?? "").replace(/\/$/, "");
/** Says which sales channel is asking. Printed by `npm run setup` in the shop. */
export const medusaKey = process.env.NEXT_PUBLIC_MEDUSA_KEY ?? "";
/** Starts with pk_. Without it the shop can be browsed, but nobody can pay. */
export const stripeKey = process.env.NEXT_PUBLIC_STRIPE_KEY ?? "";

/** Off until both are set, so the live site shows no sign of a shop before it is ready. */
export const shopIsOn = Boolean(medusaUrl && medusaKey);

export const pageUrl = (path: string) => `${window.location.origin}${basePath}${path}`;

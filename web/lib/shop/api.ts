// The only code that talks to Medusa. Store API: https://docs.medusajs.com/api/store
import { medusaKey, medusaUrl } from "./config";

export type Address = {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2: string;
  city: string;
  province: string;
  postal_code: string;
  country_code: string;
  phone: string;
};
export type Category = { id: string; name: string; handle: string; description: string };
export type Variant = {
  id: string;
  title: string;
  sku: string | null;
  manage_inventory: boolean;
  allow_backorder: boolean;
  inventory_quantity?: number;
  options: { option_id: string; value: string }[];
  calculated_price?: { calculated_amount: number; original_amount: number; currency_code: string };
};
export type Product = {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  thumbnail: string | null;
  images: { id: string; url: string }[];
  options: { id: string; title: string; values: { id: string; value: string }[] }[];
  variants: Variant[];
  categories?: Category[];
  metadata: { kind?: "physical" | "download" } | null;
};
export type LineItem = {
  id: string;
  title: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  thumbnail: string | null;
  product_id: string;
  product_title: string;
  product_handle: string;
  variant_title: string | null;
  variant_sku: string | null;
  requires_shipping: boolean;
};
export type Totals = {
  currency_code: string;
  item_subtotal: number;
  shipping_subtotal: number;
  discount_subtotal: number;
  tax_total: number;
  total: number;
};
export type Cart = Totals & {
  id: string;
  email: string | null;
  region_id: string;
  completed_at: string | null;
  items: LineItem[];
  shipping_address: Partial<Address> | null;
  billing_address: Partial<Address> | null;
  shipping_methods: { id: string; shipping_option_id: string; name: string }[];
  promotions: { code: string }[];
};
export type Order = Totals & {
  id: string;
  display_id: number;
  email: string;
  created_at: string;
  status: string;
  payment_status: string;
  items: LineItem[];
  shipping_address: Partial<Address> | null;
  shipping_methods: { id: string; name: string }[];
};
export type Region = { id: string; currency_code: string; countries: { iso_2: string; display_name: string }[] };
export type ShippingOption = {
  id: string;
  name: string;
  amount: number;
  insufficient_inventory: boolean;
  type?: { description: string };
};
export type Download = { id: string; product_id: string; name: string; size: number; path: string };

export class ShopError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function call<T>(path: string, options: { query?: Record<string, string>; method?: string; body?: unknown } = {}): Promise<T> {
  const query = options.query ? `?${new URLSearchParams(options.query)}` : "";
  let response: Response;
  try {
    response = await fetch(`${medusaUrl}/store${path}${query}`, {
      method: options.method ?? (options.body === undefined ? "GET" : "POST"),
      headers: {
        "x-publishable-api-key": medusaKey,
        ...(options.body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: "no-store",
    });
  } catch {
    throw new ShopError("The shop can't be reached right now. Please try again in a minute.", 0);
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = response.status < 500 && typeof answer.message === "string" ? answer.message : "";
    throw new ShopError(message || "Something went wrong in the shop. Please try again.", response.status);
  }
  return answer as T;
}

const PRODUCT = {
  fields:
    "id,title,handle,description,thumbnail,metadata,*images,*options,*options.values,*variants,*variants.options," +
    "*variants.calculated_price,+variants.inventory_quantity,*categories",
};
const CART = {
  fields:
    "id,email,region_id,currency_code,completed_at,item_subtotal,shipping_subtotal,discount_subtotal,tax_total,total," +
    "*items,*shipping_address,*billing_address,*shipping_methods,*promotions",
};
const ORDER = {
  fields:
    "id,display_id,email,created_at,status,payment_status,currency_code,item_subtotal,shipping_subtotal,discount_subtotal," +
    "tax_total,total,*items,*shipping_address,*shipping_methods",
};

let region: Promise<Region> | undefined;
/** The first region. Carts and prices depend on it. */
export function getRegion(): Promise<Region> {
  region ??= call<{ regions: Region[] }>("/regions", { query: { fields: "id,currency_code,*countries" } })
    .then(({ regions }) => {
      if (!regions.length) throw new ShopError("The shop isn't selling anywhere yet.", 404);
      return regions[0];
    })
    .catch((error) => {
      region = undefined; // Try again next time.
      throw error;
    });
  return region;
}

export const getCategories = () =>
  call<{ product_categories: Category[] }>("/product-categories", {
    query: { fields: "id,name,handle,description", order: "rank", limit: "100" },
  }).then((answer) => answer.product_categories);

export const PAGE_SIZE = 24;
export async function getProducts(filter: { category?: string; search?: string; handle?: string; page?: number; limit?: number } = {}) {
  const limit = filter.limit ?? PAGE_SIZE;
  const query: Record<string, string> = {
    ...PRODUCT,
    region_id: (await getRegion()).id,
    limit: String(limit),
    offset: String((filter.page ?? 0) * limit),
  };
  if (filter.category) query["category_id[]"] = filter.category;
  if (filter.search) query.q = filter.search;
  if (filter.handle) query.handle = filter.handle;
  return call<{ products: Product[]; count: number }>("/products", { query });
}

type CartAnswer = { cart: Cart };
const cartOf = (answer: CartAnswer) => answer.cart;
export const createCart = async () =>
  cartOf(await call<CartAnswer>("/carts", { query: CART, body: { region_id: (await getRegion()).id } }));
export const getCart = (id: string) => call<CartAnswer>(`/carts/${id}`, { query: CART }).then(cartOf);
export const updateCart = (id: string, body: { email?: string; shipping_address?: Address; billing_address?: Address }) =>
  call<CartAnswer>(`/carts/${id}`, { query: CART, body }).then(cartOf);
export const addItem = (id: string, variant_id: string, quantity: number) =>
  call<CartAnswer>(`/carts/${id}/line-items`, { query: CART, body: { variant_id, quantity } }).then(cartOf);
export const setItemQuantity = (id: string, item: string, quantity: number) =>
  call<CartAnswer>(`/carts/${id}/line-items/${item}`, { query: CART, body: { quantity } }).then(cartOf);
export const removeItem = (id: string, item: string) =>
  call<{ parent: Cart }>(`/carts/${id}/line-items/${item}`, { query: CART, method: "DELETE" }).then((answer) => answer.parent);
export const addCode = (id: string, code: string) =>
  call<CartAnswer>(`/carts/${id}/promotions`, { query: CART, body: { promo_codes: [code] } }).then(cartOf);
export const removeCode = (id: string, code: string) =>
  call<CartAnswer>(`/carts/${id}/promotions`, { query: CART, method: "DELETE", body: { promo_codes: [code] } }).then(cartOf);

export const getShippingOptions = (cart_id: string) =>
  call<{ shipping_options: ShippingOption[] }>("/shipping-options", { query: { cart_id } }).then((answer) => answer.shipping_options);
export const setShipping = (id: string, option_id: string) =>
  call<CartAnswer>(`/carts/${id}/shipping-methods`, { query: CART, body: { option_id } }).then(cartOf);

export const STRIPE = "pp_stripe_stripe";
export const canPayWithStripe = (region_id: string) =>
  call<{ payment_providers: { id: string }[] }>("/payment-providers", { query: { region_id } }).then((answer) =>
    answer.payment_providers.some((provider) => provider.id === STRIPE),
  );

/** Asks Stripe, through Medusa, to expect a payment of the cart's total. The secret only lets this shopper pay it. */
export async function startPayment(cart_id: string): Promise<string> {
  type Collection = { payment_collection: { id: string; payment_sessions?: { provider_id: string; data: { client_secret?: string } }[] } };
  const { payment_collection } = await call<Collection>("/payment-collections", { body: { cart_id } });
  const started = await call<Collection>(`/payment-collections/${payment_collection.id}/payment-sessions`, {
    // Cards, with Apple Pay and Google Pay. Bank payments can take days, and downloads are given out at once.
    body: { provider_id: STRIPE, data: { payment_method_types: ["card"] } },
  });
  const secret = started.payment_collection.payment_sessions?.find((session) => session.provider_id === STRIPE)?.data.client_secret;
  if (!secret) throw new ShopError("The payment couldn't be started. Please try again.", 502);
  return secret;
}

/** Medusa asks Stripe whether the money arrived, and only then makes the order. Safe to call twice. */
export async function placeOrder(cart_id: string): Promise<Order> {
  type Answer = { type: "order"; order: Order } | { type: "cart"; error: { message: string } };
  const unpaid = new ShopError("The payment hasn't been confirmed, so no order was placed. Please try again.", 402);
  for (let tries = 1; ; tries++) {
    try {
      const answer = await call<Answer>(`/carts/${cart_id}/complete`, { method: "POST" });
      if (answer.type === "order") return answer.order;
      throw unpaid;
    } catch (error) {
      if (!(error instanceof ShopError)) throw error;
      if (/not authorized with the provider/i.test(error.message)) throw unpaid;
      // Stripe's own message is placing this same order right now, or the connection dropped. Asking again gives that order.
      if ((error.status !== 409 && error.status !== 0) || tries >= 5) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
}

export const getOrder = (id: string) => call<{ order: Order }>(`/orders/${encodeURIComponent(id)}`, { query: ORDER }).then((answer) => answer.order);
export const getDownloads = (order_id: string, email: string) =>
  call<{ downloads: Download[]; minutes: number }>("/downloads", { body: { order_id, email } });
export const downloadUrl = (download: Download) => `${medusaUrl}${download.path}`;

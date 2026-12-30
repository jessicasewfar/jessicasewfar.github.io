"use client";
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as shop from "@/lib/shop/api";
import type { Cart } from "@/lib/shop/api";
import { shopIsOn } from "@/lib/shop/config";

// Only the cart's ID is kept in the browser. What's in it, prices and addresses stay in Medusa.
const KEY = "jsf-cart";
const readId = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // Storage is blocked. The cart then lasts until the page is closed.
  }
};
const writeId = (id: string | null) => {
  try {
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  } catch {}
};

type CartState = {
  cart: Cart | null;
  /** False until the saved cart has been looked up. */
  ready: boolean;
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (variantId: string, quantity: number) => Promise<void>;
  /** Runs one change on the current cart, after any that are still going. */
  change: (work: (id: string) => Promise<Cart>) => Promise<Cart>;
  /** After an order: the next one starts empty. */
  forget: () => void;
};

const Context = createContext<CartState | null>(null);

export function useCart(): CartState {
  const state = use(Context);
  if (!state) throw new Error("useCart needs a CartProvider");
  return state;
}

/** A cart that was paid for, or that Medusa no longer has, can't be used again. */
async function load(id: string): Promise<Cart | null> {
  try {
    const cart = await shop.getCart(id);
    return cart.completed_at ? null : cart;
  } catch (error) {
    if (error instanceof shop.ShopError && error.status === 404) return null;
    throw error;
  }
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const currentId = useRef<string | null>(null);

  const keep = useCallback((next: Cart | null) => {
    currentId.current = next?.id ?? null;
    writeId(currentId.current);
    setCart(next);
  }, []);

  useEffect(() => {
    if (!shopIsOn) return;
    const refresh = () => {
      const id = readId();
      const found = id ? load(id) : Promise.resolve(null);
      // If the shop can't be reached, the ID is kept for the next visit.
      queue.current = found.then(keep, () => { currentId.current = id; }).finally(() => setReady(true));
    };
    refresh();
    // Another tab changed to a different cart, or placed the order.
    const follow = (event: StorageEvent) => { if (event.key === KEY) refresh(); };
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, [keep]);

  const inTurn = useCallback(<T,>(work: () => Promise<T>): Promise<T> => {
    const result = queue.current.then(work, work);
    queue.current = result.catch(() => {});
    return result;
  }, []);

  const change = useCallback(
    (work: (id: string) => Promise<Cart>) =>
      inTurn(async () => {
        if (!currentId.current) throw new Error("Your cart is empty.");
        const next = await work(currentId.current);
        keep(next);
        return next;
      }),
    [inTurn, keep],
  );

  const add = useCallback(
    (variantId: string, quantity: number) =>
      inTurn(async () => {
        currentId.current ??= (await shop.createCart()).id;
        try {
          keep(await shop.addItem(currentId.current, variantId, quantity));
        } catch (error) {
          writeId(currentId.current);
          throw error;
        }
        setOpen(true);
      }),
    [inTurn, keep],
  );

  const forget = useCallback(() => keep(null), [keep]);
  const count = cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  const state = useMemo(
    () => ({ cart, ready, count, open, setOpen, add, change, forget }),
    [cart, ready, count, open, add, change, forget],
  );
  return <Context value={state}>{children}</Context>;
}

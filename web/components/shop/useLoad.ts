"use client";
import { useEffect, useState } from "react";
import { message } from "@/lib/shop/format";

type Result<T> = { key: string; data?: T; error?: string };

/** Loads something from the shop whenever `key` changes. An answer for an older key is dropped. */
export function useLoad<T>(key: string, load: () => Promise<T>): { data?: T; error?: string; loading: boolean } {
  const [result, setResult] = useState<Result<T>>({ key: "" });
  useEffect(() => {
    let current = true;
    load().then(
      (data) => { if (current) setResult({ key, data }); },
      (error) => { if (current) setResult({ key, error: message(error) }); },
    );
    return () => { current = false; };
    // `load` is a new function on every render; `key` says when its answer would differ.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return result.key === key ? { ...result, loading: false } : { loading: true };
}

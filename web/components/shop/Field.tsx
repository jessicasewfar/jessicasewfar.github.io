import type { InputHTMLAttributes } from "react";

// 16px text or larger: iPhones zoom the page into a field with smaller text.
export const inputClass = "min-h-11 w-full rounded-lg border border-thread bg-white px-3 py-2 text-base text-spool";

export default function Field({ label, optional, className = "", ...input }: InputHTMLAttributes<HTMLInputElement> & { label: string; optional?: boolean }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-[0.95rem]">
        {label}
        {optional && <span className="text-tagline"> (optional)</span>}
      </span>
      <input {...input} required={!optional} maxLength={200} className={inputClass} />
    </label>
  );
}

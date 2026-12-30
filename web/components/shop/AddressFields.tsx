"use client";
import { useState } from "react";
import type { Address, Region } from "@/lib/shop/api";
import { US_STATES } from "@/lib/shop/us-states";
import Field, { inputClass } from "./Field";

/** `group` is "shipping" or "billing". It keeps the names apart, and browsers use it to fill in the right address. */
export default function AddressFields({ group, saved, region }: { group: "shipping" | "billing"; saved: Partial<Address> | null; region: Region }) {
  const [country, setCountry] = useState(saved?.country_code ?? region.countries[0]?.iso_2 ?? "");
  const field = (key: keyof Address, autoComplete: string) => ({
    name: `${group}.${key}`,
    autoComplete: `${group} ${autoComplete}`,
    defaultValue: saved?.[key] ?? "",
  });
  return (
    <div className="grid grid-cols-2 gap-4">
      <Field label="First name" {...field("first_name", "given-name")} />
      <Field label="Last name" {...field("last_name", "family-name")} />
      <Field label="Address" className="col-span-2" {...field("address_1", "address-line1")} />
      <Field label="Apartment, suite" optional className="col-span-2" {...field("address_2", "address-line2")} />
      <Field label="City" className="col-span-2 sm:col-span-1" {...field("city", "address-level2")} />
      {country === "us" ? (
        <label className="block">
          <span className="mb-1 block text-[0.95rem]">State</span>
          <select {...field("province", "address-level1")} required className={inputClass}>
            <option value="">Choose</option>
            {US_STATES.map((state) => <option key={state.code} value={state.code}>{state.name}</option>)}
          </select>
        </label>
      ) : (
        <Field label="State or province" optional {...field("province", "address-level1")} />
      )}
      <Field label={country === "us" ? "ZIP code" : "Postal code"} inputMode={country === "us" ? "numeric" : undefined} {...field("postal_code", "postal-code")} />
      <label className="block">
        <span className="mb-1 block text-[0.95rem]">Country</span>
        <select {...field("country_code", "country")} defaultValue={undefined} value={country} onChange={(event) => setCountry(event.target.value)} required className={inputClass}>
          {region.countries.map((item) => <option key={item.iso_2} value={item.iso_2}>{item.display_name}</option>)}
        </select>
      </label>
      <Field label="Phone" type="tel" optional className="col-span-2" {...field("phone", "tel")} />
    </div>
  );
}

export function readAddress(form: FormData, group: "shipping" | "billing"): Address {
  const read = (key: keyof Address) => String(form.get(`${group}.${key}`) ?? "").trim();
  return {
    first_name: read("first_name"),
    last_name: read("last_name"),
    address_1: read("address_1"),
    address_2: read("address_2"),
    city: read("city"),
    province: read("province"),
    postal_code: read("postal_code"),
    country_code: read("country_code"),
    phone: read("phone"),
  };
}

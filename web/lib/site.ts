// Site-wide data, read from the same JSON files the Eleventy site and Pages CMS use.
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const SRC = join(process.cwd(), "..", "src");

function readJson<T>(rel: string): T {
  return JSON.parse(readFileSync(join(SRC, rel), "utf8")) as T;
}

export type Site = {
  title: string;
  tagline: string;
  description: string;
  signature: string;
  url: string;
  language: string;
  author: { name: string };
  formspreeId: string;
  analytics: { goatcounterCode: string };
};
export type Social = { name: string; url: string };
export type NavItem = { label: string; url: string };
export type Series = { name: string; tag: string; summary: string; url?: string };
export type Brand = {
  version: string;
  updated: string;
  name: string;
  nameNote: string;
  tagline: string;
  signature: string;
  colors: { name: string; hex: string; use: string; text: boolean }[];
  fonts: { role: string; font: string; note: string }[];
  logos: { id: string; name: string; file: string; use: string }[];
  variants: { suffix: string; name: string; use: string }[];
  social: { file: string; name: string; use: string }[];
  rules: string[];
  voice: string[];
  notes: string[];
};

export const site = readJson<Site>("_data/site.json");
export const navigation = readJson<NavItem[]>("_data/navigation.json");
export const series = readJson<Series[]>("_data/series.json");
export const brand = readJson<Brand>("_data/brand.json");
/** Channels with a link filled in. A blank url hides the channel. */
export const socials = readJson<Social[]>("_data/socials.json").filter((s) => s.url);

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

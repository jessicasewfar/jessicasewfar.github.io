// Removes the "__none__" placeholder pages that keep the static export valid
// while a collection (shops, galleries) has nothing published yet.
import { readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (entry.name.startsWith("__none__")) {
    rmSync(join(entry.parentPath, entry.name), { recursive: true, force: true });
  }
}

// Copies the shared static files from the Eleventy source (../src) into public/,
// so both sites serve the same logos, favicons and Pages CMS uploads.
// Runs before `npm run dev` and `npm run build`; the copies are git-ignored.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(web, "..", "src");
const pub = join(web, "public");

mkdirSync(pub, { recursive: true });
rmSync(join(pub, "img"), { recursive: true, force: true });
cpSync(join(src, "img"), join(pub, "img"), { recursive: true });
for (const f of ["favicon.svg", "favicon-32.png", "apple-touch-icon.png"]) {
  cpSync(join(src, f), join(pub, f));
}
cpSync(join(web, "..", "CNAME"), join(pub, "CNAME"));
console.log("Synced shared assets from ../src into public/");

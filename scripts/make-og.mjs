// One-off helper to rasterise public/og-image.svg → public/og-image.png (1200×630).
// Re-run with `node scripts/make-og.mjs` whenever the SVG changes.
// Requires sharp (a transitive Astro dependency; install with `npm i -D sharp`
// if it isn't resolvable).
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../public/", import.meta.url);
const svg = await readFile(fileURLToPath(new URL("og-image.svg", root)));

await sharp(svg, { density: 144 })
  .resize(1200, 630, { fit: "fill" })
  .png()
  .toFile(fileURLToPath(new URL("og-image.png", root)));

console.log("Wrote public/og-image.png");

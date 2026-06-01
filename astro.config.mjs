// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Update `site` to the final production URL before deploying so that
// sitemap.xml and canonical/OG URLs are generated correctly.
export default defineConfig({
  site: "https://julidhakad.com",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});

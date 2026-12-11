// @ts-check
import { defineConfig } from "astro/config";

// SITE_URL is the address that the build is published at.
const site = process.env.SITE_URL ?? "https://xoxo.sh";

export default defineConfig({
  site,
  trailingSlash: "ignore",
  output: "static",
  build: { format: "directory" },
});

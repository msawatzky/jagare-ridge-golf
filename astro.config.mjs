import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://www.jagaregolf.com",
  integrations: [tailwind()],
  compressHTML: true
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import siteConfig from "./site.config.json" with { type: "json" };
import { siteTags } from "./src/siteTags.js";

export default defineConfig({
  base: "/markdown-html-converter/",
  plugins: [
    react(),
    {
      // Production builds only, so local development is not tracked or served ads.
      name: "site-tags",
      apply: "build",
      transformIndexHtml: () => siteTags(siteConfig),
    },
  ],
  build: {
    outDir: "dist",
    // List new pages in public/sitemap.xml too.
    rolldownOptions: { input: ["index.html", "docs/index.html"] },
  },
});

// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://samardev.xyz",
  trailingSlash: "never",
  build: {
    format: "file",
    // One small stylesheet: inline it so first paint needs no extra request.
    inlineStylesheets: "always",
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});

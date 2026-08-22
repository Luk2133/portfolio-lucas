import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://luk2133.github.io",
  output: "static",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});

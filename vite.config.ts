/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import favicons from "@peterek/vite-plugin-favicons";

// https://vite.dev/config/
export default defineConfig({
  base: "/cocktails-baby/",
  plugins: [
    react(),
    tailwindcss(),
    favicons("src/assets/cocktail.png", { path: "/cocktails-baby/" }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {},
});

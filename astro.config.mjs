// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://idopinto.github.io",
  base: "/ido-pinto",
  vite: {
    plugins: [tailwindcss()],
  },
});

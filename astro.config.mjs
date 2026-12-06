// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import node from "@astrojs/node";

// Pages are prerendered; only /api/account runs on the server.
export default defineConfig({
  site: "https://wow.mulek.cc",
  vite: {
    plugins: [tailwindcss()],
  },
  output: "server",
  adapter: node({ mode: "standalone" }),
  server: {
    host: true,
    allowedHosts: ["wow.mulek.cc"],
  },
});

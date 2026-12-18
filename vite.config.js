import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  plugins: [
    tailwindcss(),
    VitePWA({
      manifest: false,
      registerType: "autoUpdate",
      injectRegister: "script",
      workbox: {
        maximumFileSizeToCacheInBytes: 5000000,
        globPatterns: ["**/*.{js,css,html,png,jpeg,svg,json,webmanifest}"],
      },
    }),
  ],
  build: { chunkSizeWarningLimit: 2600 },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // Exposes the server on all network interfaces
    port: 7700,
  },
  // Site is served under /brasov/ (also used as the router basename and i18n path)
  base: "/brasov/",
  build: {
    // Files on disk mirror their URLs, so `serve dist` finds /brasov/assets/...
    outDir: "dist/brasov",
  },
});

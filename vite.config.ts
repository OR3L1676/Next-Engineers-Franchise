import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // Exposes the server on all network interfaces
    port: 7700,
  },
  // base: "/branch/",
});

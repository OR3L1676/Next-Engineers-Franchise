import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [reactRouter()],
  server: {
    host: "0.0.0.0", // Exposes the server on all network interfaces
    port: 7700,
  },
});

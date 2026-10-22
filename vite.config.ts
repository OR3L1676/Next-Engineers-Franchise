import { defineConfig, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Site is served under /brasov/ (also used as the router basename and i18n path)
const BASE = "/brasov/";

// Vite's dev/preview servers only accept URLs starting with exactly "/brasov/"
// and show an error page for "/brasov". Redirect it, like `serve` does in production.
const redirectBaseWithoutSlash = (): Plugin => {
  const baseWithoutSlash = BASE.slice(0, -1);

  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    // Without @types/node the request type has no `url`, so read it explicitly
    const url = (req as { url?: string }).url ?? "";
    const [path, query] = url.split("?");
    if (path !== baseWithoutSlash) return next();

    res.statusCode = 301;
    res.setHeader("Location", query ? `${BASE}?${query}` : BASE);
    res.end();
  };

  return {
    name: "redirect-base-without-slash",
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), redirectBaseWithoutSlash()],
  server: {
    host: "0.0.0.0", // Exposes the server on all network interfaces
    port: 7700,
  },
  base: BASE,
  build: {
    // Files on disk mirror their URLs, so `serve dist` finds /brasov/assets/...
    outDir: "dist/brasov",
  },
});

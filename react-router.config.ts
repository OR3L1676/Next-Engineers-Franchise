import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  // SPA mode for now; Phase 6 adds prerendering of country/franchise pages for SEO
  ssr: false,
  // Output: dist/client (served by `npm start`)
  buildDirectory: "dist",
} satisfies Config;

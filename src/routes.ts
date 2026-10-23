import { type RouteConfig, index, route } from "@react-router/dev/routes";

// The same pages exist on every site level; ids must be unique per level
const sitePages = (level: string) => [
  index("routes/home.tsx", { id: `${level}-home` }),
  route("progress", "routes/progress.tsx", { id: `${level}-progress` }),
  route("workshops", "routes/workshops.tsx", { id: `${level}-workshops` }),
  route("about", "routes/about.tsx", { id: `${level}-about` }),
];

// Static segments outrank params: /about is a global page, /ro/progress a country
// page. So "progress", "workshops", "about" and "store" can't be franchise slugs.
export default [
  // Old single-site URLs (the site used to live under /brasov)
  route("brasov/*", "routes/legacy-brasov.tsx"),

  route("/", "routes/site.tsx", { id: "site-global" }, sitePages("global")),
  route(":country", "routes/site.tsx", { id: "site-country" }, [
    ...sitePages("country"),
  ]),
  route(":country/:franchise", "routes/site.tsx", { id: "site-franchise" }, [
    ...sitePages("franchise"),
    // Store and its payment result pages exist only on franchise sites
    route("store/*", "routes/store.tsx", { id: "franchise-store" }),
  ]),
] satisfies RouteConfig;

import { useEffect, useMemo, type ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { CacheProvider, ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import { QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import { queryClient } from "./api/query-client";
import CustomToast from "./components/CustomToast";
import { useLanguage } from "./i18n/useLanguage";
import { ltrCache, rtlCache } from "./rtlCache";
// Not a hook despite its name: it just builds the MUI theme for a direction
import { useTheme as createAppTheme } from "./theme";

// The HTML document. In SPA mode it's rendered once at build time into index.html.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Next Engineers – experiential STEAM, robotics and engineering programs for children."
        />
        <title>Next Engineers</title>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// Makes the first render wait for the site route's data (site, language, texts)
export async function clientLoader() {
  return null;
}

// Shown while that data loads
export function HydrateFallback() {
  return null;
}

export default function App() {
  const language = useLanguage();
  const direction = language === "he" ? "rtl" : "ltr";
  const theme = useMemo(() => createAppTheme(direction), [direction]);

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
  }, [direction, language]);

  return (
    <QueryClientProvider client={queryClient}>
      <CssBaseline />
      <CustomToast />
      <CacheProvider value={direction === "rtl" ? rtlCache : ltrCache}>
        <ThemeProvider theme={theme}>
          {/* PopupProvider lives in routes/site.tsx, inside the site context */}
          <Outlet />
        </ThemeProvider>
      </CacheProvider>
    </QueryClientProvider>
  );
}

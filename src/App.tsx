import { RouterProvider } from "react-router-dom";
import { router } from "./routes/index.tsx";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Languages } from "./types/general.ts";
import { CacheProvider, ThemeProvider } from "@emotion/react";
import { useTheme } from "./theme.ts";
import { ltrCache, rtlCache } from "./rtlCache.ts";
import { PopupProvider } from "./hooks/usePopup.tsx";
const App = () => {
  const { i18n } = useTranslation();
  const direction = i18n.language === "he" ? "rtl" : "ltr";

  document.documentElement.dir = direction;
  useEffect(() => {
    i18n.changeLanguage(Languages.RO);
  }, []);

  return (
    <>
      <CacheProvider value={direction === "rtl" ? rtlCache : ltrCache}>
        <ThemeProvider theme={useTheme(direction)}>
          <PopupProvider>
            <RouterProvider router={router} />
          </PopupProvider>
        </ThemeProvider>
      </CacheProvider>
    </>
  );
};

export default App;

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";

i18n
  .use(HttpBackend) // load translation files
  .use(initReactI18next)
  .init({
    fallbackLng: "he",
    lng: "ro",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      // Absolute from the app's base ("/" by default), so nested routes
      // like /store/success don't request /store/locales/...
      loadPath: `${import.meta.env.BASE_URL}locales/{{lng}}/{{ns}}.json`,
    },
  });

export default i18n;

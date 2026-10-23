import { useSyncExternalStore } from "react";
import i18n from "./i18n";

const subscribe = (onChange: () => void) => {
  i18n.on("languageChanged", onChange);
  return () => i18n.off("languageChanged", onChange);
};

// Current language without react-i18next, so it also works in the app shell
// (root.tsx), which renders before i18n is initialized
export const useLanguage = () =>
  useSyncExternalStore(
    subscribe,
    () => i18n.language ?? "en",
    () => "en",
  );

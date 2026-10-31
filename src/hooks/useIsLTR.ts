import { useTranslation } from "react-i18next";
import { Languages } from "../types/general";

export const useIsLTR = () => {
  const { i18n } = useTranslation();
  console.log(i18n.language, Languages.HE);
  const _isLTR = i18n.language !== Languages.HE; // Check if the current language is not Hebrew (LTR)
  // Equal to not _isLTR because all the side is fliped
  const isLTR = !_isLTR;
  return { isLTR, lang: i18n.language as Languages };
};

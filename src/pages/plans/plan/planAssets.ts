import images from "../../../assets/images";
import type { PlanLogo } from "../../../types/general";

const { backgrounds, logos } = images.plans;

type LogoLang = keyof typeof logos;

// Logo keys in images.ts are `${programLogo}He` / `${programLogo}En`
const LOGO_SUFFIX: Record<LogoLang, string> = { he: "He", en: "En" };

export const getPlanAssets = (
  lang: string,
  programImage: string,
  programLogo: PlanLogo,
) => {
  // Languages without their own logo set (e.g. ro) use the English logos
  const logoLang: LogoLang = lang in logos ? (lang as LogoLang) : "en";
  const langLogos: Record<string, string> = logos[logoLang];
  const modelName =
    programLogo === "mamageniusLogo"
      ? "carouselModel"
      : programLogo === "inventorsSquaredLogo"
        ? "helicopterModel"
        : undefined;

  return {
    backgroundImage: backgrounds[programImage as keyof typeof backgrounds],
    logo: langLogos[`${programLogo}${LOGO_SUFFIX[logoLang]}`],
    model: {
      modelName: modelName,
      modelSrc: modelName ? images.plans.models[modelName] : undefined,
    },
  };
};

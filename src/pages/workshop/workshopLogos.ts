import type images from "../../assets/images";
import type { Crop } from "../../components/CroppedImage";

export type WorkshopLogo = keyof typeof images.workshop.logos;

type LogoConfig = {
  // Width in px of the visible logo on large screens (smaller screens use 80%)
  width: number;
  // Transparent padding in the file, measured from its alpha channel
  crop?: Crop;
};

export const WORKSHOP_LOGOS: Record<WorkshopLogo, LogoConfig> = {
  steamWorkshopImg: {
    width: 179,
    crop: { top: 0.041, right: 0.14, bottom: 0.011, left: 0.165 },
  },
  summerCampWorkshopImg: {
    width: 257,
    crop: { top: 0.12, right: 0, bottom: 0.1, left: 0 },
  },
  birthdayWorkshopImg: {
    width: 307,
    crop: { top: 0.05, right: 0, bottom: 0.2, left: 0 },
  },
  teamworkWorkshopImg: {
    width: 172,
    crop: { top: 0.154, right: 0.193, bottom: 0.161, left: 0.264 },
  },
  dreamBuildersWorkshopImg: {
    width: 204,
    crop: { top: 0.092, right: 0.143, bottom: 0.102, left: 0.062 },
  },
  goldenAgeWorkshopImg: {
    width: 185,
    crop: { top: 0.18, right: 0.228, bottom: 0.203, left: 0.188 },
  },
};

const SMALL_SCREEN_SCALE = 0.8;

export const logoMaxWidth = (width: number) => {
  const small = `${width * SMALL_SCREEN_SCALE}px`;
  return { lg: `${width}px`, md: small, sm: small, xs: small };
};

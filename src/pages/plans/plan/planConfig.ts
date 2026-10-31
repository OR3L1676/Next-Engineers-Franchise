import type { PlanLogo } from "../../../types/general";
import type { ResponsiveCSS } from "../../../types/styles";

type PlanConfig = {
  // Spread into the section's sx; these three must be set for every plan
  background: ResponsiveCSS &
    Required<
      Pick<ResponsiveCSS, "backgroundPosition" | "backgroundSize" | "minHeight">
    >;
  // Absolute position of the logo on small screens
  logo: ResponsiveCSS;
  // Narrow the title card and push it sideways so it doesn't cover the artwork
  shiftTitle?: boolean;
};

// Keeps logos and the read-more button above the background artwork
export const OVERLAY_Z_INDEX = 770;

export const PLAN_CONFIG: Record<PlanLogo, PlanConfig> = {
  mamageniusLogo: {
    background: {
      backgroundPosition: { lg: "center", md: "center", xs: "right" },
      minHeight: { xs: "250px", sm: "400px", md: "80vh" },
      backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
    },
    logo: { top: "30%", left: "15%", maxWidth: "130px" },
  },
  crazyInventorsLogo: {
    background: {
      backgroundPosition: { lg: "center", md: "center", xs: "center" },
      backgroundSize: { lg: "cover", md: "cover", xs: "150%" },
      backgroundPositionY: { lg: "bottom", md: "center", xs: "bottom" },
      minHeight: { xs: "250px", sm: "400px", md: "95vh" },
    },
    logo: {
      top: "1%",
      left: "50%",
      maxWidth: "100px",
      transform: "translateX(-50%)",
    },
  },
  inventorsSquaredLogo: {
    background: {
      backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
      backgroundPosition: { lg: "center", md: "-400px", xs: "right" },
      minHeight: { xs: "250px", sm: "400px", md: "107vh" },
    },
    logo: {
      top: "15%",
      left: "35%",
      maxWidth: "120px",
      transform: "translateX(-50%)",
    },
  },
  robologieLogo: {
    background: {
      backgroundPosition: { lg: "center", md: "-500px", xs: "-50px" },
      backgroundPositionY: { lg: "top", md: "top", xs: "center" },
      backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
      minHeight: { xs: "250px", sm: "400px", md: "95vh" },
    },
    logo: {
      top: "15%",
      left: "35%",
      maxWidth: "110px",
      transform: "translateX(-50%)",
    },
    shiftTitle: true,
  },
  firstGradesLogo: {
    background: {
      backgroundPosition: { lg: "center", md: "-300px", xs: "right" },
      backgroundPositionY: { lg: "bottom", md: "bottom", xs: "center" },
      backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
      minHeight: { xs: "220px", sm: "400px", md: "90vh" },
    },
    logo: {
      top: "15%",
      left: "15%",
      maxWidth: "100px",
      transform: "translateX(-50%)",
    },
    shiftTitle: true,
  },
  secondGradesLogo: {
    background: {
      backgroundPosition: { lg: "center", md: "-400px", xs: "center" },
      backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
      minHeight: { xs: "350px", sm: "400px", md: "107vh" },
      backgroundPositionY: { lg: "center", md: "center", xs: "bottom" },
    },
    logo: {
      top: "15%",
      left: "46%",
      maxWidth: "100px",
      transform: "translateX(-50%)",
    },
  },
};

// Yellow descriptions need dark text; every other plan color uses white
export const getDescriptionTextColor = (background: string) =>
  background === "#FEDB03" ? "black" : "white";

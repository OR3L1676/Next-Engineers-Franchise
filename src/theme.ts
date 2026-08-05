import { createTheme } from "@mui/material/styles";
import React from "react";

declare module "@mui/material/styles" {
  interface Palette {
    nextColors: {
      blue: string;
      orange: string;
      yellow: string;
      green: string;
      red: string;
    };
  }
  interface PaletteOptions {
    nextColors?: {
      blue?: string;
      orange?: string;
      yellow?: string;
      green?: string;
      red?: string;
    };
  }

  interface TypographyVariants {
    poster: React.CSSProperties;
  }

  // allow configuration of the custom variant
  interface TypographyVariantsOptions {
    poster?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    poster: true;
  }
}

export const useTheme = (direction: "ltr" | "rtl") => {
  return createTheme({
    direction,
    palette: {
      primary: {
        main: "#39b8ff", // Main blue
        contrastText: "#fff",
      },
      secondary: {
        main: "#ffb839", // Accent orange
      },
      background: {
        default: "#f5f7fa",
        paper: "#fff",
      },
      text: {
        primary: "#222",
        secondary: "#666",
      },
      nextColors: {
        blue: "#39b8ff",
        orange: "#ffb839",
        yellow: "#fedb03",
        green: "#3fc307",
        red: "#fd0103",
      },
    },

    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
      h1: {
        fontWeight: 300,
        fontSize: "3.5rem", // 56px
        lineHeight: 1.167,
      },
      h2: {
        fontWeight: 600,
        fontSize: "2rem", // 32px
        "@media (min-width:600px)": { fontSize: "2.5rem" }, // 40px
        "@media (min-width:900px)": { fontSize: "3.125rem" }, // 50px
        "@media (min-width:1200px)": { fontSize: "3.625rem" }, // 58px
        lineHeight: 1.2,
      },
      h3: {
        fontWeight: 700,
        fontSize: "2.5rem", // 40px
        "@media (min-width:600px)": { fontSize: "3rem" }, // 48px
        "@media (min-width:900px)": { fontSize: "3.5rem" }, // 56px
        "@media (min-width:1200px)": { fontSize: "4rem" }, // 64px
        lineHeight: 1.167,
      },
      h4: {
        fontWeight: 600,
        fontSize: "1.375rem", // 22px
        "@media (min-width:600px)": { fontSize: "1.4375rem" }, // 23px
        "@media (min-width:900px)": { fontSize: "1.5625rem" }, // 25px
        "@media (min-width:1200px)": { fontSize: "2.625rem" }, // 42px
        lineHeight: 1.235,
      },
      h5: {
        fontWeight: 600,
        fontSize: "1.125rem", // 18px
        "@media (min-width:900px)": { fontSize: "1.25rem" }, // 20px
        "@media (min-width:1200px)": { fontSize: "1.4375rem" }, // 23px
        lineHeight: 1.334,
      },
      h6: {
        fontWeight: 500,
        fontSize: "1.25rem", // 20px
        "@media (min-width:900px)": { fontSize: "1.375rem" }, // 22px
        "@media (min-width:1200px)": { fontSize: "1.5rem" }, // 24px
        lineHeight: 1.6,
      },
      subtitle1: {
        fontWeight: 400,
        fontSize: "1rem",
        lineHeight: 1.75,
      },
      subtitle2: {
        fontWeight: 500,
        fontSize: "0.875rem",
        lineHeight: 1.57,
      },
      body1: {
        fontWeight: 400,
        fontSize: "1.25rem",
        lineHeight: 1.5,
      },
      body2: {
        fontWeight: 400,
        fontSize: "1.125rem",
        lineHeight: 1.43,
      },
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
      poster: {
        fontSize: "3rem",
        fontWeight: 700,
      },
      caption: {
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 1.66,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: "#fff",
            color: "#222",
          },
        },
      },
    },
  });
};

export default useTheme;

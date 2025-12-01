import { green, red } from "@mui/material/colors";
import { createTheme } from "@mui/material/styles";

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
}

export const useTheme = (direction: "ltr" | "rtl") => {
  console.log({ direction });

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
      button: {
        textTransform: "none",
        fontWeight: 600,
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

import { useTheme } from "@mui/material";
import background from "../assets/homepage/Next-Engineers-Background.avif";

export const backgroundNext = (_color: "primary" | "secondary") => {
  const theme = useTheme();
  const color =
    _color === "primary" ? theme.palette.primary.main : theme.palette.grey[100];

  return {
    background:
      _color === "primary"
        ? `linear-gradient(${color}, ${color}), url(${background})`
        : `url(${background})`,

    backgroundBlendMode: "overlay",
    backgroundPosition: "center",
    backgroundSize: "contain",
    backgroundRepeat: "repeat",
  };
};

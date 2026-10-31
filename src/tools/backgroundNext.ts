import { useTheme } from "@mui/material";
import background from "../assets/homepage/Next-Engineers-Background.avif";

export const backgroundNext = (_color: "primary" | "secondary") => {
  const theme = useTheme();
  const color =
    _color === "primary" ? theme.palette.primary.main : theme.palette.grey[200];

  return {
    background: `linear-gradient(${color}, ${color}), url(${background})`,
    backgroundBlendMode: "overlay",
    backgroundPosition: "center",
    backgroundSize: "contain",
    backgroundRepeat: "repeat",
  };
};

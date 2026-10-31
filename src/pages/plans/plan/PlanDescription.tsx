import { Box } from "@mui/material";
import type { Ref } from "react";
import { getDescriptionTextColor } from "./planConfig";

type Props = {
  text: string;
  color: string;
  // Measured height of this box; it hangs below the section by that amount
  height: number;
  ref?: Ref<HTMLDivElement>;
};

// Desktop-only description box, attached to the bottom edge of the plan image
const PlanDescription = ({ text, color, height, ref }: Props) => {
  return (
    <Box
      sx={{
        position: "absolute",
        bottom: `-${height}px`,
        width: "100%",
        zIndex: 1,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        ref={ref}
        sx={{
          background: color,
          border: "1px solid rgba(255, 255, 255, 0.25)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          p: { md: 2, lg: 3 },
          width: { sm: "70%", md: "60%" },
          color: getDescriptionTextColor(color),
          fontSize: "17px",
          borderRadius: "0 0 12px 12px",
          whiteSpace: "pre-line",
          textAlign: "justify",
          lineHeight: 1.2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glass highlight */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0))",
            pointerEvents: "none",
          }}
        />
        <Box sx={{ position: "relative" }}>{text}</Box>
      </Box>
    </Box>
  );
};

export default PlanDescription;

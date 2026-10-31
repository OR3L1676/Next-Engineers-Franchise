import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getDescriptionTextColor, OVERLAY_Z_INDEX } from "./planConfig";

type Props = {
  text: string;
  color: string;
  isLTR: boolean;
};

// Mobile-only description, collapsed to 200px with a read more / read less toggle
const PlanMobileDescription = ({ text, color, isLTR }: Props) => {
  const { t } = useTranslation("plans");
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: color,
        p: 3,
        color: getDescriptionTextColor(color),
        whiteSpace: "pre-line",
        direction: isLTR ? "ltr" : "rtl",
        textAlign: "justify",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography
        sx={{
          maxHeight: isCollapsed ? "200px" : "1000px",
          overflow: isCollapsed ? "hidden" : "visible",
          textOverflow: "ellipsis",
          transition: "max-height 0.3s ease",
          textAlign: "left",
          fontSize: "1rem",
        }}
      >
        {text}
      </Typography>
      <Button
        onClick={() => setIsCollapsed((prev) => !prev)}
        variant="contained"
        sx={{ zIndex: OVERLAY_Z_INDEX, mt: 2, backgroundColor: "gray" }}
      >
        {isCollapsed ? t("readMore") : t("readLess")}
      </Button>
    </Box>
  );
};

export default PlanMobileDescription;

import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import PartContainer from "../../components/PartContainer";

// "About Next Engineers": the brand text (about-us.json), shared by every level
const BrandAbout = () => {
  const { t } = useTranslation("about-us");
  const { t: tPlans } = useTranslation("plans");
  const header = t("header");
  const body = t("body");

  const [expanded, setExpanded] = useState(false);

  return (
    <PartContainer backgroundType="primary" padding={"0px"}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: { xs: "30px 20px", md: "50px 30px" },
          gap: "10px",
        }}
      >
        <Typography
          variant="h2"
          color="primary.contrastText"
          sx={{
            width: "min(80%, 1000px)",
            textShadow: "1px 1px 3px rgba(0, 0, 0, 0.4)",
            textAlign: "left",
          }}
        >
          {header}
        </Typography>

        <Typography
          variant="body2"
          color="primary.contrastText"
          sx={{
            width: "min(80%, 1000px)",
            textShadow: "1px 1px 3px rgba(0,0,0,0.4)",

            // Only shorten on mobile
            display: {
              xs: "-webkit-box",
              sm: "block",
            },
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: {
              xs: expanded ? "unset" : 4,
              sm: "unset",
            },
            overflow: {
              xs: expanded ? "visible" : "hidden",
              sm: "visible",
            },

            textAlign: {
              xs: "left",
              sm: "justify",
            },
          }}
        >
          {body}
        </Typography>

        {/* Button only appears on phone */}
        <Button
          onClick={() => setExpanded((prev) => !prev)}
          sx={{
            display: { xs: "inline-flex", sm: "none" },
            alignSelf: "flex-start",
            ml: { xs: "10%", sm: 0 },
            mt: 1,

            color: "primary.contrastText",
            borderColor: "primary.contrastText",

            textTransform: "none",
            fontWeight: 600,
            borderRadius: "20px",
            px: 2.5,

            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
          variant="outlined"
        >
          {expanded ? tPlans("readLess") : tPlans("readMore")}
        </Button>
      </Box>
    </PartContainer>
  );
};

export default BrandAbout;

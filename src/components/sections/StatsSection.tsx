import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Headline numbers ("350+ kids taught")
const StatsSection = () => {
  const { t } = useTranslation("sections");
  const { sections } = useSite();
  const localize = useLocalize();

  if (sections.stats.length === 0) return null;

  return (
    <PartContainer backgroundType="primary">
      <SectionHeading light title={t("stats.title")} />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: { xs: 3, md: 6 },
          maxWidth: 1100,
          mx: "auto",
        }}
      >
        {sections.stats.map((stat) => (
          <Box key={stat.id} sx={{ textAlign: "center", minWidth: 150 }}>
            <Typography
              sx={{
                fontSize: { xs: "2.6rem", md: "3.4rem" },
                fontWeight: 800,
                color: "nextColors.yellow",
                textShadow: "2px 2px 6px rgba(0,0,0,0.35)",
              }}
            >
              {stat.value}
            </Typography>
            <Typography sx={{ color: "white", fontWeight: 600, fontSize: "1.1rem" }}>
              {localize(stat.label)}
            </Typography>
          </Box>
        ))}
      </Box>
    </PartContainer>
  );
};

export default StatsSection;

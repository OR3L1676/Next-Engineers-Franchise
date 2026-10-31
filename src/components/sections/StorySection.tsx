import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// The franchisee's / country's own story ("About Next Engineers Brașov").
// A franchise without its own story yet shows the shared city intro
// (home.json → Summery, with {{city}}), so its home is never without one.
const StorySection = () => {
  const { t } = useTranslation("sections");
  const { t: tHome } = useTranslation("home");
  const { level, sections } = useSite();
  const localize = useLocalize();
  const lead = sections.team.find((member) => member.isLead);
  const story =
    localize(sections.texts.story) ||
    (level === "franchise" ? tHome("Summery.body") : "");

  if (!story) return null;

  return (
    <PartContainer backgroundType="secondary">
      <SectionHeading
        title={t(level === "franchise" ? "story.franchiseTitle" : "story.countryTitle")}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: 4,
          maxWidth: 1000,
          mx: "auto",
        }}
      >
        {lead?.photoUrl && (
          <Box
            component="img"
            src={lead.photoUrl}
            alt={lead.name}
            sx={{ width: 220, height: 220, borderRadius: "50%", objectFit: "cover", boxShadow: 4, flexShrink: 0 }}
          />
        )}
        <Typography sx={{ whiteSpace: "pre-line", fontSize: "1.1rem", textAlign: "justify" }}>
          {story}
        </Typography>
      </Box>
    </PartContainer>
  );
};

export default StorySection;

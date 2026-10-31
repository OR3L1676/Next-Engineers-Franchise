import { Alert, Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

type Section = { heading: string; body: string };

// Privacy policy (every site level), linked from the forms' consent checkbox
// and the footer. The text in legal.json is a placeholder until HQ replaces it.
const Privacy = () => {
  const { t } = useTranslation("legal");
  const sections = t("privacy.sections", { returnObjects: true }) as Section[];

  return (
    <Box sx={{ maxWidth: 820, mx: "auto", px: 3, py: { xs: 5, md: 8 } }}>
      <Typography variant="h3" component="h1" color="primary.main" sx={{ mb: 1 }}>
        {t("privacy.title")}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {t("privacy.updated")}
      </Typography>
      <Alert severity="warning" sx={{ mb: 4 }}>
        {t("privacy.placeholderNotice")}
      </Alert>
      {Array.isArray(sections) &&
        sections.map((section) => (
          <Box key={section.heading} sx={{ mb: 3 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              {section.heading}
            </Typography>
            <Typography sx={{ fontSize: "1.05rem", lineHeight: 1.7 }}>{section.body}</Typography>
          </Box>
        ))}
    </Box>
  );
};

export default Privacy;

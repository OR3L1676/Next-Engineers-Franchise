import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { usePrograms } from "../../catalog/useCatalog";
import { useSitePath } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Global home: short program highlights, linking to the full pages
const OfferSection = () => {
  const { t } = useTranslation("sections");
  const programs = usePrograms();
  const sitePath = useSitePath();

  return (
    <PartContainer backgroundType="primary">
      <SectionHeading light title={t("offer.title")} subtitle={t("offer.subtitle")} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)" },
          gap: 2,
          maxWidth: 1100,
          mx: "auto",
        }}
      >
        {programs.map((program) => (
          <Card key={program.key} sx={{ borderRadius: 3, textAlign: "center" }}>
            <CardContent>
              {program.logo && (
                <Box component="img" src={program.logo} alt="" sx={{ height: 90, objectFit: "contain" }} />
              )}
              <Typography fontWeight={700} color="primary.main">
                {program.title}
              </Typography>
              <Typography fontSize="0.9rem" color="text.secondary">
                {program.subtitle}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
        <Button component={Link} to={sitePath("progress")} variant="contained" color="secondary">
          {t("offer.programs")}
        </Button>
        <Button component={Link} to={sitePath("workshops")} variant="contained" sx={{ bgcolor: "white", color: "primary.main" }}>
          {t("offer.workshops")}
        </Button>
      </Stack>
    </PartContainer>
  );
};

export default OfferSection;

import { Box, Button, Card, CardContent, Chip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useCatalog } from "../../catalog/useCatalog";
import { useLanguage } from "../../i18n/useLanguage";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import SiteMap, { type MapPin } from "../map/SiteMap";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Country home: map of the cities + a card per city with what it offers
const CitiesSection = () => {
  const { t } = useTranslation("sections");
  const { country, franchises } = useSite();
  const localize = useLocalize();
  const language = useLanguage();
  const catalog = useCatalog();

  if (!country || franchises.length === 0) return null;

  const pins: MapPin[] = franchises
    .filter((franchise) => franchise.latitude !== null && franchise.longitude !== null)
    .map((franchise) => ({
      id: franchise.slug,
      lat: franchise.latitude!,
      lng: franchise.longitude!,
      label: localize(franchise.city),
      href: `/${country.code}/${franchise.slug}`,
      linkLabel: t("cities.visit", { city: localize(franchise.city) }),
    }));

  return (
    <Box id="cities">
      <PartContainer backgroundType="secondary">
        <SectionHeading title={t("cities.title")} subtitle={t("cities.subtitle")} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: pins.length ? "3fr 2fr" : "1fr" },
            gap: 3,
            maxWidth: 1200,
            mx: "auto",
          }}
        >
          <SiteMap pins={pins} height={460} />
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {franchises.map((franchise) => {
              const city = localize(franchise.city);
              const areas = franchise.areas[language] ?? franchise.areas[country.defaultLanguage] ?? [];
              return (
                <Card key={franchise.slug} sx={{ borderRadius: 3 }}>
                  <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography variant="h5" color="primary.main" fontWeight={700}>
                      {city}
                    </Typography>
                    {areas.length > 1 && (
                      <Typography color="text.secondary" fontSize="0.95rem">
                        {areas.join(", ")}
                      </Typography>
                    )}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                      {franchise.programs.map((key) => (
                        <Chip key={key} size="small" label={catalog.find(key)?.title ?? key} />
                      ))}
                    </Box>
                    <Button
                      component={Link}
                      to={`/${country.code}/${franchise.slug}`}
                      variant="contained"
                      sx={{ alignSelf: "flex-start", mt: 1, bgcolor: "nextColors.green" }}
                    >
                      {t("cities.visit", { city })}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Box>
      </PartContainer>
    </Box>
  );
};

export default CitiesSection;

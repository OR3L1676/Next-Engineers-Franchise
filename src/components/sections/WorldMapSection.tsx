import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import SiteMap, { type MapPin } from "../map/SiteMap";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Global home: every city on a map + the countries and their cities
const WorldMapSection = () => {
  const { t } = useTranslation("sections");
  const { countries } = useSite();
  const localize = useLocalize();

  if (countries.length === 0) return null;

  const pins: MapPin[] = countries.flatMap((country) =>
    country.franchises
      .filter((franchise) => franchise.latitude !== null && franchise.longitude !== null)
      .map((franchise) => ({
        id: `${country.code}/${franchise.slug}`,
        lat: franchise.latitude!,
        lng: franchise.longitude!,
        label: localize(franchise.city),
        sublabel: localize(country.name),
        href: `/${country.code}/${franchise.slug}`,
        linkLabel: t("cities.visit", { city: localize(franchise.city) }),
      })),
  );

  return (
    <Box id="cities">
      <PartContainer backgroundType="secondary">
        <SectionHeading title={t("worldMap.title")} subtitle={t("worldMap.subtitle")} />
        <Box sx={{ maxWidth: 1200, mx: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
          <SiteMap pins={pins} height={440} />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 3,
            }}
          >
            {countries.map((country) => (
              <Card key={country.code} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                  <Typography
                    component={Link}
                    to={`/${country.code}`}
                    variant="h5"
                    color="primary.main"
                    fontWeight={700}
                    sx={{ textDecoration: "none" }}
                  >
                    {localize(country.name)}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {country.franchises.map((franchise) => (
                      <Button
                        key={franchise.slug}
                        component={Link}
                        to={`/${country.code}/${franchise.slug}`}
                        variant="contained"
                        sx={{ bgcolor: "nextColors.green" }}
                      >
                        {localize(franchise.city)}
                      </Button>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </PartContainer>
    </Box>
  );
};

export default WorldMapSection;

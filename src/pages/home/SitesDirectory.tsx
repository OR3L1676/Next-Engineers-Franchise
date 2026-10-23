import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import PartContainer from "../../components/PartContainer";
import type { FranchiseSummaryDto, LocalizedText } from "../../api/sites";
import { useLanguage } from "../../i18n/useLanguage";
import { useSite } from "../../sites/useSite";

const pick = (text: LocalizedText, lang: string, fallback: string) =>
  text[lang] ?? text[fallback] ?? Object.values(text)[0] ?? "";

type CityLinkProps = {
  countryCode: string;
  franchise: FranchiseSummaryDto;
  defaultLanguage: string;
};

const CityLink = ({ countryCode, franchise, defaultLanguage }: CityLinkProps) => {
  const language = useLanguage();
  const areas =
    franchise.areas[language] ?? franchise.areas[defaultLanguage] ?? [];

  return (
    <Button
      component={Link}
      to={`/${countryCode}/${franchise.slug}`}
      variant="contained"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "start",
        bgcolor: "nextColors.green",
        "&:hover": { bgcolor: "nextColors.green", opacity: 0.9 },
      }}
    >
      <Typography fontWeight={700} fontSize="1.2rem">
        {pick(franchise.city, language, defaultLanguage)}
      </Typography>
      {areas.length > 1 && (
        <Typography fontSize="0.9rem">{areas.join(", ")}</Typography>
      )}
    </Button>
  );
};

// "Where we are": countries and their cities (global site),
// or the cities of one country (country site)
const SitesDirectory = () => {
  const { t } = useTranslation("home");
  const language = useLanguage();
  const site = useSite();
  const isGlobal = site.level === "global";

  const countries = isGlobal
    ? site.countries
    : site.country
      ? [{ ...site.country, franchises: site.franchises }]
      : [];

  return (
    <PartContainer backgroundType="secondary">
      <Box sx={{ maxWidth: "1000px", mx: "auto", textAlign: "center" }}>
        <Typography variant="h3" color="primary.main" sx={{ mb: 1 }}>
          {t(isGlobal ? "Directory.globalTitle" : "Directory.countryTitle")}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          {t(isGlobal ? "Directory.globalSubtitle" : "Directory.countrySubtitle")}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 3,
          }}
        >
          {countries.map((country) => (
            <Card key={country.code} sx={{ textAlign: "start" }}>
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                {isGlobal ? (
                  <Typography
                    component={Link}
                    to={`/${country.code}`}
                    variant="h5"
                    color="primary.main"
                    sx={{ textDecoration: "none" }}
                  >
                    {pick(country.name, language, country.defaultLanguage)}
                  </Typography>
                ) : null}
                {country.franchises.map((franchise) => (
                  <CityLink
                    key={franchise.slug}
                    countryCode={country.code}
                    franchise={franchise}
                    defaultLanguage={country.defaultLanguage}
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </PartContainer>
  );
};

export default SitesDirectory;

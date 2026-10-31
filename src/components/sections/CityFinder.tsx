import { Box, Button, MenuItem, TextField } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";

// Global hero: pick a country, then a city, and go to that site
const CityFinder = () => {
  const { t } = useTranslation("sections");
  const { countries } = useSite();
  const localize = useLocalize();
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState(countries[0]?.code ?? "");
  const [citySlug, setCitySlug] = useState("");

  const country = countries.find((item) => item.code === countryCode);
  const target = citySlug ? `/${countryCode}/${citySlug}` : `/${countryCode}`;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "white",
        p: 1.5,
        borderRadius: 3,
        width: "100%",
        maxWidth: 640,
      }}
    >
      <TextField
        select
        fullWidth
        size="small"
        label={t("finder.country")}
        value={countryCode}
        onChange={(event) => {
          setCountryCode(event.target.value);
          setCitySlug("");
        }}
      >
        {countries.map((item) => (
          <MenuItem key={item.code} value={item.code}>
            {localize(item.name)}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        fullWidth
        size="small"
        label={t("finder.city")}
        value={citySlug}
        onChange={(event) => setCitySlug(event.target.value)}
      >
        {(country?.franchises ?? []).map((franchise) => (
          <MenuItem key={franchise.slug} value={franchise.slug}>
            {localize(franchise.city)}
          </MenuItem>
        ))}
      </TextField>
      <Button
        variant="contained"
        color="secondary"
        disabled={!countryCode}
        onClick={() => navigate(target)}
        sx={{ minWidth: 100 }}
      >
        {t("finder.go")}
      </Button>
    </Box>
  );
};

export default CityFinder;

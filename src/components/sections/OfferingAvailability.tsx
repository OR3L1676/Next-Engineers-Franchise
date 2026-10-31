import { Box, Chip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";

type Props = {
  type: "program" | "workshop";
  itemKey: string;
  light?: boolean;
};

// Country/global pages: "Available in: Brașov, Cluj…" for a program/workshop
const OfferingAvailability = ({ type, itemKey, light = false }: Props) => {
  const { t } = useTranslation("sections");
  const site = useSite();
  const localize = useLocalize();

  // Every city the current site covers (global: all countries; country: its own)
  const cities =
    site.level === "global"
      ? site.countries.flatMap((country) =>
          country.franchises.map((franchise) => ({ country, franchise })),
        )
      : site.country
        ? site.franchises.map((franchise) => ({ country: site.country!, franchise }))
        : [];

  const offering = cities.filter(({ franchise }) =>
    (type === "program" ? franchise.programs : franchise.workshops).includes(itemKey),
  );

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, py: 1.5 }}>
      <Typography sx={{ fontWeight: 700, color: light ? "white" : "text.primary" }}>
        {t("programs.availableIn")}
      </Typography>
      {offering.length === 0 ? (
        <Chip label={t("programs.comingSoon")} />
      ) : (
        offering.map(({ country, franchise }) => (
          <Chip
            key={`${country.code}/${franchise.slug}`}
            component={Link}
            to={`/${country.code}/${franchise.slug}/${type === "program" ? "progress" : "workshops"}`}
            clickable
            label={
              site.level === "global"
                ? `${localize(franchise.city)} (${localize(country.name)})`
                : localize(franchise.city)
            }
            sx={{ bgcolor: "nextColors.green", color: "white", fontWeight: 700 }}
          />
        ))
      )}
    </Box>
  );
};

export default OfferingAvailability;

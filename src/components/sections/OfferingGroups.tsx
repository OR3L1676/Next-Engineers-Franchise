import { Box, Chip, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { OfferingDto } from "../../api/sites";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";

type Props = { offering: OfferingDto; light?: boolean };

// The groups of a program at this franchise: days/times, location, ages
const OfferingGroups = ({ offering, light = false }: Props) => {
  const { t } = useTranslation("sections");
  const { locations } = useSite();
  const localize = useLocalize();

  if (offering.groups.length === 0) {
    return (
      <Typography sx={{ fontSize: "0.95rem", color: light ? "white" : "text.secondary" }}>
        {t("programs.scheduleSoon")}
      </Typography>
    );
  }

  return (
    <Stack spacing={1}>
      {offering.groups.map((group) => {
        const location = locations.find((item) => item.id === group.locationId);
        return (
          <Box
            key={group.id}
            sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}
          >
            {group.ageRange && (
              <Chip
                size="small"
                label={t("programs.ages", { range: group.ageRange })}
                sx={{ bgcolor: "nextColors.yellow", fontWeight: 700 }}
              />
            )}
            <Typography sx={{ fontSize: "0.95rem", color: light ? "white" : "text.primary" }}>
              {[localize(group.schedule), localize(location?.name)]
                .filter(Boolean)
                .join(" · ")}
            </Typography>
          </Box>
        );
      })}
    </Stack>
  );
};

export default OfferingGroups;

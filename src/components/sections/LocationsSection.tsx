import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import SiteMap, { type MapPin } from "../map/SiteMap";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// "Where we teach in Brașov": map + list of the franchise's locations
const LocationsSection = () => {
  const { t } = useTranslation("sections");
  const { locations } = useSite();
  const localize = useLocalize();

  if (locations.length === 0) return null;

  const pins: MapPin[] = locations
    .filter(
      (location) => location.latitude !== null && location.longitude !== null,
    )
    .map((location) => ({
      id: String(location.id),
      lat: location.latitude!,
      lng: location.longitude!,
      label: localize(location.name),
      sublabel: location.address,
    }));

  return (
    <PartContainer backgroundType="secondary">
      <SectionHeading title={t("locations.title")} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: pins.length ? "3fr 2fr" : "1fr",
          },
          gap: 3,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        <SiteMap pins={pins} height={420} />
        <Box
          sx={{
            height: "400px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            overflowY: "auto",
          }}
        >
          {locations.map((location) => (
            <Card
              key={location.id}
              sx={{ borderRadius: 3, minHeight: "150px" }}
            >
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 1 }}
              >
                <Chip
                  size="small"
                  label={t(`locations.kinds.${location.kind}`)}
                  sx={{
                    alignSelf: "flex-start",
                    bgcolor: "primary.main",
                    color: "white",
                  }}
                />
                <Typography fontWeight={700}>
                  {localize(location.name)}
                </Typography>
                <Typography color="text.secondary" fontSize="0.95rem">
                  {location.address}
                </Typography>
                {location.latitude !== null && location.longitude !== null && (
                  <Button
                    size="small"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ alignSelf: "flex-start" }}
                  >
                    {t("locations.directions")}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </PartContainer>
  );
};

export default LocationsSection;

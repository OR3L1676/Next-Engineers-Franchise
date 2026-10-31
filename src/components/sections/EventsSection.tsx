import { Box, Button, Card, CardContent, CardMedia, Chip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { EventDto } from "../../api/sites";
import { useOpenForms } from "../../forms/useOpenForms";
import { useLanguage } from "../../i18n/useLanguage";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

type Props = {
  // Only events of this program/workshop (workshops page)
  itemKey?: string;
  // Without the section background/heading, for use inside another section
  compact?: boolean;
};

// "Upcoming in Brașov": camps, open days, workshops (past ones are filtered by the API)
const EventsSection = ({ itemKey, compact = false }: Props) => {
  const { t } = useTranslation("sections");
  const { sections, locations, workshops } = useSite();
  const localize = useLocalize();
  const language = useLanguage();
  const { openRegistration } = useOpenForms();

  const events = itemKey
    ? sections.events.filter((event) => event.itemKey === itemKey)
    : sections.events;
  if (events.length === 0) return null;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" });

  const dateRange = (event: EventDto) => {
    const start = formatDate(event.startsAt);
    const end = event.endsAt ? formatDate(event.endsAt) : null;
    return end && end !== start ? `${start} – ${end}` : start;
  };

  // A workshop this franchise offers → book it for that date
  const signUp = (event: EventDto) => {
    const workshop = workshops.find((offering) => offering.itemKey === event.itemKey);
    openRegistration({
      kind: "workshop",
      itemKey: workshop?.registrationOpen ? workshop.itemKey : undefined,
      preferredDate: event.startsAt.slice(0, 10),
    });
  };

  const cards = (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: compact
          ? { xs: "1fr", sm: "1fr 1fr" }
          : { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
        gap: 3,
        maxWidth: 1200,
        mx: "auto",
      }}
    >
      {events.map((event) => {
        const location = locations.find((item) => item.id === event.locationId);
        return (
          <Card key={event.id} sx={{ borderRadius: 3, display: "flex", flexDirection: "column" }}>
            {event.imageUrl && !compact && (
              <CardMedia component="img" image={event.imageUrl} alt="" sx={{ height: 170 }} />
            )}
            <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip size="small" label={t(`events.kinds.${event.kind}`)} sx={{ bgcolor: "secondary.main", fontWeight: 700 }} />
                <Chip size="small" label={dateRange(event)} variant="outlined" />
              </Box>
              <Typography variant="h6" fontWeight={700}>
                {localize(event.title)}
              </Typography>
              <Typography color="text.secondary" fontSize="0.95rem" sx={{ flexGrow: 1 }}>
                {localize(event.description)}
              </Typography>
              {(location || event.address) && (
                <Typography fontSize="0.9rem">
                  📍 {location ? localize(location.name) : event.address}
                </Typography>
              )}
              <Button variant="contained" size="small" onClick={() => signUp(event)} sx={{ alignSelf: "flex-start" }}>
                {t("events.signUp")}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );

  if (compact) {
    return (
      <Box sx={{ py: 2 }}>
        <Typography fontWeight={700} sx={{ mb: 1.5 }}>
          {t("programs.upcomingDates")}
        </Typography>
        {cards}
      </Box>
    );
  }

  return (
    <PartContainer backgroundType="primary">
      <SectionHeading light title={t("events.title")} />
      {cards}
    </PartContainer>
  );
};

export default EventsSection;

import { Box } from "@mui/material";
import { useSite } from "../../sites/useSite";
import EventsSection from "./EventsSection";
import OfferingAvailability from "./OfferingAvailability";
import OfferingGroups from "./OfferingGroups";
import RegisterButton from "./RegisterButton";

type Props = { type: "program" | "workshop"; itemKey: string };

// Under each program/workshop on the Programs and Workshops pages:
//  franchise → its groups/days/location + Register/Book (+ upcoming dates)
//  country/global → which cities offer it
const LocalOfferingBar = ({ type, itemKey }: Props) => {
  const site = useSite();

  if (site.level !== "franchise") {
    return (
      <Box sx={{ bgcolor: "white", px: { xs: 3, md: 6 }, width: "100%" }}>
        <OfferingAvailability type={type} itemKey={itemKey} />
      </Box>
    );
  }

  const offering = (type === "program" ? site.programs : site.workshops).find(
    (item) => item.itemKey === itemKey,
  );
  if (!offering) return null;

  return (
    <Box sx={{ bgcolor: "white", px: { xs: 3, md: 6 }, py: 2.5, width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: 2,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        <OfferingGroups offering={offering} />
        <Box sx={{ minWidth: 200 }}>
          <RegisterButton offering={offering} kind={type} fullWidth />
        </Box>
      </Box>
      {type === "workshop" && (
        <Box sx={{ maxWidth: 1200, mx: "auto" }}>
          <EventsSection itemKey={itemKey} compact />
        </Box>
      )}
    </Box>
  );
};

export default LocalOfferingBar;

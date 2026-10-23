import { Box } from "@mui/material";
import Summery from "./Summery";
import Interview from "./Interview";
import OurMethodology from "./OurMethodology";
import WeBelive from "./WeBelive";
import ContactUsPage from "./contact-us/ContactUsPage";
import OpeningVideo from "./OpeningVideo";
import SitesDirectory from "./SitesDirectory";
import { useSite } from "../../sites/useSite";

// Same sections on every level, plus:
// - global:  "where we are" (countries → cities); no city-specific summary
// - country: the summary ("… in România") and that country's cities
// - franchise: the local site, as before
const HomePage = () => {
  const { level } = useSite();

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <OpeningVideo />
      {level !== "global" && <Summery />}
      {level !== "franchise" && <SitesDirectory />}
      <Interview />
      <OurMethodology />
      <WeBelive />
      <ContactUsPage />
    </Box>
  );
};

export default HomePage;

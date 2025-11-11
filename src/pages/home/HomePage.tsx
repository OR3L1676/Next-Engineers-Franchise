import { Box } from "@mui/material";
import Summery from "./Summery";
import Interview from "./Interview";
import OurMethodology from "./OurMethodology";
import WeBelive from "./WeBelive";
import ContactUsPage from "./contact-us/ContactUsPage";

const HomePage = () => {
  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <Summery />
      <Interview />
      <OurMethodology />
      <WeBelive />
      <ContactUsPage />
    </Box>
  );
};

export default HomePage;

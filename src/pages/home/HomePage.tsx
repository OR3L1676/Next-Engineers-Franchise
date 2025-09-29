import { Box } from "@mui/material";
import Summery from "./Summery";
import Interview from "./Interview";
import OurMethodology from "./OurMethodology";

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
    </Box>
  );
};

export default HomePage;
